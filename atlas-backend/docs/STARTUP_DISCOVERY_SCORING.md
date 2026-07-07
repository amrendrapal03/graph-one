# Startup Discovery Scoring — Trending, Fastest Growing, Emerging

Proposal for three homepage discovery rails on `/startups`, based on signals available in `schema.prisma` today and realistic near-term additions.

**Scope:** `Startup` as the ranked entity. Related models: `FundingRound`, `FundingParticipant`, `Investor`, `InvestorPortfolio`, `Founder`, `StartupFounder`, `Product`, `Job`, `NewsEntityLink`, `NewsArticle`, `SearchDocument`.

> **Note:** There is no `FundingEvent` model. Funding signals come from `FundingRound` + `FundingParticipant`. Investor participation is accessed via `FundingParticipant.investor`.

---

## Design principles

1. **Each rail answers a different question** — avoid ranking all three with the same formula.
2. **Prefer time-decayed signals** for Trending; **prefer deltas/ratios** for Fastest Growing; **prefer early-stage filters + rising activity** for Emerging.
3. **Compute nightly** (cron) into cached score columns on `Startup`, similar to `Job.isTrending` / `Job.trendingScore`.
4. **Exclude STUB/unpublished startups** (`status`, `publishedAt`) from all rails.
5. **Deduplicate across rails** optionally: a startup can appear in multiple rails, but cap overlap (e.g. max 2 of 3) if homepage feels repetitive.

---

## Available signals today

| Signal | Source | Granularity | Time-aware? |
|--------|--------|-------------|-------------|
| Funding round announced | `FundingRound.announcedAt`, `amountUsd`, `roundType` | Per round | Yes |
| Investor quality on round | `FundingParticipant` → `Investor.dataQualityScore`, `investorType` | Per round | No |
| Total funding / valuation | `Startup.totalFundingUsd`, `latestValuationUsd` | Point-in-time | No history |
| Company stage / age | `Startup.stage`, `companyStage`, `foundedYear` | Static | Partial |
| Hiring activity | `Job` (`status`, `postedAt`, `isTrending`, `viewCount`, `applyClickCount`) | Per job | Yes (postedAt) |
| Product traction | `Product.likesCount`, `savesCount`, `commentsCount`, `trendingRank`, `launchDate` | Per product | Launch date only; counts not time-series |
| News mentions | `NewsEntityLink` (entityType `STARTUP`) → `NewsArticle.publishedAt`, `upvoteCount` | Per article | Yes |
| Founder links | `StartupFounder` (`isCurrent`, `startDate`) | Per link | Partial |
| Profile freshness | `Startup.updatedAt`, `lastVerifiedAt`, `publishedAt`, `createdAt` | Per startup | Yes |
| Investor portfolio link | `InvestorPortfolio` (`firstInvestedAt`, `isActive`) | Per link | Partial |
| Search popularity | `SearchDocument.popularity_score` (entity_type startup) | Static index field | No |
| Platform engagement | `Job.viewCount` / `applyClickCount` | Per job, not startup | Yes |

### Not stored today (gaps)

| Desired signal | Why it matters | Suggested storage |
|----------------|----------------|-----------------|
| **Startup profile page views** | Core Trending input (mock UI uses `trendingViews`) | New `startup_page_views` daily rollup or `Startup.viewCount7d` |
| **Historical funding snapshots** | True “growth rate” vs prior quarter | New `startup_funding_snapshots` (date, totalFundingUsd, valuation) |
| **Historical job count snapshots** | Hiring velocity | New `startup_metrics_daily` (activeJobs, newJobs7d) |
| **Product engagement deltas** | Likes/saves *this week* | New `product_engagement_daily` or event log |
| **External mentions (Twitter, PH, etc.)** | Buzz outside news | New `external_mentions` table or ingestion claims |
| **GitHub stars / traffic** | Dev/community momentum | New enrichment fields on `Startup` or `Product.rawValues` |
| **Time-series valuation** | Unicorn trajectory | Same as funding snapshots |

---

## Shared preprocessing

Run once per startup before scoring:

