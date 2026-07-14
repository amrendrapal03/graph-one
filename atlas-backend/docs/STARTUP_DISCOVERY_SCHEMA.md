# Startup Discovery — Schema & Computation Design

Companion to [STARTUP_DISCOVERY_SCORING.md](./STARTUP_DISCOVERY_SCORING.md). Defines Prisma models for daily metric snapshots and materialized rankings.

**Migration:** `20260628120000_add_startup_discovery_rankings`

---

## Prisma models

### `StartupMetricSnapshot`

One row per **startup × calendar day (UTC)**. The nightly cron writes today's row before scoring.

Stores both **point-in-time copies** (`totalFundingUsd`, `activeJobCount`) and **rolling windows materialized at snapshot time** (`fundingUsd90d`, `newsMentionCount7d`). Fastest Growing compares today's snapshot to the row from **90 days ago**:

```
funding_velocity_ratio = fundingUsd90d_today / max(fundingUsd90d_90d_ago, 1)
hiring_velocity_ratio  = activeJobCount_today / max(activeJobCount_90d_ago, 1)
```

Retention policy (operational, not in schema): keep 400 days of snapshots, purge older rows monthly.

### `StartupRanking`

**Materialized latest** ranking per startup per rail. One row per `(startupId, rankingType)` — upserted each cron run.

| Field | Use |
|-------|-----|
| `score` | Raw 0–100 score from algorithm |
| `rank` | 1 = top within rail |
| `displayGrowthPct` | UI label for Fastest Growing (e.g. `+418%`) |
| `sparklineJson` | 10-point curve until real time-series exists |
| `scoreBreakdownJson` | Debug: `{ "news_burst": 12, "funding_recency": 20, ... }` |
| `computationRunId` | Links to audit run |

**Homepage query:**

```sql
SELECT s.*, r.score, r.rank, r.displayGrowthPct, r.sparklineJson
FROM startup_rankings r
JOIN "Startup" s ON s.id = r."startupId"
WHERE r."rankingType" = 'TRENDING'
ORDER BY r.rank ASC
LIMIT 12;
```

### `RankingComputationRun`

Audit trail per execution. `statsJson` example:

```json
{
  "snapshots_written": 1240,
  "trending_count": 12,
  "fastest_growing_count": 12,
  "emerging_count": 8,
  "duration_ms": 8420
}
```

### `Startup` additions

| Field | Purpose |
|-------|---------|
| `pageViewCount7d` | Denormalized from latest snapshot for list APIs |
| `pageViewCount30d` | Same |
| `discoveryScoresComputedAt` | Staleness check / cache headers |

Scores and ranks live on **`StartupRanking`**, not on `Startup`, to avoid dual sources of truth.

---

## Nightly cron pipeline

```
1. INSERT RankingComputationRun (status=RUNNING)
2. FOR each published startup:
     aggregate signals from FundingRound, Job, NewsEntityLink, Product, ...
     UPSERT StartupMetricSnapshot (startupId, snapshotDate=today)
     UPDATE Startup.pageViewCount7d/30d from snapshot
3. Load today's snapshots + snapshot from today-90d
4. Compute trending_score, growth_score, emerging_score per startup
5. Assign ranks per rail; apply eligibility filters + category diversity caps
6. UPSERT StartupRanking rows (transaction: delete orphans optional, or upsert all)
7. UPDATE Startup.discoveryScoresComputedAt
8. UPDATE RankingComputationRun (status=COMPLETED, statsJson, finishedAt)
```

Trigger: Cloudflare cron (`0 6 * * *` UTC in `wrangler.toml`) / `POST /api/v1/admin/startups/compute-rankings` (mirror `compute-trending` for jobs).

---

## Compute on-read vs precompute (cron)

| | **Precompute via cron (recommended)** | **Compute on-read** |
|---|--------------------------------------|---------------------|
| **Homepage latency** | ~5–20 ms (indexed read on `startup_rankings`) | 500 ms–5 s+ (joins across funding, jobs, news, products per request) |
| **DB load** | Bursty once/day; predictable | Spikes on every homepage view |
| **Fastest Growing accuracy** | Requires snapshots anyway — cron writes them first | Must still query 90d history or re-aggregate live |
| **Consistency** | All users see same rail for 24h | Scores drift between requests as new funding ingests |
| **Debugging** | `scoreBreakdownJson` + `RankingComputationRun` audit | Hard to reproduce "what did user see at 3pm?" |
| **Staleness** | Rankings up to 24h old | Always fresh |
| **Implementation** | Cron job + materialized table | Complex SQL or in-memory scoring service |

### Recommendation

**Precompute via cron** for all three rails. The scoring doc already joins 6+ signal sources with time windows — doing that on every homepage load does not scale on Cloudflare Workers + Postgres.

**Hybrid (optional later):**

- Cron: full recompute nightly.
- Intraday boost: if a startup gets a funding round via ingestion, enqueue a **single-startup rescore** into `EntityChangeOutbox` (already in schema) rather than recomputing the full corpus on-read.

### When on-read is acceptable

- Admin preview tool ("what would this startup score today?")
- Unit tests for formula changes
- Low-traffic internal dashboards

Never use on-read for the public homepage at scale.

---

## Why not scores on `Startup`?

Early draft put `trendingScore`, `growthRank`, etc. on `Startup`. Rejected because:

1. Three rails × score + rank = 6+ columns that change together — better as normalized rows.
2. `StartupRanking` can store rail-specific UI fields (`displayGrowthPct`, `sparklineJson`) without bloating the core entity.
3. Future fourth rail (e.g. `HIRING`) adds a row pattern, not a migration on `Startup`.

Only **page view rollups** stay denormalized on `Startup` because list endpoints need them without joining snapshots.

---

## Future extensions (not in this migration)

| Need | Model |
|------|-------|
| Raw page-view events | `StartupPageViewEvent` (startupId, viewedAt) → rolled into snapshot |
| Historical ranking audit | `StartupRankingHistory` (copy `StartupRanking` per run, drop unique constraint) |
| Product engagement deltas | `ProductMetricSnapshot` or event log |
| External mentions | `ExternalMention` (startupId, source, url, mentionedAt) |
