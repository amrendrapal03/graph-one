# Frontend Team – Company Profile API Guide

> **Last updated:** 2026-07-03  
> **Audience:** Frontend engineers  
> **Endpoint:** `GET /api/v1/companies/:slug`

---

## 1. Quick Start

```
GET /api/v1/companies/openai
```

Returns a fully formatted, frontend-ready `CompanyProfile` object with **18 sections**. This is the only endpoint you need for the entire company profile page.

---

## 2. How It Differs from the Old Startup API

The old `GET /api/v1/startups/:slug` endpoint still exists and is **not deprecated** — it serves the listing/card views. The new company profile endpoint is purpose-built for the full profile page.

### Key Differences

| Aspect | Old: `GET /api/v1/startups/:slug` | New: `GET /api/v1/companies/:slug` |
|--------|----------------------------------|-------------------------------------|
| **Route** | `/api/v1/startups/:slug` | `/api/v1/companies/:slug` |
| **Purpose** | Startup card / listing data | Full company profile page |
| **Response wrapper** | `{ success: true, data: { ... } }` | Direct object `{ overview, timeline, ... }` |
| **Data scope** | Core startup + location + categories + job count | 18 sections (funding, investors, products, patents, etc.) |
| **Nulls** | Contains `null` values | **No nulls** — all null/undefined fields are stripped |
| **Monetary formatting** | Raw numbers as strings (`"11300000000"`) | Pre-formatted (`"$11.3B"`) |
| **Time formatting** | Raw ISO dates | Relative strings (`"2 hours ago"`) where applicable |
| **Sorting** | `createdAt desc` | Section-specific (timeline asc, news desc, etc.) |
| **Relations included** | `hqLocation`, `primaryCategory`, `categories`, `_count.jobs` | All 15+ relations (investors, products, patents, alumni, etc.) |
| **Requires `status: ACTIVE`** | No (returns any matching slug) | Yes (only returns active companies) |

### Response Shape Comparison

**Old API response:**
```json
{
  "success": true,
  "data": {
    "id": "clx...",
    "slug": "openai",
    "name": "OpenAI",
    "totalFundingUsd": "11300000000",
    "latestValuationUsd": "86000000000",
    "entityType": "STARTUP",
    "open_job_count": 42,
    "hqLocation": { "id": "...", "city": "San Francisco", "country": "United States", "region": null },
    "primaryCategory": { "id": "...", "name": "AI", "slug": "ai" },
    "categories": [{ "id": "...", "name": "AI", "slug": "ai" }],
    "socialX": null,
    "socialLinkedin": null,
    ...
  }
}
```

**New Company Profile API response:**
```json
{
  "overview": {
    "slug": "openai",
    "name": "OpenAI",
    "logoUrl": "https://...",
    "verified": true,
    "tagline": "Creating safe AGI that benefits all of humanity.",
    "website": "openai.com",
    "founded": 2015,
    "hq": "San Francisco, United States",
    "employees": "1000-5000",
    "category": "Artificial Intelligence",
    "status": "Privately Held",
    "socials": {
      "x": "https://x.com/OpenAI",
      "linkedin": "https://linkedin.com/company/openai"
    },
    "categoryPills": ["Artificial Intelligence", "Machine Learning"]
  },
  "timeline": [...],
  "fundingRounds": [...],
  "fundingStats": { ... },
  "ownership": [...],
  "investors": [...],
  "leadership": [...],
  "products": [...],
  "acquisitions": [...],
  "investments": [...],
  "competitors": [...],
  "ecosystemNodes": [...],
  "news": [...],
  "jobs": [...],
  "researchPapers": [...],
  "patentStats": { ... },
  "patentTrend": [...],
  "patentStatus": [...],
  "alumniCompanies": [...],
  "collections": [...],
  "similarCompanies": [...]
}
```

> [!IMPORTANT]
> The new API returns the profile object **directly** — no `success` or `data` wrapper. This is intentional to reduce nesting in your components.

---

## 3. Error Responses

| Status | Body | Meaning |
|--------|------|---------|
| `200` | `CompanyProfile` object | Success |
| `400` | `{ "error": "Company slug is required" }` | Missing slug parameter |
| `404` | `{ "error": "Company not found" }` | No active company with that slug |

---

## 4. Full Response Schema

All fields marked with `?` are optional and may be missing from the response (never `null`).

### 4.1 `overview`