```
startup_age_years     = current_year - foundedYear           (if foundedYear set)
days_since_published  = now - publishedAt
days_since_updated    = now - updatedAt

funding_30d           = SUM(amountUsd) WHERE announcedAt >= now-30d
funding_90d           = SUM(amountUsd) WHERE announcedAt >= now-90d
funding_prior_90d     = SUM(amountUsd) WHERE announcedAt in [now-180d, now-90d)
rounds_30d            = COUNT(rounds) WHERE announcedAt >= now-30d
rounds_90d            = COUNT(rounds) WHERE announcedAt >= now-90d

news_mentions_7d      = COUNT(articles) linked via NewsEntityLink in last 7d
news_mentions_30d     = COUNT(...) in last 30d
news_upvotes_7d       = SUM(article.upvoteCount) for linked articles in 7d

active_jobs           = COUNT(jobs) WHERE status=ACTIVE AND not expired
new_jobs_7d           = COUNT(jobs) WHERE postedAt >= now-7d
job_views_7d          = SUM(job.viewCount) — ⚠️ cumulative, not 7d window unless we add daily rollup
job_apply_clicks_7d   = SUM(job.applyClickCount) — same caveat

product_likes         = MAX or SUM(product.likesCount) across products
product_saves         = SUM(product.savesCount)
best_product_rank     = MIN(product.trendingRank) — lower is better
newest_product_launch = MAX(product.launchDate)

tier1_investor_count  = COUNT(distinct investors) on latest round OR portfolio WHERE dataQualityScore >= 0.9
has_recent_lead       = EXISTS participant with role=LEAD on round in last 90d

is_early_stage        = stage/companyStage in {PRE_SEED, SEED, SERIES_A} OR roundType in same set on latest round
is_late_stage         = SERIES_C+ / GROWTH / latestValuationUsd >= 1B
```

**Eligibility baseline (all rails):** `status = ACTIVE` (or equivalent published), `publishedAt IS NOT NULL`, not a duplicate/STUB profile.

---

## 1. Trending

**Question:** *What are people talking about and engaging with right now?*

**Intent:** Short-horizon burst (7–14 days). Analogous to `Job.trendingScore` + news `sort=trending`.

### Formula (0–100)

```
trending_score =
    news_burst        × 0.30   (max 30)
  + funding_recency   × 0.25   (max 25)
  + hiring_burst      × 0.20   (max 20)
  + product_buzz      × 0.15   (max 15)
  + platform_interest × 0.10   (max 10)
```

#### Component definitions

| Component | Calculation (cap) | Data source |
|-----------|-------------------|-------------|
| **news_burst** | `min(30, news_mentions_7d × 6 + log1p(news_upvotes_7d) × 2)` | `NewsEntityLink`, `NewsArticle` |
| **funding_recency** | `30` if round in 7d; `20` if in 30d; `10` if in 90d; else `0`. Bonus `+5` if `has_recent_lead` | `FundingRound`, `FundingParticipant` |
| **hiring_burst** | `min(20, new_jobs_7d × 4 + active_jobs × 0.5)` | `Job` |
| **product_buzz** | `min(15, (best_product_rank ? max(0, 15 - best_product_rank) : 0) + log1p(product_likes) × 0.5)` | `Product.trendingRank`, `likesCount` |
| **platform_interest** | `min(10, log1p(job_views_7d) × 2 + log1p(job_apply_clicks_7d) × 3)` | `Job.viewCount`, `Job.applyClickCount` — **weak until daily rollup exists** |

#### Fallback (no engagement data yet)

Mirror jobs pattern: if all `job.viewCount` and news counts are zero, mark startups with **funding in last 14d OR ≥2 news mentions in 14d OR ≥3 new jobs in 7d** as trending candidates.

#### Selection

- Top **N** by `trending_score` (homepage: 6–12).
- Minimum threshold: `trending_score >= 15`.
- Prefer diversity: max 2 per `primaryCategoryId`.

#### New data required for accuracy

