# GraphOne Company Profile — Backend Implementation Plan

**Scope decision:** All raw data for every section arrives via the existing crawler/ingestion pipeline (`CrawlerEnvelopeSchema`). No admin CMS, no manual curation UI. Our job is: (1) extend the schema to hold it, (2) extend ingestion to accept it, (3) build the read API that assembles and formats it into the `CompanyProfile` shape the frontend already expects.

Target endpoint: `GET /api/v1/companies/:slug`

---

## 0. How to read this doc

Each section below maps one contract field group (S1–S18) to:
- **Prisma model(s)** needed
- **Ingestion `recordType`** that feeds it (new or reused)
- **Read-side logic**: straight passthrough vs. computed/aggregated

Sections marked **[COMPUTED]** are never written directly by the crawler — they're derived at read-time from other tables. Everything else is a direct crawler-fed table.

---

## 1. Schema Changes (`schema.prisma`)

### 1.1 Extend `Startup`
```prisma
model Startup {
  // ...existing fields
  verified        Boolean                 @default(false)
  socialX         String?
  socialLinkedin  String?
  socialYoutube   String?
  socialGithub    String?
  lifecycleStatus StartupLifecycleStatus  @default(PRIVATE)
}

enum StartupLifecycleStatus {
  PRIVATE   // -> "Privately Held"
  PUBLIC    // -> "Public"
  ACQUIRED  // -> "Acquired"
  DEFUNCT   // -> "Defunct"
}
```
Note: `lifecycleStatus` is distinct from the existing ingestion `status` field (`STUB`/`ACTIVE`) — do not conflate them. One is pipeline state, the other is a business fact shown to users.

### 1.2 New models

