# Investor Module — Implementation Notes

This document describes the investor backend work: ingestion, write APIs, auth, data integrity, and search indexing.

---

## 1. Investor ingestion (`recordType: "INVESTOR"`)

Data team can submit investor records via the crawler ingestion endpoint.

**Endpoint:** `POST /api/v1/ingestion/submit`  
**Auth:** `Authorization: Bearer <INGESTION_TOKEN>`

### Envelope example

```json
{
  "schemaVersion": "1.0",
  "recordType": "INVESTOR",
  "source": {
    "name": "Crunchbase Export",
    "url": "https://crunchbase.com/organization/sequoia-capital",
    "credibilityScore": 0.85
  },
  "content": {
    "name": "Sequoia Capital",
    "slug": "sequoia-capital",
    "investorType": "VENTURE_CAPITAL",
    "websiteUrl": "https://sequoiacap.com",
    "description": "Global venture capital firm.",
    "hqLocation": {
      "city": "Menlo Park",
      "country": "US"
    },
    "focusStages": ["seed", "series-a", "series-b"],
    "focusCategories": ["generative-ai", "ai-agents"],
    "dataQualityScore": 0.96,
    "status": "ACTIVE",
    "portfolioCompanies": [
      {
        "startupSlug": "anthropic",
        "firstInvestedAt": "2023-05-23T00:00:00.000Z",
        "isActive": true
      }
    ],
    "fundingParticipations": [
      {
        "startupSlug": "anthropic",
        "roundType": "SERIES_E",
        "amountUsd": 4000000000,
        "announcedAt": "2024-03-04T00:00:00.000Z",
        "role": "LEAD"
      }
    ]
  },
  "collectedAt": "2026-06-25T10:00:00.000Z"
}
```

### Success response

```json
{
  "success": true,
  "record_type": "INVESTOR",
  "action": "created",
  "investor_id": "clx...",
  "investor_slug": "sequoia-capital",
  "portfolio_linked": 1,
  "funding_linked": 1,
  "source_id": "...",
  "claims_count": 0
}
```

### Behavior

- Upserts investor by `slug` (auto-generated from `name` if omitted)
- Resolves or creates `hqLocation` from nested `hqLocation` object
- Links `portfolioCompanies` (creates STUB startups when missing)
- Links `fundingParticipations` (creates funding rounds when needed)
- Refreshes `portfolioCount` after portfolio links
- Syncs search index document

### Files changed

- `src/modules/ingestion/ingestion.schema.ts` — `InvestorContentSchema`, `InvestorEnvelopeSchema`
- `src/modules/ingestion/ingestion.controller.ts` — `INVESTOR` routing
- `src/modules/investor/investor.service.ts` — `upsertInvestorFromIngestion`

---

## 2. Portfolio & funding write APIs

Admin-authenticated endpoints for incremental updates outside bulk ingestion.

### Add portfolio company

`POST /api/v1/investors/:slug/portfolio`  
**Auth:** `Authorization: Bearer <ADMIN_TOKEN>`

```json
{
  "startupSlug": "anthropic",
  "startupName": "Anthropic",
  "firstInvestedAt": "2023-05-23T00:00:00.000Z",
  "isActive": true
}
```

Provide one of: `startupId`, `startupSlug`, or `startupName`.

### Add funding participation

`POST /api/v1/investors/:slug/funding-rounds`  
**Auth:** `Authorization: Bearer <ADMIN_TOKEN>`

**Option A — link existing round:**

```json
{
  "fundingRoundId": "clx...",
  "role": "LEAD"
}
```

**Option B — create/find round by startup + type:**

```json
{
  "startupSlug": "anthropic",
  "roundType": "SERIES_E",
  "amountUsd": 4000000000,
  "announcedAt": "2024-03-04T00:00:00.000Z",
  "role": "LEAD"
}
```

---

## 3. Auth on write endpoints

All mutating investor routes require `ADMIN_TOKEN`:

| Method | Path | Auth |
|--------|------|------|
| `POST` | `/api/v1/investors` | Admin |
| `PATCH` | `/api/v1/investors/:slug` | Admin |
| `DELETE` | `/api/v1/investors/:slug` | Admin |
| `POST` | `/api/v1/investors/:slug/portfolio` | Admin |
| `POST` | `/api/v1/investors/:slug/funding-rounds` | Admin |

Read endpoints (`GET`) remain public with cache headers.

---

## 4. Data integrity & search

### `portfolioCount` auto-update

`refreshPortfolioCount()` runs after every portfolio upsert. Count reflects active portfolio entries (`isActive: true`).

### Search index sync

`src/modules/investor/investor.search.ts`:

- `indexInvestorSearchDocument()` — called on create, update, and ingestion upsert
- `deleteInvestorSearchDocument()` — called on delete

Search documents use `entity_type: "investor"` and `entity_id: <slug>`.

---

## 5. Enums reference

**`investorType`:** `VENTURE_CAPITAL`, `ANGEL`, `CORPORATE_VC`, `HEDGE_FUND`, `FAMILY_OFFICE`, `ACCELERATOR`, `GOVERNMENT`, `OTHER`

**Funding participant `role`:** `LEAD`, `PARTICIPANT`, `ANGEL`, `STRATEGIC`

**`roundType`:** `PRE_SEED`, `SEED`, `SERIES_A` … `SERIES_F`, `GROWTH`, `DEBT`, `GRANT`, `ACQUISITION`, `IPO`, `OTHER`

---

## 6. Tests

- `tests/investor.test.ts` — routes, auth, portfolio/funding POST
- `src/modules/ingestion/__tests__/ingestion.test.ts` — INVESTOR envelope validation and routing

Run:

```bash
npm test -- --run tests/investor.test.ts src/modules/ingestion/__tests__/ingestion.test.ts
```

---

## 7. Handoff notes

### Frontend team

- Use `GET /api/v1/investors` for list, `GET /api/v1/investors/:slug` for profile
- Portfolio: `GET /api/v1/investors/:slug/portfolio`
- Funding history: `GET /api/v1/investors/:slug/funding-rounds`
- Slug in URLs must match API (`sequoia-capital`, not mixed with mock slugs)

### Data team

- **Bulk ingest:** `POST /api/v1/ingestion/submit` with `recordType: "INVESTOR"` (see envelope above)
- **Direct admin API:** `POST /api/v1/investors` with `ADMIN_TOKEN` for single records
- **Incremental:** portfolio/funding POST endpoints under investor slug
