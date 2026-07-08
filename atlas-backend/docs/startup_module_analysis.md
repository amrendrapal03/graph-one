# Startup Module Analysis (atlas-backend)

This document provides an end-to-end analysis of the `Startup` module within the `atlas-backend` codebase.

## 1. Schema (`schema.prisma`)

The core of the module is the `Startup` Prisma model, which stores profile information, metrics, relations, and search indexes for startups.

### Key Fields & Attributes
- **Identifiers**: `id` (cuid), `slug` (unique), `name`, `legalName`.
- **Profile Details**: `websiteUrl` (unique), `logoUrl`, `shortDescription`, `longDescription`, `tagline`.
- **Metadata/Metrics**: `foundedYear`, `companyStage`, `employeeRange`, `employeeCount`, `stage`.
- **Financials**: `totalFundingUsd`, `latestValuationUsd`.
- **Status & Auditing**: `status`, `dataQualityScore`, `profileCompleteness`, `isActivelyHiring`, `publishedAt`, `lastVerifiedAt`.
- **Trending/Activity**: `recruiterLastActiveAt` (used for HOT badge/trending signals).
- **Search**: `search_vector` (`Unsupported("tsvector")`) which is indexed via Gin for full-text search.

### Relationships
- **Categories**: Belongs to a `primaryCategory` (`Location`) and multiple `categories` (Many-to-Many).
- **Location**: Has an `hqLocation` mapping to the `Location` model.
- **Jobs**: Has many `jobs`.
- **Products**: Has many `products`.
- **Fundraising/Investors**: Connects to `portfolioEntries` (`InvestorPortfolio`), `fundingRounds`, and `founderLinks` (`StartupFounder`).

---

## 2. Ingestion Pipeline

The ingestion layer brings in data from external sources (e.g., crawlers, scrapers) and feeds it into the database.

### Zod Validation (`ingestion.schema.ts`)
Ingestion requests hit a discriminated union schema (`CrawlerEnvelopeSchema`) based on `recordType`. For startups, the expected payload is:
- `recordType`: `"STARTUP"`
- `content` (`StartupContentSchema`):
  - Validates all major fields (e.g., `name` and `slug` as required/optional strings, `websiteUrl` and `logoUrl` as valid URLs, `totalFundingUsd` as a number).
  - Includes nested objects for `hqLocation` (which can include `city`, `country`, `raw`).
  - Accepts lists for `categories` (array of strings) and a single `primaryCategory` string.

### Controller Logic (`ingestion.controller.ts`)
The `submitCrawlerRecordHandler` manages the ingestion flow for startups:
1. **Source Resolution**: Resolves or registers the data source (`resolveOrCreateSource`).
2. **Startup Resolution**: Looks for an existing startup by its name (case-insensitive).
3. **Data Mapping**: 
   - Dynamically resolves/creates the `hqLocation` (using `resolveOrCreateLocation`).
   - Dynamically resolves/creates categories for `categories` and `primaryCategory` (using `resolveOrCreateCategory`).
4. **Upsert Logic**:
   - **If it exists as a `"STUB"`**: (Stubs are usually auto-created when a Job or other entity references a startup that doesn't exist yet). It updates the stub with the full ingested payload and promotes its status to `"ACTIVE"`.
   - **If it exists as `"ACTIVE"`**: It refreshes the fields with the ingested data without overriding the active status.
   - **If it doesn't exist**: It creates a brand new record with `"ACTIVE"` status.

---

## 3. Read & Update APIs (The `startups` module)

The client-facing APIs provide access to the startup data.

### Routes (`startup.routes.ts`)
- `GET /`: Lists and filters startups.
- `GET /search?q=`: Performs a fast, full-text SQL search.
- `GET /:slug`: Fetches a single startup by its slug.
- `PATCH /:startupId/recruiter-activity`: Admin-only route to update the last active timestamp for recruiters.

### Controller & Service Logic (`startup.controller.ts` & `startup.service.ts`)
- **List/Filter (`getStartups`)**:
  - Parses query params: `page`, `limit`, `category`, `location`, `stage`, `funding_min`, `employee_range`.
  - Service (`getAllStartups`) builds a Prisma query applying the filters. It uses `>=` for `funding_min` and exact matches for `stage`, `location`, `category`, and `employee_range`.
  - Returns paginated results, including relationships (`hqLocation`, `primaryCategory`, `categories`) and a count of **active, non-expired jobs**.
  - Formats output (e.g., appending `entityType: 'STARTUP'`).

- **Single Record (`getStartup`)**:
  - Checks if the requested slug is a reserved keyword (e.g., `jobs`, `admin`).
  - Fetches by slug and includes the same rich relations and active job count as the list endpoint.

- **Search (`GET /search`)**:
  - Requires a query `q` of at least 2 characters.
  - Skips Prisma ORM in favor of raw SQL (`$queryRaw`) using PostgreSQL's `plainto_tsquery` and `ts_rank` against the `search_vector` index.
  - Limits results to the top 10 matches for fast autocomplete/search experiences.

- **Recruiter Activity (`patchRecruiterActivity`)**:
  - Used internally by GraphOne or externally by D7 scrapers when a recruiter logs in or shows activity.
  - Updates the `recruiterLastActiveAt` field. This timestamp acts as a primary signal for "HOT" badges on the platform.
