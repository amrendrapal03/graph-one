# Startup Discovery — Implementation Guide

Companion to [STARTUP_DISCOVERY_SCORING.md](./STARTUP_DISCOVERY_SCORING.md) and [STARTUP_DISCOVERY_SCHEMA.md](./STARTUP_DISCOVERY_SCHEMA.md).

This document describes what was built, how every schema field is populated, and how to bootstrap production.

---

## File map

| Area | Path |
|------|------|
| Scoring formulas | `src/jobs/startup-discovery/scoring.ts` |
| Signal aggregation | `src/jobs/startup-discovery/aggregate.ts` |
| Cron orchestration | `src/jobs/compute-startup-rankings.job.ts` |
| Page view recording | `src/modules/startups/startup-page-views.service.ts` |
| Public discovery APIs | `src/modules/startups/startup-discovery.service.ts` |
| Routes | `src/modules/startups/startup.routes.ts` |
| Cron entrypoint | `src/server.ts` + `wrangler.toml` (`0 6 * * *` UTC) |
| Migrations | `20260628120000_add_startup_discovery_rankings`, `20260705120000_add_startup_page_view_daily` |

---

## Schema fill matrix

Every new table/column has an automated fill path.

### Tables

| Table | Filled by | Source |
|-------|-----------|--------|
| `startup_metric_snapshots` | Nightly cron `writeMetricSnapshots()` | Aggregated funding, jobs, news, products, page views |
| `startup_rankings` | Nightly cron `persistRankings()` | Scored output per rail |
| `ranking_computation_runs` | Cron start/end | Audit log (`statsJson`, duration, errors) |
| `startup_page_view_daily` | `POST /api/v1/startups/:slug/view` | Profile page view beacon (frontend follow-up) |

### `Startup` columns

| Column | Filled by |
|--------|-----------|
| `discoveryScoresComputedAt` | Cron after each ranking run |
| `pageViewCount7d` | Cron rollup from `startup_page_view_daily` (last 7 days) |
| `pageViewCount30d` | Cron rollup from `startup_page_view_daily` (last 30 days) |

### Display proxy (when no page views recorded)

If a startup has zero rows in `startup_page_view_daily`, the cron uses a **display-only** proxy for `trendingViews` API labels:

```text
pageViewCount7d = newsMentionCount7d × 50 + jobViewCount7d
```

This does **not** change scoring formulas — only the human-readable `trendingViews` string on discovery APIs.

### Signals from existing tables (no new ingestion)

- `FundingRound`, `FundingParticipant` → funding velocity, recency, tier-1 investors
- `Job` → hiring burst, platform interest (cumulative view counts)
- `NewsEntityLink` + `NewsArticle` → news burst / velocity
- `Product` → product buzz, emerging newness

---

## API contract

### Public discovery rails

```http
GET /api/v1/startups/trending?page=1&limit=5
GET /api/v1/startups/fastest-growing?page=1&limit=5
GET /api/v1/startups/emerging?page=1&limit=5
```

Response shape:

```json
{
  "success": true,
  "lastUpdated": "2026-06-28T06:00:00.000Z",
  "count": 5,
  "total": 12,
  "page": 1,
  "limit": 5,
  "totalPages": 3,
  "data": []
}
```

- **Trending** items: `trendingRank`, `trendingViews`, `isTrending`
- **Fastest growing** items: `growth`, `sparkline`, `label`
- **Emerging** items: `isEmerging: true` + standard card fields

`lastUpdated` = latest `computedAt` on `startup_rankings` for that rail.

### Page view beacon

```http
POST /api/v1/startups/:slug/view
```

```json
{
  "success": true,
  "data": {
    "startupId": "cuid...",
    "slug": "anthropic",
    "viewDate": "2026-07-05",
    "viewCount": 42
  }
}
```

Call when a user opens a startup profile. Frontend wiring is a follow-up PR.

### Admin bootstrap

```http
POST /api/v1/admin/startups/compute-rankings
```

Requires admin auth. Triggers the same pipeline as the daily cron.

---

## Bootstrap runbook

### 1. Apply migrations

```bash
cd atlas-backend
npx prisma migrate deploy
```

Applies:

- `20260628120000_add_startup_discovery_rankings`
- `20260705120000_add_startup_page_view_daily`

### 2. Deploy Worker

Deploy `graph-one-api` so `server.ts` scheduled handler and new routes are live.

### 3. First ranking compute

```bash
curl -X POST "https://graph-one-api.vcscorecard.workers.dev/api/v1/admin/startups/compute-rankings" \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

### 4. Verify endpoints

```bash
curl "https://graph-one-api.vcscorecard.workers.dev/api/v1/startups/trending?limit=5"
curl "https://graph-one-api.vcscorecard.workers.dev/api/v1/startups/fastest-growing?limit=5"
curl "https://graph-one-api.vcscorecard.workers.dev/api/v1/startups/emerging?limit=5"
```

### 5. Optional — seed page views for testing

```bash
curl -X POST "https://graph-one-api.vcscorecard.workers.dev/api/v1/startups/anthropic/view"
```

Re-run compute-rankings to roll views into `Startup.pageViewCount7d`.

---

## Cron pipeline

```
1. INSERT ranking_computation_runs (RUNNING)
2. aggregateStartupSignals() for all published startups
3. UPSERT startup_metric_snapshots (today)
4. Load prior snapshot (today − 90d) for velocity
5. Score Trending / Fastest Growing / Emerging
6. UPSERT startup_rankings (delete stale rows per rail)
7. UPDATE Startup.pageViewCount7d/30d, discoveryScoresComputedAt
8. UPDATE ranking_computation_runs (COMPLETED + statsJson)
```

Schedule: **06:00 UTC daily** (`wrangler.toml`).

---

## Known limitations

| Limitation | Impact | Future fix |
|------------|--------|------------|
| `Job.viewCount` is lifetime, not 7-day | Platform interest approximated | Daily job metric snapshots |
| No 90d snapshot history on day 1 | Fastest Growing uses live funding windows | Runs improve after ~90 days of cron |
| `sparklineJson` is synthetic | UI curve is illustrative | Real time-series from snapshots |
| Emerging dedupes Trending top 6 | Same startup rarely appears in both | By design per scoring doc |
| Snapshot retention (400 days) | Not automated | Monthly purge job (ops) |

---

## Tests

```bash
npm run type-check
npx vitest run tests/startup-rankings.test.ts
npx vitest run tests/startup-discovery.test.ts
npx vitest run tests/startup-page-views.test.ts
npx vitest run tests/startup-rankings-compute.test.ts
```