```prisma
model TimelineMilestone {
  id        String   @id @default(cuid())
  startupId String
  startup   Startup  @relation(fields: [startupId], references: [id])
  year      Int
  label     String
  createdAt DateTime @default(now())

  @@index([startupId])
}

model OwnershipEntry {
  id         String  @id @default(cuid())
  startupId  String
  startup    Startup @relation(fields: [startupId], references: [id])
  label      String  // "Microsoft" | "Employees" | "Founders" | "Investors"
  percentage Int
  color      String?

  @@index([startupId])
}

model StartupLeadership {
  id           String   @id @default(cuid())
  startupId    String
  startup      Startup  @relation(fields: [startupId], references: [id])
  name         String
  role         String
  photoUrl     String?
  linkedinUrl  String?
  twitterUrl   String?
  isFounder    Boolean  @default(false)
  sortOrder    Int      @default(0)

  @@index([startupId])
}
// NOTE: migrate existing StartupFounder rows into this model (isFounder = true),
// or keep StartupFounder as-is and add StartupLeadership only for non-founder execs.
// Decide based on how much existing StartupFounder data you'd have to backfill.

model Acquisition {
  id                 String   @id @default(cuid())
  acquirerStartupId  String
  acquirer           Startup  @relation(fields: [acquirerStartupId], references: [id])
  companyName        String
  logoUrl            String?
  year               Int
  category           String
  strategicRationale String

  @@index([acquirerStartupId])
}

model Investment {
  id           String   @id @default(cuid())
  investorId   String   // the Startup doing the investing
  investor     Startup  @relation(fields: [investorId], references: [id])
  companyName  String
  logoUrl      String?
  stage        String
  sector       String
  year         Int

  @@index([investorId])
}

model Competitor {
  id            String            @id @default(cuid())
  startupId     String
  startup       Startup           @relation(fields: [startupId], references: [id])
  name          String
  logoUrl       String?
  type          CompetitorType    // DIRECT | ADJACENT
  role          CompetitorRole?

  @@index([startupId])
}
enum CompetitorType { DIRECT ADJACENT }
enum CompetitorRole { MARKET_LEADER CHALLENGER EMERGING_PLAYER NICHE_PLAYER }

model NewsItem {
  id            String       @id @default(cuid())
  startupId     String
  startup       Startup      @relation(fields: [startupId], references: [id])
  source        String
  sourceLogoUrl String?
  headline      String
  category      NewsCategory
  url           String
  publishedAt   DateTime      // used to compute timeAgo at read time

  @@index([startupId, publishedAt])
}
enum NewsCategory { PRODUCT FUNDING PARTNERSHIP STRATEGY RESEARCH }

model ResearchPaper {
  id          String   @id @default(cuid())
  startupId   String
  startup     Startup  @relation(fields: [startupId], references: [id])
  title       String
  description String
  publishedAt DateTime
  type        PaperType
  url         String
  iconColor   String?

  @@index([startupId])
}
enum PaperType { TECHNICAL_REPORT RESEARCH_PAPER SYSTEM_CARD }

model Patent {
  id          String       @id @default(cuid())
  startupId   String
  startup     Startup      @relation(fields: [startupId], references: [id])
  familyId    String?      // groups related filings
  filedYear   Int
  grantedYear Int?
  status      PatentStatus

  @@index([startupId])
}
enum PatentStatus { GRANTED PENDING EXPIRED OTHER }

model AlumniCompany {
  id            String   @id @default(cuid())
  formerStartupId String // company the alum left
  formerStartup Startup  @relation(fields: [formerStartupId], references: [id])
  companyName   String   // company alum founded/joined next
  logoUrl       String?
  categoryPill  String
  alumniName    String
  formerRole    String
  year          Int

  @@index([formerStartupId])
}

model Collection {
  id          String              @id @default(cuid())
  name        String
  description String
  iconEmoji   String?
  startups    CollectionStartup[]
}
model CollectionStartup {
  collectionId String
  collection   Collection @relation(fields: [collectionId], references: [id])
  startupId    String
  startup      Startup    @relation(fields: [startupId], references: [id])

  @@id([collectionId, startupId])
}

model StartupMetricsSnapshot {
  id        String   @id @default(cuid())
  startupId String
  startup   Startup  @relation(fields: [startupId], references: [id])
  capturedAt DateTime @default(now())
  metric    String   // e.g. "employeeCount", "fundingTotal"
  value     Float

  @@index([startupId, metric, capturedAt])
}
```

### 1.3 Audit existing models (confirm fields, extend if short)
- `FundingRound` → needs `leadInvestor String?`, `postMoneyValuationUsd Decimal?`, confirm `amount`/`round`/`year` exist.
- `Investor` (via `InvestorPortfolio`) → needs `type` enum (`VC_FIRM`/`ANGEL`/`ACCELERATOR`/`CORPORATE`/`FAMILY_OFFICE`), `logoUrl`, `totalPortfolioCount Int?`.
- `InvestorPortfolio` → needs `investmentAmountUsd Decimal?`, `investmentLabel` enum (`LEAD`/`STRATEGIC`/`PARTICIPATED`), and a link to which `FundingRound` it belongs to.
- `Product` → needs `description`, `category`. **Do not store `gradientFrom`/`gradientTo` from the crawler** — compute at read time from a `category → color pair` lookup table in code. Crawlers producing hex gradients is fragile and inconsistent; a lookup table is one place to tune design.
- `Job` → needs `department`, `type` enum (`FULL_TIME`/`PART_TIME`/`CONTRACT`/`INTERNSHIP`). `postedAgo` is computed from `createdAt`, not stored.

---

## 2. Ingestion Pipeline Changes

### 2.1 Extend `CrawlerEnvelopeSchema` (`ingestion.schema.ts`)

Add new `recordType` variants to the discriminated union, one per new entity. Naming convention: match the model name in SCREAMING_SNAKE_CASE.

