# Data Team – Company Profile Ingestion Guide

> **Last updated:** 2026-07-03  
> **Audience:** Data engineers, scrapers, and content pipelines  
> **Backend module:** `src/modules/ingestion/` + `src/modules/company-profile/`

---

## 1. Overview

The Company Profile feature aggregates **18 data sections** into a single rich profile page per startup. Data arrives via the **Ingestion API** (`POST /api/v1/ingestion/crawl`) as a JSON envelope.

You can send data in two ways:

| Mode | `recordType` | Description |
|------|-------------|-------------|
| **Full payload** | `STARTUP_FULL` | One envelope containing the startup + all sub-entities (timeline, funding, products, etc.) |
| **Individual sub-entity** | e.g. `TIMELINE_MILESTONE`, `PATENT`, `ALUMNI` | One envelope per sub-entity, linked to a startup via `startupSlug` or `startupName` |

> [!TIP]
> Use `STARTUP_FULL` when scraping a company for the first time (initial seed). Use individual `recordType` envelopes for incremental updates (e.g. a new funding round).

---

## 2. Envelope Structure

Every payload sent to `POST /api/v1/ingestion/crawl` must follow this wrapper:

```json
{
  "schemaVersion": "1.0",
  "source": {
    "name": "Your Scraper Name",
    "url": "https://your-source.com",
    "isOfficial": false,
    "credibilityScore": 0.85
  },
  "collectedAt": "2026-07-02T12:00:00Z",
  "recordType": "STARTUP_FULL",
  "content": { ... }
}
```

### Source Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | ✅ | Identifier for your scraper/pipeline |
| `url` | string (URL) | ✅ | Root URL of the data source |
| `isOfficial` | boolean | ❌ | Whether this is an official/first-party source |
| `credibilityScore` | number (0–1) | ❌ | Confidence in this source's reliability |