```typescript
{
  slug: string               // "openai"
  name: string               // "OpenAI"
  logoUrl?: string           // CDN URL
  verified: boolean          // shows blue badge
  tagline?: string           // shortDescription, max ~120 chars
  website?: string           // domain only — "openai.com" (no protocol)
  founded?: number           // year
  hq?: string                // "San Francisco, United States"
  employees?: string         // "1000-5000"
  category?: string          // primary category name
  status?: string            // "Privately Held" | original status value
  socials?: {
    x?: string               // full URL
    linkedin?: string
    youtube?: string
    github?: string
  }
  categoryPills: string[]    // all category names
}
```

### 4.2 `timeline`

```typescript
Array<{
  year: number               // 2015
  label: string              // "ChatGPT Released"
}>
```

Sorted **chronologically ascending** (oldest → newest).

### 4.3 `fundingRounds`

```typescript
Array<{
  round: string              // "SEED", "SERIES_A", "GROWTH", etc.
  year?: number              // extracted from announcedAt
  amount?: string            // "$10M", "$1.3B"
  leadInvestor?: string
  postMoneyValuation?: string // "$29B"
}>
```

Sorted **chronologically ascending**.

### 4.4 `fundingStats`

```typescript
{
  totalFunding: string       // "$11.3B"
  latestRound: string        // "GROWTH" or "Unknown"
  latestAmount: string       // "$10B" or "$0M"
  totalInvestors: string     // "5+" or "0"
}
```

### 4.5 `ownership`

```typescript
Array<{
  label: string              // "Microsoft"
  percentage: number         // integer, all entries sum to 100
  color?: string             // hex color for chart
}>
```

> [!NOTE]
> Percentages are guaranteed to sum to 100. The backend validates and clamps if necessary.

### 4.6 `investors`

Grouped by funding round:

```typescript
Array<{
  round: string              // "SEED", "GROWTH", etc.
  investors: Array<{
    name: string
    logoUrl?: string
    type: string             // "Venture Capital", "Angel", "Corporate Vc", etc.
    investments?: number     // total portfolio count
    investment?: string      // amount in THIS company — "$13B+"
    investmentLabel?: string // "Lead", "Strategic", "Participated"
  }>
}>
```

### 4.7 `leadership`

```typescript
Array<{
  name: string
  role: string               // "CEO", "President", "CTO"
  photoUrl?: string
  linkedinUrl?: string
  twitterUrl?: string
  isFounder: boolean
}>
```

### 4.8 `products`

```typescript
Array<{
  name: string
  company: string            // parent company name
  logoUrl?: string
  description?: string
  category?: string
  gradientFrom: string       // hex — defaults to "#000000"
  gradientTo: string         // hex — defaults to "#ffffff"
}>
```

### 4.9 `acquisitions`

```typescript
Array<{
  year: number
  companyName: string
  logoUrl?: string
  category: string
  strategicRationale?: string
}>
```

Sorted **newest first**.

### 4.10 `investments`

```typescript
Array<{
  companyName: string
  logoUrl?: string
  stage: string              // "SEED", "SERIES_C", etc.
  sector: string             // "Video Editing", "Legal Tech"
  year: number
}>
```

### 4.11 `competitors`

```typescript
Array<{
  name: string
  logoUrl?: string
  type: string               // "Direct" or "Adjacent"
  role?: string              // "Market Leader", "Challenger", etc.
}>
```

> [!TIP]
> Render `Direct` and `Adjacent` competitors in separate rows. The `type` field is already human-readable.

### 4.12 `ecosystemNodes`

```typescript
Array<{
  id: string                 // unique identifier
  label: string
  logoUrl?: string
  group: string              // "products" | "investors" | "acquisitions" | etc.
  meta?: string              // e.g. year "2024"
}>
```

Used for the force-directed graph visualization. `group` determines node color and legend.

### 4.13 `news`

```typescript
Array<{
  source: string             // "The Verge"
  sourceLogoUrl?: string
  timeAgo?: string           // "2 hours ago", "3 days ago"
  headline: string
  category?: string          // "Product", "Funding", etc. (title-cased)
  url: string
}>
```

Sorted **newest first**. The `timeAgo` field is pre-computed — no client-side date math needed.

### 4.14 `jobs`

```typescript
Array<{
  logoUrl?: string           // company logo (same for all jobs)
  title: string
  department: string         // defaults to "Engineering" if not set
  location: string           // "Remote" or city name
  type: string               // "Full-time" or "Part-time"
  postedAgo?: string         // "2h ago", "1d ago"
}>
```

Sorted **newest first**. `postedAgo` is pre-computed.

### 4.15 `researchPapers`

