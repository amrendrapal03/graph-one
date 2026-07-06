# Atlas Backend — API Reference

> **Base URL:** `https://<your-domain>`  
> **API Version:** `v1`  
> **Auth:** Unless marked `Public`, endpoints require a valid `Authorization: Bearer <token>` header.

---

## Table of Contents

- [System](#system)
- [Frontend APIs](#frontend-apis)
  - [Auth](#auth)
  - [Users](#users)
  - [News](#news)
  - [Comments](#comments)
  - [Newsletter](#newsletter)
  - [Search](#search)
  - [Startups](#startups)
  - [Investors](#investors)
  - [Founders](#founders)
  - [Categories](#categories)
  - [Jobs](#jobs)
  - [Saved Jobs](#saved-jobs)
  - [Products](#products)
  - [Funding Events](#funding-events)
  - [Company Profiles](#company-profiles)
  - [Homepage](#homepage)
- [Ingestion APIs](#ingestion-apis)
  - [Sources](#sources)
  - [Ingestion Runs](#ingestion-runs)
  - [Claims](#claims)
  - [Pipeline Stats](#pipeline-stats)
  - [Crawler Submit](#crawler-submit)
  - [Product Ingestion](#product-ingestion)
- [Admin APIs](#admin-apis)
  - [Admin Review Queue](#admin-review-queue)
  - [Source Claims (Admin Review)](#source-claims-admin-review)
  - [Admin Jobs](#admin-jobs)
  - [Admin Products](#admin-products)

---

## System

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/` | Public | Health ping — returns `{ hello: "world" }` |
| `GET` | `/health` | Public | DB connectivity check — returns status and database connection state |

---

## Frontend APIs

### Auth

> Base: `/api/v1/auth`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/auth/register` | Public | Register a new user account |
| `POST` | `/api/v1/auth/login` | Public | Login and get a session token |
| `POST` | `/api/v1/auth/logout` | Bearer Token | Invalidate the current session |
| `GET` | `/api/v1/auth/me` | Bearer Token | Get the currently authenticated user's profile |
| `GET` | `/api/v1/auth/sessions` | `requireAuth` | List all active sessions for the authenticated user |
| `DELETE` | `/api/v1/auth/sessions/:id` | `requireAuth` | Revoke a specific session by ID |
| `POST` | `/api/v1/auth/forgot-password` | Public | Request a password reset email |
| `POST` | `/api/v1/auth/reset-password` | Public | Reset password using a reset token |

---

### Users

> Base: `/api/v1/users`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/users/:id` | `requireAuth` | Get a user profile by ID (self or admin sees email; others see public fields only) |
| `PATCH` | `/api/v1/users/:id` | `requireAuth` | Update a user's profile (own profile only, or admin) |

---

### News

> Base: `/api/v1/news`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/news` | Public | List published news articles. Supports query params for filtering/pagination |
| `GET` | `/api/v1/news/search` | Public | Full-text search across news articles (`?q=<term>`, min 2 chars, returns top 10) |
| `GET` | `/api/v1/news/:slug` | Public | Get a single published article by slug |
| `GET` | `/api/v1/news/:slug/upvote` | Public (optional auth) | Get upvote count + whether current user has upvoted |
| `POST` | `/api/v1/news/:slug/upvote` | `requireAuth` | Upvote an article |
| `DELETE` | `/api/v1/news/:slug/upvote` | `requireAuth` | Remove upvote from an article |

**Query params for `GET /api/v1/news`:**

| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Results per page |
| `tag` | string | Filter by tag |
| `category` | string | Filter by category |

---

### Comments

> Base: `/api/v1/news` (mounted alongside news routes)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/news/:slug/comments` | Public | List comments for a news article by slug (paginated) |
| `POST` | `/api/v1/news/:slug/comments` | `requireAuth` | Post a comment (or reply) on a news article |

---

### Newsletter

> Base: `/api/v1/newsletter`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/newsletter/subscribe` | Public | Subscribe an email to the newsletter |
| `GET` | `/api/v1/newsletter/unsubscribe` | Public | Preview unsubscribe (validates token, returns masked email preview) |
| `POST` | `/api/v1/newsletter/unsubscribe` | Public | Confirm unsubscribe using a token from email |

---

### Search

> Base: `/api/v1/search`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/search` | Public | Global full-text search across news, jobs, startups, founders, investors, and products (`?q=<term>`, returns top 5 per category) |
| `GET` | `/api/v1/search/autocomplete` | Public | Prefix-based autocomplete (`?q=<term>`, max 8 results, cached 30s) |
| `GET` | `/api/v1/search/suggestions` | Public | Context-aware suggestions (`?q=<term>&context=jobs\|companies`, cached 60s) |

**Query params for `GET /api/v1/search`:**

| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Search term (min 2 chars) |
| `type` | string | Comma-separated entity types: `startup,founder,investor,product,job` |
| `category` | string | Category slug (e.g. `generative-ai`, `ai-agents`) |
| `location` | string | Country code or city slug (e.g. `US`, `IN`, `san-francisco`) |
| `stage` | string | Funding stage (e.g. `seed`, `series-a`) |
| `limit` | number | Page size (default: 20) |
| `cursor` | string | Pagination cursor (last `id` from previous response) |

---

### Startups

> Base: `/api/v1/startups`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/startups` | Public | List published startups |
| `GET` | `/api/v1/startups/search` | Public | Full-text search across startups (`?q=<term>`, min 2 chars, returns top 10) |
| `GET` | `/api/v1/startups/:slug` | Public | Get a single startup by slug |
| `PATCH` | `/api/v1/startups/:startupId/recruiter-activity` | `requireAdmin` | Update recruiter last-active timestamp (HOT badge signal) |

---

### Investors

> Base: `/api/v1/investors`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/investors` | Public | List published investors |
| `GET` | `/api/v1/investors/search` | Public | Full-text search across investors (`?q=<term>`, min 2 chars, returns top 10) |
| `GET` | `/api/v1/investors/:slug` | Public | Get a single investor by slug |
| `GET` | `/api/v1/investors/:slug/portfolio` | Public | Get an investor's portfolio companies |
| `GET` | `/api/v1/investors/:slug/funding-rounds` | Public | Get funding rounds the investor participated in |
| `POST` | `/api/v1/investors` | `requireAdmin` | Create a new investor |
| `POST` | `/api/v1/investors/:slug/portfolio` | `requireAdmin` | Add a portfolio entry to an investor |
| `POST` | `/api/v1/investors/:slug/funding-rounds` | `requireAdmin` | Add a funding round participation |
| `PATCH` | `/api/v1/investors/:slug` | `requireAdmin` | Update an investor |
| `DELETE` | `/api/v1/investors/:slug` | `requireAdmin` | Delete an investor |

---

### Founders

> Base: `/api/v1/founders`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/founders` | Public | List published founders |
| `GET` | `/api/v1/founders/search` | Public | Full-text search across founders (`?q=<term>`, min 2 chars, returns top 10) |
| `GET` | `/api/v1/founders/:slug` | Public | Get a single founder by slug |
| `GET` | `/api/v1/founders/:slug/startups` | Public | Get startups associated with a founder |
| `POST` | `/api/v1/founders` | Public (no auth guard) | Create a new founder |
| `PATCH` | `/api/v1/founders/:slug` | Public (no auth guard) | Update a founder |
| `DELETE` | `/api/v1/founders/:slug` | Public (no auth guard) | Delete a founder |

---

### Categories

> Base: `/api/v1/categories`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/categories` | Public | List all categories (paginated: `?page=1&limit=20`) |
| `GET` | `/api/v1/categories/:slug` | Public | Get a category and its market map data by slug (cached 5 min) |

**Query params for `GET /api/v1/categories`:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 20 | Results per page (max 100) |

---

### Jobs

> Base: `/api/v1/jobs`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/jobs` | Public | List active jobs with filtering (cached 60s at edge) |
| `GET` | `/api/v1/jobs/search` | Public | Full-text search across jobs (`?q=<term>`, min 2 chars, returns top 10) |
| `GET` | `/api/v1/jobs/:slug` | Public | Get a single job by slug |
| `GET` | `/api/v1/jobs/:jobId/similar` | Public | Get similar jobs to a given job |
| `POST` | `/api/v1/jobs/:jobId/view` | Public | Track a job view event (fire-and-forget) |
| `POST` | `/api/v1/jobs/:jobId/apply-click` | Public | Track a job apply-click event (fire-and-forget) |

**Query params for `GET /api/v1/jobs`:**

| Param | Type | Description |
|-------|------|-------------|
| `keyword` | string | Keyword search filter |
| `role_family` | string | Filter by role family |
| `seniority` | string | Filter by seniority level |
| `location` | string | Filter by location |
| `remote` | `true\|false` | Filter remote jobs |
| `startup` | string | Filter by startup |
| `salary_min` | number | Minimum salary filter |
| `cursor` | string | Pagination cursor (for infinite scroll) |
| `limit` | number | Page size (default: 20) |

---

### Saved Jobs

> Base: `/api/v1/saved-jobs`  
> **All routes require `requireAuth`**

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/saved-jobs` | `requireAuth` | Get the list of saved job IDs for the current user |
| `GET` | `/api/v1/saved-jobs/details` | `requireAuth` | Get paginated full job details for saved jobs (`?page=1&limit=20`) |
| `POST` | `/api/v1/saved-jobs` | `requireAuth` | Save a job (`{ jobId }` in request body) |
| `DELETE` | `/api/v1/saved-jobs/:jobId` | `requireAuth` | Unsave a job |

---

### Products

> Base: `/api/v1/products`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/products` | Public | List all products |
| `GET` | `/api/v1/products/featured` | Public | Get featured products |
| `GET` | `/api/v1/products/compare` | Public | Get products for comparison view |
| `GET` | `/api/v1/products/search` | Public | Full-text search across products (`?q=<term>`, min 2 chars, returns top 10) |
| `GET` | `/api/v1/products/:slug` | Public | Get a single product by slug |

---

### Funding Events

> Base: `/api/v1/funding`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/funding` | Public | Get the funding rounds feed (filterable, paginated with cursor) |
| `GET` | `/api/v1/funding/:slug` | Public | Get a single funding round by slug (with optional cursor-paginated sub-data) |

**Query params for `GET /api/v1/funding`:**

| Param | Type | Description |
|-------|------|-------------|
| `round_type` | enum | `PRE_SEED`, `SEED`, `SERIES_A`, `SERIES_B`, `SERIES_C`, `SERIES_D`, `IPO`, `UNKNOWN` |
| `date_from` | date | Filter from date |
| `date_to` | date | Filter to date |
| `category_id` | CUID | Filter by category |
| `investor_id` | CUID | Filter by investor |
| `startup_id` | CUID | Filter by startup |
| `limit` | number | Page size (default: 20, max: 100) |
| `cursor` | CUID | Pagination cursor |

---

### Company Profiles

> Base: `/api/v1/companies`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/companies/:slug` | Public | Get a rich company profile snapshot by slug (includes timeline, ecosystem graph, similar companies, leadership, etc.) |

---

### Homepage

> Base: `/api/v1/homepage`  
> All homepage routes are cached (`s-maxage=60, stale-while-revalidate=30`)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/homepage/trending-startups` | Public | Get trending startups for homepage widget (`?limit=<n>`) |
| `GET` | `/api/v1/homepage/funding-rounds` | Public | Get latest funding rounds for homepage widget (`?limit=<n>`) |
| `GET` | `/api/v1/homepage/founders` | Public | Get founder spotlight cards for homepage widget (`?limit=<n>`) |

---

## Ingestion APIs

> Base: `/api/v1/ingestion`  
> These endpoints are used by data pipelines and crawlers to feed data into Atlas.

---

### Sources

> Manages registered data sources (crawlers, scrapers, RSS feeds, etc.)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/ingestion/sources` | Public | List all registered ingestion sources |
| `GET` | `/api/v1/ingestion/sources/:id` | Public | Get a single source by ID |
| `POST` | `/api/v1/ingestion/sources` | `requireAdmin` | Register a new ingestion source |
| `PATCH` | `/api/v1/ingestion/sources/:id` | `requireAdmin` | Update an existing ingestion source |

---

### Ingestion Runs

> Tracks individual pipeline execution runs tied to a source.

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/ingestion/runs` | `requireAdmin` | List all ingestion runs |
| `GET` | `/api/v1/ingestion/runs/:id` | `requireAdmin` | Get details of a specific run |
| `POST` | `/api/v1/ingestion/runs` | `requireAdmin` | Create/start a new ingestion run |
| `PATCH` | `/api/v1/ingestion/runs/:id/complete` | `requireAdmin` | Mark a run as complete |

---

### Claims

> Source claims are structured data payloads submitted by a source run for admin review before publishing.

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/ingestion/claims` | `requireAdmin` | List all source claims (filterable) |
| `POST` | `/api/v1/ingestion/claims` | `requireAdmin` | Submit a batch of claims from a run |

---

### Pipeline Stats

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/v1/ingestion/stats` | `requireAdmin` | Get aggregate dashboard stats for the ingestion pipeline |

---

### Crawler Submit

> Primary entry point for external crawlers/scrapers to push raw records.

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/ingestion/submit` | `requireIngestionToken` | Submit a raw crawler record envelope (auto-routed internally by record type) |

**Request Body — `CrawlerEnvelope` (dispatched by `record_type`):**

| `record_type` | Description |
|---------------|-------------|
| `news` | Ingest a news article |
| `startup` | Ingest or update a startup entity |
| `investor` | Ingest or update an investor entity |
| `product` | Ingest or update a product entity |
| `timeline_milestone` | Add a timeline milestone to a company profile |
| `ownership_entry` | Add an ownership/equity entry |
| `leadership` | Add a leadership / C-suite entry |
| `acquisition` | Add an acquisition record |
| `investment` | Add an investment record |
| `competitor` | Add a competitor relationship |
| `news_item` | Add a company-level news item |
| `research_paper` | Add a research paper |
| `patent` | Add a patent record |
| `alumni` | Add a notable alumni record |

---

### Product Ingestion

> Dedicated bulk product ingestion endpoint for data pipelines.

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/ingestion/products` | `requireIngestionToken` | Bulk ingest/upsert a batch of product records |

---

## Admin APIs

### Admin Review Queue

> Mounted at `/api` root (no `/v1` prefix).

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/admin/review-queue` | `requireAdmin` | List the admin review queue (filterable by status, type, etc.) |
| `GET` | `/api/admin/review-queue/:id` | `requireAdmin` | Get details of a single review item |
| `POST` | `/api/admin/review-queue/:id/assign` | `requireAdmin` | Assign a review item to an admin |
| `POST` | `/api/admin/review-queue/:id/approve` | `requireAdmin` | Approve a review item (publishes the entity) |
| `POST` | `/api/admin/review-queue/:id/reject` | `requireAdmin` | Reject a review item |
| `POST` | `/api/admin/review-queue/:id/merge` | `requireAdmin` | Merge a review item into an existing entity |

---

### Source Claims (Admin Review)

> Mounted at `/api` root (no `/v1` prefix).

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/source-claims` | `requireAdmin` | List source claims (with query filters) |
| `GET` | `/api/source-claims/:id` | `requireAdmin` | Get a single source claim by ID |
| `POST` | `/api/source-claims` | `requireIngestionToken` | Submit a new source claim (used by ingestion pipeline) |

---

### Admin Jobs

> Base: `/api/v1/admin/jobs`  
> All routes require `requireAdmin`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/admin/jobs/compute-trending` | `requireAdmin` | Manually trigger the daily trending-score computation job |

---

### Admin Products

> Base: `/api/v1/admin/products`  
> All routes require `requireAdmin`

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/admin/products` | `requireAdmin` | Create a new product |
| `PATCH` | `/api/v1/admin/products/:id` | `requireAdmin` | Update an existing product |
| `DELETE` | `/api/v1/admin/products/:id` | `requireAdmin` | Soft-delete a product |

---

## Auth Middleware Reference

| Middleware | Description |
|------------|-------------|
| `requireAuth` | Validates a Bearer JWT session token; injects `user` into context |
| `requireAdmin` | Same as `requireAuth` but additionally asserts `user.role === "ADMIN"` |
| `requireIngestionToken` | Validates a static ingestion API token (used by crawlers/pipelines) |

---

*Last updated: 2026-07-06*