### Envelope Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `schemaVersion` | string | ❌ | Defaults to `"1.0"` |
| `collectedAt` | ISO 8601 datetime | ✅ | When the data was scraped |
| `recordType` | string (enum) | ✅ | See [Section 3](#3-supported-recordtypes) |
| `content` | object | ✅ | Shape depends on `recordType` |

---

## 3. Supported `recordType` Values

| recordType | Description | Content Schema |
|------------|-------------|----------------|
| `STARTUP_FULL` | Complete startup + all sub-entities | `StartupFullContentSchema` |
| `STARTUP` | Startup core fields only | `StartupContentSchema` |
| `TIMELINE_MILESTONE` | Single timeline event | `TimelineMilestoneContentSchema` |
| `OWNERSHIP_ENTRY` | Ownership breakdown (full array) | `OwnershipEntryContentSchema` |
| `LEADERSHIP` | Single leadership entry | `LeadershipContentSchema` |
| `PRODUCT` | Single product | `ProductContentSchema` |
| `FUNDING_ROUND` | Single funding round | `FundingRoundContentSchema` |
| `INVESTOR` | Single investor with portfolio | `InvestorContentSchema` |
| `ACQUISITION` | Single acquisition | `AcquisitionContentSchema` |
| `INVESTMENT` | Single investment made by a startup | `InvestmentContentSchema` |
| `COMPETITOR` | Single competitor | `CompetitorContentSchema` |
| `NEWS` | Single news item (company-scoped) | `NewsItemContentSchema` |
| `RESEARCH_PAPER` | Single research paper | `ResearchPaperContentSchema` |
| `PATENT` | Single patent | `PatentContentSchema` |
| `ALUMNI` | Single alumni company | `AlumniContentSchema` |

---

## 4. All Enums

These are the **exact string values** accepted by the backend. Any value not in these lists will cause a `400 Validation Error`.

### Startup Lifecycle Status
```
PRIVATE | PUBLIC | ACQUIRED | DEFUNCT
```

### Funding Round Type
```
PRE_SEED | SEED | SERIES_A | SERIES_B | SERIES_C | SERIES_D |
SERIES_E | SERIES_F | GROWTH | DEBT | GRANT | ACQUISITION | IPO | OTHER
```

### Funding Participant Role
```
LEAD | PARTICIPANT | ANGEL | STRATEGIC
```

### Investor Type
```
VENTURE_CAPITAL | ANGEL | CORPORATE_VC | HEDGE_FUND |
FAMILY_OFFICE | ACCELERATOR | GOVERNMENT | OTHER
```

### Investment Label
```
LEAD | STRATEGIC | PARTICIPATED
```

### Competitor Type
```
DIRECT | ADJACENT
```

### Competitor Role
```
MARKET_LEADER | CHALLENGER | EMERGING_PLAYER | NICHE_PLAYER
```

### Pricing Model (Products)
```
FREE | FREEMIUM | PAID | ENTERPRISE
```

### Job Type
```
FULL_TIME | PART_TIME | CONTRACT | INTERNSHIP
```

### News Category
```
PRODUCT | FUNDING | PARTNERSHIP | STRATEGY | RESEARCH
```

### Paper Type (Research)
```
TECHNICAL_REPORT | RESEARCH_PAPER | SYSTEM_CARD
```

### Patent Status
```
GRANTED | PENDING | EXPIRED | OTHER
```

---

## 5. `STARTUP_FULL` Content Schema – Field Reference

This is the content shape when `recordType` is `STARTUP_FULL`. All sub-entity arrays are optional — omit sections you don't have data for.

### 5.1 Core Startup Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | string | ✅ | Company name |
| `slug` | string | ❌ | URL-safe identifier (auto-generated from name if omitted) |
| `legalName` | string | ❌ | Official registered name |
| `websiteUrl` | URL | ❌ | Must be a valid URL |
| `logoUrl` | URL | ❌ | Must be a valid URL |
| `shortDescription` | string | ❌ | One-liner, max ~120 chars |
| `longDescription` | string | ❌ | Extended description |
| `foundedYear` | integer | ❌ | e.g. `2015` |
| `companyStage` | string | ❌ | Free text: `"GROWTH"`, `"SEED"`, etc. |
| `employeeRange` | string | ❌ | e.g. `"1000-5000"`, `"50-100"` |
| `totalFundingUsd` | number | ❌ | Raw number in USD (e.g. `11300000000`) |
| `latestValuationUsd` | number | ❌ | Raw number in USD |
| `hqLocation` | object | ❌ | See below |
| `categories` | string[] | ❌ | Category names (matched or created) |
| `primaryCategory` | string | ❌ | Primary category name |
| `verified` | boolean | ❌ | Shows verified badge on frontend |
| `socialX` | URL | ❌ | X/Twitter profile URL |
| `socialLinkedin` | URL | ❌ | LinkedIn company URL |
| `socialYoutube` | URL | ❌ | YouTube channel URL |
| `socialGithub` | URL | ❌ | GitHub org URL |
| `lifecycleStatus` | enum | ❌ | `PRIVATE`, `PUBLIC`, `ACQUIRED`, `DEFUNCT` |

#### `hqLocation` Object

| Field | Type | Required |
|-------|------|----------|
| `city` | string | ❌ |
| `country` | string | ❌ |
| `countryCode` | string | ❌ |

### 5.2 Timeline (`timeline[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `year` | integer | ✅ | 1900–2100 |
| `label` | string | ✅ | Max 200 chars. Keep under 4 words ideally |

### 5.3 Funding Rounds (`fundingRounds[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `roundType` | enum | ✅ | See Funding Round Type enum above |
| `amountUsd` | number or string | ❌ | Raw USD amount (e.g. `10000000000`) |
| `announcedAt` | ISO 8601 datetime | ❌ | |
| `leadInvestor` | string | ❌ | Free text name |
| `postMoneyValuationUsd` | number | ❌ | Non-negative |
| `investors` | array | ❌ | See below |

#### `fundingRounds[].investors[]`

| Field | Type | Required |
|-------|------|----------|
| `name` | string | ✅ |
| `role` | enum | ❌ | `LEAD` or `PARTICIPANT` (defaults to `PARTICIPANT`) |

### 5.4 Ownership (`ownership[]`)

This represents the ownership breakdown chart. Contains an `entries` array.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `entries` | array | ✅ | Min 1 entry |
| `entries[].label` | string | ✅ | e.g. "Microsoft", "Founders & Employees" |
| `entries[].percentage` | integer | ✅ | 0–100 |
| `entries[].color` | string | ❌ | Hex color for chart slice |

> [!IMPORTANT]
> **Percentages must sum to 100.** In development, a validation error is thrown if they don't. In production, the backend clamps the highest entry to force the sum to 100 and logs a warning.

### 5.5 Leadership (`leadership[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | string | ✅ | |
| `role` | string | ✅ | e.g. "CEO", "Co-Founder", "CTO" |
| `photoUrl` | URL | ❌ | |
| `linkedinUrl` | URL | ❌ | |
| `twitterUrl` | URL | ❌ | |
| `isFounder` | boolean | ❌ | Defaults to `false` |
| `sortOrder` | integer | ❌ | Higher = displayed first. Defaults to `0` |

### 5.6 Products (`products[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | string | ✅ | Max 255 chars |
| `slug` | string | ❌ | Lowercase + hyphens only. Auto-generated if omitted |
| `description` | string | ❌ | Max 160 chars |
| `about` | string | ❌ | Extended product description |
| `website` | URL | ❌ | |
| `logoUrl` | URL | ❌ | |
| `category` | string | ❌ | Max 100 chars |
| `pricingModel` | enum | ❌ | `FREE`, `FREEMIUM`, `PAID`, `ENTERPRISE` |
| `launchDate` | ISO 8601 datetime | ❌ | Must not be in the future |
| `screenshotUrls` | URL[] | ❌ | Defaults to `[]` |
| `features` | string[] | ❌ | Defaults to `[]` |
| `sourceUrl` | URL | ❌ | |
| `confidenceScore` | number (0–1) | ❌ | |

### 5.7 Acquisitions (`acquisitions[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `companyName` | string | ✅ | Free text — NOT resolved to a Startup row |
| `logoUrl` | URL | ❌ | |
| `year` | integer | ✅ | 1900–2100 |
| `category` | string | ✅ | e.g. "Gaming / AI", "Database Technology" |
| `strategicRationale` | string | ✅ | Max 500 chars |

### 5.8 Investments (`investments[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `companyName` | string | ✅ | Free text |
| `logoUrl` | URL | ❌ | |
| `stage` | string | ✅ | e.g. "SEED", "SERIES_C" |
| `sector` | string | ✅ | e.g. "Video Editing", "Legal Tech" |
| `year` | integer | ✅ | 1900–2100 |

### 5.9 Competitors (`competitors[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | string | ✅ | Free text |
| `logoUrl` | URL | ❌ | |
| `type` | enum | ✅ | `DIRECT` or `ADJACENT` |
| `role` | enum | ❌ | `MARKET_LEADER`, `CHALLENGER`, `EMERGING_PLAYER`, `NICHE_PLAYER` |

### 5.10 News (`news[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `source` | string | ✅ | e.g. "The Verge", "TechCrunch" |
| `sourceLogoUrl` | URL | ❌ | |
| `headline` | string | ✅ | Max 300 chars |
| `category` | enum | ✅ | `PRODUCT`, `FUNDING`, `PARTNERSHIP`, `STRATEGY`, `RESEARCH` |
| `url` | URL | ✅ | Must be unique across all news items |
| `publishedAt` | ISO 8601 datetime | ✅ | |

### 5.11 Research Papers (`researchPapers[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `title` | string | ✅ | |
| `description` | string | ✅ | |
| `publishedAt` | ISO 8601 datetime | ✅ | |
| `type` | enum | ✅ | `TECHNICAL_REPORT`, `RESEARCH_PAPER`, `SYSTEM_CARD` |
| `url` | URL | ✅ | Must be unique |
| `iconColor` | string | ❌ | Hex color for the icon background |

### 5.12 Patents (`patents[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `familyId` | string | ❌ | Patent family identifier, e.g. "US-2023-12345" |
| `filedYear` | integer | ✅ | 1900–2100 |
| `grantedYear` | integer | ❌ | 1900–2100 |
| `status` | enum | ✅ | `GRANTED`, `PENDING`, `EXPIRED`, `OTHER` |

### 5.13 Alumni Companies (`alumni[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `companyName` | string | ✅ | |
| `logoUrl` | URL | ❌ | |
| `categoryPill` | string | ✅ | Short tag, max 50 chars (e.g. "Foundation Models") |
| `alumniName` | string | ✅ | Person's name |
| `formerRole` | string | ✅ | e.g. "VP of Research" |
| `year` | integer | ✅ | Year they left / founded the new company |

### 5.14 Investors (`investors[]`)

Full investor records. These are used to populate the Investor Profile in the database, not just a reference.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | string | ✅ | |
| `slug` | string | ❌ | Lowercase kebab-case |
| `investorType` | enum | ✅ | See Investor Type enum |
| `websiteUrl` | URL | ❌ | |
| `logoUrl` | URL | ❌ | |
| `description` | string | ❌ | Max 5000 chars |
| `hqLocation` | object | ❌ | Same shape as startup hqLocation |
| `focusStages` | string[] | ❌ | |
| `focusCategories` | string[] | ❌ | |
| `dataQualityScore` | number (0–1) | ❌ | |
| `status` | string | ❌ | |
| `publishedAt` | ISO 8601 datetime | ❌ | |
| `portfolioCompanies` | array | ❌ | |
| `fundingParticipations` | array | ❌ | |

### 5.15 Jobs (`jobs[]`)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `title` | string | ✅ | |
| `source_url` | URL | ✅ | Link to original job posting |
| `role_family` | string | ❌ | e.g. "Research", "Engineering" |
| `seniority` | string | ❌ | e.g. "Senior", "Staff" |
| `department` | string | ❌ | |
| `job_type` | enum | ❌ | `FULL_TIME`, `PART_TIME`, `CONTRACT`, `INTERNSHIP` |
| `is_remote` | boolean | ❌ | |
| `salary_min_usd` | number | ❌ | |
| `salary_max_usd` | number | ❌ | |
| `date` | ISO 8601 datetime | ❌ | When the job was posted |
| `description` | string | ❌ | |

---

## 6. Complete Sample Payload

This is from `fixtures/startup-full-example.json`. Use this as a reference for all new scrapers.

```json
{
  "schemaVersion": "1.0",
  "source": {
    "name": "GraphOne Internal Scraper",
    "url": "https://graphone.io",
    "isOfficial": true,
    "credibilityScore": 0.99
  },
  "collectedAt": "2026-07-02T12:00:00Z",
  "recordType": "STARTUP_FULL",
  "content": {
    "name": "OpenAI",
    "slug": "openai",
    "legalName": "OpenAI OpCo, LLC",
    "websiteUrl": "https://openai.com",
    "logoUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
    "shortDescription": "Creating safe AGI that benefits all of humanity.",
    "longDescription": "OpenAI is an AI research and deployment company dedicated to ensuring that artificial general intelligence benefits all of humanity.",
    "foundedYear": 2015,
    "companyStage": "GROWTH",
    "employeeRange": "1000-5000",
    "totalFundingUsd": 11300000000,
    "latestValuationUsd": 86000000000,
    "hqLocation": {
      "city": "San Francisco",
      "country": "United States",
      "countryCode": "US"
    },
    "categories": ["Artificial Intelligence", "Machine Learning", "Software"],
    "primaryCategory": "Artificial Intelligence",
    "verified": true,
    "socialX": "https://x.com/OpenAI",
    "socialLinkedin": "https://linkedin.com/company/openai",
    "socialYoutube": "https://youtube.com/openai",
    "socialGithub": "https://github.com/openai",
    "lifecycleStatus": "PRIVATE",

    "timeline": [
      { "year": 2015, "label": "OpenAI Founded" },
      { "year": 2022, "label": "ChatGPT Released" }
    ],

    "fundingRounds": [
      {
        "roundType": "SEED",
        "amountUsd": 1000000000,
        "announcedAt": "2015-12-11T00:00:00Z",
        "leadInvestor": "Sam Altman, Elon Musk",
        "investors": [
          { "name": "Elon Musk", "role": "LEAD" }
        ]
      },
      {
        "roundType": "GROWTH",
        "amountUsd": 10000000000,
        "announcedAt": "2023-01-23T00:00:00Z",
        "leadInvestor": "Microsoft",
        "postMoneyValuationUsd": 29000000000,
        "investors": [
          { "name": "Microsoft", "role": "LEAD" }
        ]
      }
    ],

    "ownership": [
      {
        "entries": [
          { "label": "Microsoft", "percentage": 49, "color": "#00a4ef" },
          { "label": "Founders & Employees", "percentage": 49, "color": "#10b981" },
          { "label": "OpenAI Non-profit", "percentage": 2, "color": "#9ca3af" }
        ]
      }
    ],

    "leadership": [
      {
        "name": "Sam Altman",
        "role": "CEO",
        "photoUrl": "https://example.com/sam.jpg",
        "twitterUrl": "https://x.com/sama",
        "isFounder": true,
        "sortOrder": 1
      },
      {
        "name": "Greg Brockman",
        "role": "President",
        "photoUrl": "https://example.com/greg.jpg",
        "twitterUrl": "https://x.com/gdb",
        "isFounder": true,
        "sortOrder": 2
      }
    ],

    "products": [
      {
        "name": "ChatGPT",
        "slug": "chatgpt",
        "description": "Conversational AI model that answers questions and writes code.",
        "about": "ChatGPT is an artificial intelligence chatbot developed by OpenAI.",
        "website": "https://chat.openai.com",
        "logoUrl": "https://example.com/chatgpt.png",
        "category": "Conversational AI",
        "pricingModel": "FREEMIUM",
        "launchDate": "2022-11-30T00:00:00Z",
        "screenshotUrls": ["https://example.com/chatgpt-screenshot.jpg"],
        "features": ["Code generation", "Creative writing", "Language translation"],
        "sourceUrl": "https://openai.com/chatgpt",
        "confidenceScore": 0.99
      }
    ],

    "acquisitions": [
      {
        "companyName": "Global Illumination",
        "logoUrl": "https://example.com/global-illumination.png",
        "year": 2023,
        "category": "Gaming / AI",
        "strategicRationale": "To build AI-powered games and creative tools."
      }
    ],

    "investments": [
      {
        "companyName": "Descript",
        "logoUrl": "https://example.com/descript.png",
        "stage": "SERIES_C",
        "sector": "Video Editing",
        "year": 2022
      }
    ],

    "competitors": [
      {
        "name": "Anthropic",
        "logoUrl": "https://example.com/anthropic.png",
        "type": "DIRECT",
        "role": "CHALLENGER"
      },
      {
        "name": "Google DeepMind",
        "logoUrl": "https://example.com/deepmind.png",
        "type": "DIRECT",
        "role": "MARKET_LEADER"
      }
    ],

    "news": [
      {
        "source": "The Verge",
        "sourceLogoUrl": "https://example.com/verge.png",
        "headline": "OpenAI launches GPT-4o, its newest and fastest model",
        "category": "PRODUCT",
        "url": "https://theverge.com/gpt4o",
        "publishedAt": "2024-05-13T00:00:00Z"
      }
    ],

    "researchPapers": [
      {
        "title": "GPT-4 Technical Report",
        "description": "We report the development of GPT-4, a large-scale, multimodal model.",
        "publishedAt": "2023-03-15T00:00:00Z",
        "type": "TECHNICAL_REPORT",
        "url": "https://arxiv.org/abs/2303.08774",
        "iconColor": "#10b981"
      }
    ],

    "patents": [
      { "familyId": "US-2023-12345", "filedYear": 2023, "status": "PENDING" },
      { "familyId": "US-2022-67890", "filedYear": 2022, "grantedYear": 2024, "status": "GRANTED" }
    ],

    "alumni": [
      {
        "companyName": "Anthropic",
        "logoUrl": "https://example.com/anthropic.png",
        "categoryPill": "Foundation Models",
        "alumniName": "Dario Amodei",
        "formerRole": "VP of Research",
        "year": 2021
      }
    ],

    "investors": [
      {
        "name": "Microsoft",
        "slug": "microsoft",
        "investorType": "CORPORATE_VC",
        "websiteUrl": "https://microsoft.com",
        "logoUrl": "https://example.com/microsoft.png",
        "description": "Multinational technology corporation.",
        "hqLocation": {
          "city": "Redmond",
          "country": "United States",
          "countryCode": "US"
        },
        "focusStages": ["LATE_STAGE", "GROWTH"],
        "focusCategories": ["Enterprise", "AI"],
        "dataQualityScore": 0.9,
        "status": "ACTIVE",
        "publishedAt": "2026-01-01T00:00:00Z",
        "portfolioCompanies": [],
        "fundingParticipations": []
      }
    ],

    "jobs": [
      {
        "title": "Research Scientist",
        "source_url": "https://openai.com/careers/research-scientist",
        "role_family": "Research",
        "seniority": "Senior",
        "department": "Algorithms",
        "job_type": "FULL_TIME",
        "is_remote": false,
        "salary_min_usd": 200000,
        "salary_max_usd": 350000,
        "date": "2026-07-01T00:00:00Z",
        "description": "We are seeking a Research Scientist to join our Algorithms team."
      }
    ]
  }
}
```

---

## 7. Validation Rules & Gotchas

> [!WARNING]
> All URL fields are strictly validated. A string like `"openai.com"` will be rejected — you must include the protocol: `"https://openai.com"`.

### Common validation failures

| Issue | Error you'll see | Fix |
|-------|-----------------|-----|
| Missing protocol on URL | `Invalid url` | Prefix with `https://` |
| Unknown enum value | `Invalid enum value` | Check Section 4 for exact allowed values |
| Ownership % ≠ 100 | Throws in dev, clamps in prod | Ensure entries sum to exactly 100 |
| Future `launchDate` on product | `launchDate must not be in the future` | Use a past or present date |
| Missing required field | `Required` | Check the field reference table |
| Duplicate `news[].url` | Unique constraint violation | Each news URL must be globally unique |

### How Startup Identity Resolution Works

For individual `recordType` envelopes (not `STARTUP_FULL`), you must include **at least one** of:
- `startupSlug` — preferred, most reliable
- `startupName` — used as fallback, matched case-insensitively

The backend resolves the startup by slug first, then falls back to name matching.

---

## 8. Incremental Updates

For ongoing data updates (new funding round, new news item, etc.), send individual envelopes:

```json
{
  "schemaVersion": "1.0",
  "source": { "name": "News Scraper", "url": "https://scraper.io", "credibilityScore": 0.8 },
  "collectedAt": "2026-07-03T10:00:00Z",
  "recordType": "NEWS",
  "content": {
    "startupSlug": "openai",
    "source": "Bloomberg",
    "headline": "OpenAI Raises New Round at $150B Valuation",
    "category": "FUNDING",
    "url": "https://bloomberg.com/openai-round",
    "publishedAt": "2026-07-03T08:00:00Z"
  }
}
```

---

## 9. Database Tables Reference

For context on what the data maps to in the database:

| Data Section | Prisma Model | DB Table |
|-------------|-------------|----------|
| Core startup | `Startup` | `Startup` |
| Timeline | `TimelineMilestone` | `timeline_milestones` |
| Ownership | `OwnershipEntry` | `ownership_entries` |
| Leadership | `StartupLeadership` | `startup_leadership` |
| Products | `Product` | `products` |
| Funding Rounds | `FundingRound` | `funding_rounds` |
| Investors | `Investor` + `InvestorPortfolio` | `investors` + `investor_portfolio` |
| Acquisitions | `Acquisition` | `acquisitions` |
| Investments | `Investment` | `investments` |
| Competitors | `Competitor` | `competitors` |
| News | `NewsItem` | `news_items` |
| Research Papers | `ResearchPaper` | `research_papers` |
| Patents | `Patent` | `patents` |
| Alumni | `AlumniCompany` | `alumni_companies` |
| Collections | `Collection` + `CollectionStartup` | `collections` + `collection_startups` |
| Metrics | `StartupMetricsSnapshot` | `startup_metrics_snapshots` |

---

## 10. Tips for Data Quality

1. **Always include `logoUrl`** — the frontend relies heavily on logos. Use Google Favicon API (`https://www.google.com/s2/favicons?domain=example.com&sz=128`) as a fallback.
2. **Keep `shortDescription` under 120 characters** — it's used as the tagline in the hero section.
3. **Monetary values should be raw numbers** — don't format them. Send `11300000000`, not `"$11.3B"`. The backend handles formatting.
4. **Dates must be ISO 8601** — e.g. `"2024-05-13T00:00:00Z"`. No `"May 13, 2024"`.
5. **Slugs must be lowercase kebab-case** — e.g. `"openai"`, `"dall-e-3"`. Regex: `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`.
6. **`confidenceScore` range is 0 to 1** — not 0 to 100.