```typescript
Array<{
  title: string
  description: string
  date?: string              // locale-formatted, e.g. "3/15/2023"
  type?: string              // "Technical Report", "Research Paper", "System Card"
  url: string
  iconColor?: string         // hex
}>
```

### 4.16 `patentStats`

```typescript
{
  totalPatents: number
  granted: number
  pending: number
  families: number
}
```

### 4.17 `patentTrend`

```typescript
Array<{
  year: number
  granted: number
  applications: number
}>
```

Sorted by year ascending. Used for the patent line chart.

### 4.18 `patentStatus`

```typescript
Array<{
  label: string              // "Granted", "Pending", "Expired"
  percentage: number         // sum to 100
  color: string              // hex
}>
```

### 4.19 `alumniCompanies`

```typescript
Array<{
  name: string
  logoUrl?: string
  categoryPill: string       // short tag
  alumniName: string         // person's name
  formerRole: string
  year: number
}>
```

### 4.20 `collections`

```typescript
Array<{
  name: string
  description: string
  companyCount: number
  iconEmoji?: string
}>
```

### 4.21 `similarCompanies`

```typescript
Array<{
  name: string
  logoUrl?: string
  category: string
  matchPercentage: number    // 0–100
  sparkline: number[]        // 6–8 data points for mini trend chart
}>
```

---

## 5. Important Conventions

### No Nulls

The API **never returns `null`**. If a field has no value, it is omitted entirely from the JSON. This means you can safely use optional chaining (`overview.website ?? 'N/A'`) without checking for `null`.

### Pre-formatted Values

Several values come pre-formatted so you can render them directly:

| Field | Raw DB Value | API Value |
|-------|-------------|-----------|
| Funding amounts | `11300000000` | `"$11.3B"` |
| Dates in news/jobs | `2024-05-13T00:00:00Z` | `"2 hours ago"` |
| Website | `https://openai.com` | `"openai.com"` |
| HQ location | `{ city, country }` | `"San Francisco, United States"` |
| Competitor type | `DIRECT` | `"Direct"` |
| Competitor role | `MARKET_LEADER` | `"Market Leader"` |
| Investor type | `VENTURE_CAPITAL` | `"Venture Capital"` |
| Patent status label | `GRANTED` | `"Granted"` |
| News category | `PRODUCT` | `"Product"` |

### Sorting

All arrays come pre-sorted from the API:

| Section | Sort Order |
|---------|-----------|
| `timeline` | Year ascending (oldest → newest) |
| `fundingRounds` | Announced date ascending |
| `acquisitions` | Year descending (newest first) |
| `news` | Published date descending |
| `jobs` | Posted date descending |
| `patentTrend` | Year ascending |

---

## 6. TypeScript Types

You can use the contract test file as a reference for Zod schemas if you want to generate client-side types. The Zod schema lives at:

```
src/modules/company-profile/company-profile.contract.test.ts
```

Alternatively, use the types below directly:

```typescript
interface CompanyProfile {
  overview: CompanyOverview
  timeline: TimelineMilestone[]
  fundingRounds: FundingRound[]
  fundingStats: FundingStats
  ownership: OwnershipEntry[]
  investors: InvestorsByRound[]
  leadership: LeadershipPerson[]
  products: Product[]
  acquisitions: Acquisition[]
  investments: Investment[]
  competitors: Competitor[]
  ecosystemNodes: EcosystemNode[]
  news: NewsItem[]
  jobs: JobListing[]
  researchPapers: ResearchPaper[]
  patentStats: PatentStats
  patentTrend: PatentTrendPoint[]
  patentStatus: PatentStatusSlice[]
  alumniCompanies: AlumniCompany[]
  collections: Collection[]
  similarCompanies: SimilarCompany[]
}
```

---

## 7. Migration Notes (Old API → New API)

If you have components currently using `GET /api/v1/startups/:slug`:

1. **Change the fetch URL** from `/api/v1/startups/${slug}` to `/api/v1/companies/${slug}`
2. **Remove the `data` unwrapping** — the response is the profile object directly, not `response.data`
3. **Remove null checks** — the API strips all nulls; use optional checks (`?.`) instead
4. **Remove client-side formatting** — monetary values and relative dates are pre-formatted
5. **The old API is still available** for listing pages, search results, and card components that only need basic startup data

> [!CAUTION]
> The new endpoint only returns companies with `status: 'ACTIVE'`. If a company exists but isn't active, you'll get a `404`. The old endpoint returns any matching slug regardless of status.