| Priority | Signal |
|----------|--------|
| **P0** | `Startup.pageViews7d` or daily view rollup |
| **P1** | News mention time-window (already have via `publishedAt`) |
| **P2** | Product likes *delta* (7d), not lifetime count |
| **P3** | External mentions (Twitter/PH/HN) |

---

## 2. Fastest Growing

**Question:** *Who is accelerating the fastest over the last 90 days?*

**Intent:** Medium horizon. Emphasize **rate of change**, not absolute size. Mock UI uses `growth` % and sparklines — we approximate with ratios until history exists.

### Formula (0–100)

```
growth_score =
    funding_velocity   × 0.35   (max 35)
  + hiring_velocity    × 0.25   (max 25)
  + news_velocity      × 0.15   (max 15)
  + product_momentum   × 0.15   (max 15)
  + valuation_signal   × 0.10   (max 10)
```

#### Component definitions

| Component | Calculation (cap) | Data source |
|-----------|-------------------|-------------|
| **funding_velocity** | `min(35, ratio × 20)` where `ratio = funding_90d / max(funding_prior_90d, 1)`; if no prior funding, `min(35, log1p(funding_90d_usd) × 3)` | `FundingRound` |
| **hiring_velocity** | `min(25, new_jobs_7d × 3 + (active_jobs / max(active_jobs_90d_ago, 1)) × 10)` — **needs `active_jobs_90d_ago` snapshot**; interim: `min(25, new_jobs_7d × 4 + active_jobs × 0.3)` | `Job` |
| **news_velocity** | `min(15, (news_mentions_30d / max(news_mentions_prior_30d, 1)) × 8)` — interim: `min(15, news_mentions_30d × 2)` | `NewsEntityLink` |
| **product_momentum** | `min(15, log1p(product_likes + product_saves) × 2 + (newest_product_launch within 180d ? 5 : 0))` | `Product` |
| **valuation_signal** | `10` if `latestValuationUsd` set and `rounds_90d >= 1`; `5` if only `totalFundingUsd` increased via new round; else `0` | `Startup`, `FundingRound` |

#### Normalization for display

Expose a **display growth %** for the UI sparkline card:

```
display_growth_pct = clamp(50, 500, round((growth_score / max_score_across_cohort) × 400))
```

Until real sparkline time-series exists, generate a synthetic 10-point curve from `growth_score` tiers (seed data approach in mock).

#### Selection

- Top **N** by `growth_score` (homepage: 8–12).
- Exclude startups with `funding_90d = 0` AND `new_jobs_7d = 0` AND `news_mentions_30d = 0` (no evidence of movement).
- Penalize late-stage giants: `×0.7` if `is_late_stage` (keeps rail focused on *fast* growers, not just large ones).

#### New data required for accuracy

| Priority | Signal |
|----------|--------|
| **P0** | `startup_metrics_daily` — funding total, active job count, news count (for true deltas) |
| **P1** | Valuation history (quarterly snapshots) |
| **P2** | Revenue/headcount enrichment (not in schema) |
| **P3** | GitHub star velocity, web traffic estimates |

---

## 3. Emerging

**Question:** *Who is early, under-the-radar, but showing real signals?*

**Intent:** Longer discovery horizon. Favor **young / early-stage** startups with **recent first-time signals**, not yet dominant. Mock UI uses `isEmerging` flag.

### Gate filters (must pass all)

```
NOT is_late_stage
AND (
  is_early_stage
  OR foundedYear >= current_year - 4
  OR days_since_published <= 365
)
AND totalFundingUsd < $200M   (configurable ceiling)
AND latestValuationUsd < $1B OR null   (not yet unicorn)
```

### Formula (0–100)

```
emerging_score =
    early_stage_fit     × 0.25   (max 25)
  + first_signal_bonus  × 0.30   (max 30)
  + investor_quality    × 0.20   (max 20)
  + product_newness     × 0.15   (max 15)
  + freshness           × 0.10   (max 10)
```

#### Component definitions