```
STARTUP                 (existing)
TIMELINE_MILESTONE       (new)
FUNDING_ROUND             (new, or extend existing if it already exists)
OWNERSHIP_ENTRY          (new)
INVESTOR                (new/extend)
LEADERSHIP               (new)
PRODUCT                  (extend existing if PRODUCT recordType already exists)
ACQUISITION              (new)
INVESTMENT                (new)
COMPETITOR               (new)
NEWS                     (new)
RESEARCH_PAPER           (new)
PATENT                   (new)
ALUMNI                   (new)
JOB                       (extend existing)
```

Each new content schema should:
- Require whatever fields are non-nullable on the corresponding Prisma model.
- Require a way to resolve the parent startup — either `startupSlug` or `startupName` (mirror however `STARTUP` records currently resolve identity).
- For entities that reference *another* company by name only (e.g. `Acquisition.companyName`, `Competitor.name`, `Investment.companyName`) — **do not** force-resolve these to a `Startup` row. Store as free text with an optional `logoUrl`. Forcing a resolve/stub-create here would explode your stub table with noise (e.g. every competitor mentioned anywhere). Keep it simple: text fields, not relations, for anything outside your own startup graph.

### 2.2 Extend `submitCrawlerRecordHandler` (`ingestion.controller.ts`)