| Component | Calculation (cap) | Data source |
|-----------|-------------------|-------------|
| **early_stage_fit** | `25` if PRE_SEED/SEED; `18` if SERIES_A; `10` if SERIES_B; `0` otherwise | `Startup.stage`, latest `FundingRound.roundType` |
| **first_signal_bonus** | `+10` first funding ever in last 12mo; `+10` first product launch in last 12mo; `+10` first news mention in last 30d (max 30) | `FundingRound`, `Product.launchDate`, `NewsEntityLink` |
| **investor_quality** | `min(20, tier1_investor_count × 5 + (has_recent_lead ? 5 : 0))` | `FundingParticipant`, `InvestorPortfolio`, `Investor` |
| **product_newness** | `15` if product launched ≤180d; `8` if ≤365d; `+5` if `product.savesCount + likesCount > 50` | `Product` |
| **freshness** | `10` if `days_since_updated ≤ 30`; `5` if ≤90; `0` otherwise | `Startup.updatedAt`, `lastVerifiedAt` |

#### Exclusions

- Already in **Trending** top 6 (optional dedup).
- `totalFundingUsd > $200M` or `latestValuationUsd ≥ $1B`.
- Companies older than 5 years with no funding/product activity in 12 months.

#### Selection

- Top **N** by `emerging_score` (homepage: 4–8).
- Minimum threshold: `emerging_score >= 20`.
- Boost underrepresented categories: `+5` if primary category has <3% of corpus.

#### New data required for accuracy

| Priority | Signal |
|----------|--------|
| **P1** | Reliable `stage` / `roundType` on all startups (data quality) |
| **P2** | `InvestorPortfolio.firstInvestedAt` populated (first-check detection) |
| **P3** | Founder pedigree score (serial founder, ex-FAANG) — partial via `Founder.careerHistoryJson` |
| **P3** | Accelerator cohort membership (YC batch, etc.) — not in schema |

---

## Cross-rail comparison

| Dimension | Trending | Fastest Growing | Emerging |
|-----------|----------|-----------------|----------|
| **Time window** | 7–14 days | 90 days (delta vs prior 90d) | 12 months (first signals) |
| **Primary signals** | News, recent funding, hiring burst | Funding/hiring/news velocity | Early stage + firsts + investor quality |
| **Penalizes large cos** | No | Mildly (late-stage ×0.7) | Yes (hard caps) |
| **Works with sparse data** | Moderate (funding + jobs help) | Weak without snapshots | Moderate (stage + publishedAt) |
| **Mock UI field** | `isTrending`, `trendingRank`, `trendingViews` | `growth`, `sparkline` | `isEmerging` |

---

## Recommended schema additions (phase 2)

**Implemented in:** migration `20260628120000_add_startup_discovery_rankings`

See also: [STARTUP_DISCOVERY_SCHEMA.md](./STARTUP_DISCOVERY_SCHEMA.md) for model definitions and cron vs on-read tradeoffs.

### Tables

| Table | Purpose |
|-------|---------|
| `StartupMetricSnapshot` | One row per startup per calendar day — time-series inputs for velocity |
| `StartupRanking` | Materialized latest score + rank per rail (`TRENDING`, `FASTEST_GROWING`, `EMERGING`) |
| `RankingComputationRun` | Audit log per nightly cron execution |

### Denormalized on `Startup`

| Column | Purpose |
|--------|---------|
| `pageViewCount7d` / `pageViewCount30d` | Rolling page views (updated by cron from snapshots) |
| `discoveryScoresComputedAt` | When rankings were last materialized |

---

## Implementation order

1. **Phase 1 (ship with existing data):** Implement Emerging + Trending using funding dates, news links, jobs, product launch dates. Use lifetime product counts with known limitations.
2. **Phase 2:** Add `StartupMetricsDaily` + page view tracking; unlock accurate Fastest Growing.
3. **Phase 3:** External mentions ingestion; refine Trending news_burst.

---

## Open questions for product

1. Should **Fastest Growing** include late-stage unicorns raising mega-rounds, or focus on % growth from a smaller base?
2. Should the three rails **deduplicate** on the homepage?
3. Is **AI-only** (`primaryCategory`) a hard filter for all three rails?
4. Do we weight **tier-1 investors** (a16z, Sequoia) explicitly, or rely on `Investor.dataQualityScore`?