Reuse the existing pattern per entity:
1. Resolve parent `Startup` by slug/name (reuse `resolveOrCreateSource` / lookup logic already in place — do not resolve-or-create the parent here, just look it up; if the startup doesn't exist as at least a stub, the record should fail validation, since these are sub-entities of a startup).
2. Dedupe key per entity type (so re-crawls upsert instead of duplicating):
   - `NewsItem` → dedupe by `url`
   - `ResearchPaper` → dedupe by `url`
   - `Patent` → dedupe by `familyId` (or `startupId` + `filedYear` + title if no family id)
   - `TimelineMilestone` → dedupe by `startupId` + `year` + `label`
   - `Acquisition` → dedupe by `startupId` + `companyName` + `year`
   - Others → dedupe by `startupId` + natural key (name, etc.)
3. Upsert (create if new, update if dedupe key matches).

Route each new `recordType` to its own small handler function, following the same file-organization the existing `STARTUP` handler uses. Don't cram all 15 entity types into one giant switch statement — one handler file per entity is easier for a coding agent to generate correctly and for you to review.

---

## 3. Read API — `company-profile` module

New module, does not touch the existing `startups` module:

```
src/modules/company-profile/
  company-profile.routes.ts
  company-profile.controller.ts
  company-profile.service.ts
  company-profile.formatters.ts
  ecosystem-graph.ts
  similar-companies.ts
```

### 3.1 Route
```
GET /api/v1/companies/:slug
```
- 404 if startup doesn't exist (reuse existing slug-resolution / reserved-keyword logic from `startup.controller.ts`).

### 3.2 Service — fan-out + assemble
```ts
async function getCompanyProfile(slug: string): Promise<CompanyProfile> {
  const startup = await resolveStartupBySlug(slug); // 404 if not found

  const [
    timeline, fundingRounds, ownership, investorRows, leadership,
    products, acquisitions, investments, competitors, news,
    jobs, researchPapers, patents, alumni, collections
  ] = await Promise.all([ /* one query per entity, all filtered by startup.id */ ]);

  const fundingStats   = computeFundingStats(fundingRounds, startup);          // [COMPUTED]
  const investors      = groupInvestorsByRound(investorRows, fundingRounds);   // [COMPUTED]
  const patentStats    = computePatentStats(patents);                         // [COMPUTED]
  const patentTrend    = computePatentTrend(patents);                        // [COMPUTED]
  const patentStatus   = computePatentStatusSlices(patents);                  // [COMPUTED]
  const ecosystemNodes = buildEcosystemGraph({ products, investorRows, acquisitions, investments, competitors, alumni, researchPapers }); // [COMPUTED]
  const similarCompanies = await getSimilarCompanies(startup);                // [COMPUTED]

  return formatCompanyProfile({ startup, timeline, fundingRounds, fundingStats, ownership,
    investors, leadership, products, acquisitions, investments, competitors,
    ecosystemNodes, news, jobs, researchPapers, patentStats, patentTrend,
    patentStatus, alumni, collections, similarCompanies });
}
```

### 3.3 [COMPUTED] logic detail

- **`fundingStats`**: `totalFunding` from `startup.totalFundingUsd`; `latestRound`/`latestAmount` from the most recent row in `fundingRounds` (sorted by year); `totalInvestors` from distinct investor count across all rounds.
- **`investors` (grouped by round)**: group `InvestorPortfolio` rows by their linked `FundingRound.round` name.
- **`ecosystemNodes`**: iterate products/investors/acquisitions/investments/competitors/alumni/research, emit one `EcosystemNode` per item with `group` set accordingly. This has zero new storage — pure aggregation once the source tables have data. Build this last.
- **`patentStats`/`patentTrend`/`patentStatus`**: `GROUP BY` over the `Patent` table (`grantedYear`, `status`, `filedYear`) — straightforward SQL aggregation, no new storage.
- **`similarCompanies`**: score by shared `category`/`companyStage`/`employeeRange` against other startups; `sparkline` reads the last 6–8 `StartupMetricsSnapshot` rows for a chosen metric (e.g. `employeeCount` or a funding proxy). **Start writing `StartupMetricsSnapshot` rows now** (e.g. a nightly job snapshotting `employeeCount`/`totalFundingUsd` per startup) — sparklines can't be backfilled, only accumulated going forward.

### 3.4 Formatters — hard contract rules (`company-profile.formatters.ts`)

Write these as pure, unit-tested functions. This is where response bugs will actually happen if skipped:
- `formatUsd(value): string` → always `"$10M"` / `"$1.3B"` style, never raw numbers.
- `assertPercentagesSum100(entries[])` → throw in non-prod if `ownership` or `patentStatus` don't sum to 100; log + clamp in prod rather than 500ing.
- `sortAsc(timeline, fundingRounds)` / `sortDesc(acquisitions, news)`.
- `omitNullish(obj)` → deep-strip any `null`/`undefined` optional field before serializing. **The contract explicitly forbids `null` — omit the key instead.** This is the single easiest rule for a coding agent to get wrong; make it one shared utility applied at the very end of `formatCompanyProfile`, not scattered per-field.
- `timeAgo(date): string` for news; `postedAgo(date): string` for jobs.

---

## 4. Implementation Order (give this to the coding agent as sequential milestones)

1. **Schema migration** — all new models + `Startup` field additions + audited fixes to `Product`/`Job`/`Investor`/`FundingRound`. Run `prisma migrate dev`, verify it applies cleanly.
2. **Ingestion: extend Zod schemas** for every new `recordType` in `ingestion.schema.ts`.
3. **Ingestion: handlers** — one small handler per new entity in `ingestion.controller.ts`, following the existing resolve/dedupe/upsert pattern. Write a handler + a quick manual test (sample payload) per entity before moving to the next.
4. **`company-profile` module skeleton** — routes/controller/service returning stubbed/empty data for computed sections, real passthrough for direct-table sections. Get `GET /api/v1/companies/:slug` returning a 200 with the right *shape* first.
5. **Formatters** — implement `company-profile.formatters.ts` fully, with unit tests for the money formatting, percentage-sum assertions, and null-omission.
6. **Computed sections** — `fundingStats`, grouped `investors`, patent aggregates, `ecosystemNodes`, in that order (ecosystem graph depends on the others existing).
7. **`similarCompanies` + snapshot job** — stand up `StartupMetricsSnapshot` writer job first (so data starts accumulating immediately), then build the scoring/sparkline logic against whatever snapshots exist (fine if sparse initially).
8. **Contract test** — snapshot-test the real endpoint response shape against the frontend's `companyProfile.ts` dummy data types (field-for-field, not value-for-value) to catch drift before the frontend swaps over.

---
