## **GraphOne — Company Profile Page: Backend & Data Team Handoff** 

The company profile page ( /startups/[slug] ) is now fully built on the frontend. All sections are rendering correctly using a typed dummy data file ( companyProfile.ts ). This document tells you exactly what API shape the frontend expects so we can drop in real data without touching any component code. 

## **Endpoint** 

GET /api/v1/companies/:slug 

Returns a single CompanyProfile object. The slug is the URL-safe company identifier (e.g. openai , anthropic , mistral-ai ). 

If the company doesn't exist, return 404 . 

## **Full Response Shape** 

Every field below is consumed by a live UI section. Nothing is unused. 

CompanyProfile { overview:         CompanyOverview         // S1 — Hero header timeline:         TimelineMilestone[]     // S2 — Horizontal scroll timeline fundingRounds:    FundingRound[]          // S3 — Line chart + round cards fundingStats:     FundingStats            // S3 — Total funding stat block ownership:        OwnershipEntry[]        // S3 — Donut chart investors:        InvestorsByRound[]      // S5 — Investor cards grouped by round leadership:       LeadershipPerson[]      // S6 — Founders & Leadership carousel products:         Product[]              // S7 — Product grid acquisitions:     Acquisition[]          // S8 — Acquisitions list investments:      Investment[]           // S9 — Investment portfolio grid competitors:      Competitor[]           // S10 — Direct + Adjacent competitor rows ecosystemNodes:   EcosystemNode[]        // S11 — AI Ecosystem force graph news:             NewsItem[]             // S12 — Latest news feed jobs:             JobListing[]           // S13 — Open jobs list researchPapers:   ResearchPaper[]        // S14 — Research papers list patentStats:      PatentStats            // S15 — Patent stat counters 

patentTrend:      PatentTrendPoint[]     // S15 — Patent line chart over years patentStatus:     PatentStatusSlice[]    // S15 — Patent status donut alumniCompanies:  AlumniCompany[]        // S16 — Alumni companies grid collections:      Collection[]           // S17 — Curated collection cards similarCompanies: SimilarCompany[]       // S18 — Similar companies row } 

## **Section-by-Section Field Reference** 

## **S1 — Company Overview** 

CompanyOverview { slug:          string                          // "openai" name:          string                          // "OpenAI" logoUrl:       string                          // Google Favicon URL or direct CDN URL verified:      boolean                         // shows blue verified badge tagline:       string                          // one-line description, max ~120 chars website:       string                          // domain only, no https — e.g. "openai.com" founded:       number                          // year — e.g. 2015 hq:            string                          // "San Francisco, CA, USA" employees:     string                          // "1,000+ employees (est.)" category:      string                          // primary category label status:        "Privately Held" | "Public" | "Acquired" | "Defunct" socials: { x?:          string                          // full URL linkedin?:   string youtube?:    string github?:     string } categoryPills: string[]                        // 3–6 tags shown as pill buttons } 

## **S2 — Company Timeline** 

TimelineMilestone { year:  number   // e.g. 2022 label: string   // e.g. "ChatGPT Launched" — keep under 4 words ideally } 

Ordered chronologically. Multiple milestones per year are fine. 

## **S3 — Funding Timeline & Ownership** 

FundingRound { round:                string   // "Seed" | "Series A" | "Series B" | "Growth" etc. 

year:                 number amount:               string   // "$10M" — always include $ and M/B suffix leadInvestor:         string postMoneyValuation?:  string   // "$1B+" or "—" if unknown } 

FundingStats { totalFunding:    string   // "$50.41B" latestRound:     string   // "Growth II" latestAmount:    string   // "$40B" totalInvestors:  string   // "50+" } 

OwnershipEntry { label:       string   // "Microsoft" | "Employees" | "Founders" | "Investors" percentage:  number   // integer, all entries must sum to 100 color:       string   // hex — frontend overrides with coral shades, but keep a fallback } 

## **S5 — Investors** 

InvestorsByRound { round:        string      // matches a round name from fundingRounds totalAmount?: string      // "$10B" investors:    Investor[] } 

Investor { name:             string logoUrl:          string          // Google Favicon preferred type:             "VC Firm" | "Angel" | "Accelerator" | "Corporate" | "Family Office" investments?:     number          // total portfolio count across all companies investment?:      string          // amount invested in THIS company — "$13B+" investmentLabel?: string          // "Lead Investor" | "Strategic Investment" | "Participated" } 

## **S6 — Founders & Leadership** 

LeadershipPerson { name:        string role:        string          // "CEO" | "Co-Founder" | "Former CTO" etc. photoUrl:    string          // unavatar.io or direct headshot URL linkedinUrl?: string twitterUrl?:  string isFounder:   boolean         // founders appear first in sort order } 

## **S7 — Products** 

Product { name:         string company:      string          // parent company name logoUrl:      string description:  string          // one sentence, max ~100 chars category:     string          // "AI Assistant" | "Foundation Model" | "Video Generation" etc. gradientFrom: string          // hex for card background gradient start gradientTo:   string          // hex for card background gradient end } 

## **S8 — Acquisitions** 

Acquisition { year:               number companyName:        string logoUrl:            string category:           string   // "Database Technology" | "AI Hardware" etc. strategicRationale: string   // 1–2 sentence explanation, max ~120 chars } 

Sorted newest first. 

## **S9 — Investment Portfolio** 

Investment { companyName: string logoUrl:     string stage:       string   // "Seed" | "Series A" | "Series B" etc. sector:      string   // "Robotics" | "Legal Tech" | "Healthcare AI" etc. year:        number } 

## **S10 — Competitor Landscape** 

Competitor { name:    string logoUrl: string type:    "Direct" | "Adjacent" role?:   "Market Leader" | "Challenger" | "Emerging Player" | "Niche Player" } 

Frontend renders Direct and Adjacent in separate rows. Max 5 per row looks best; beyond that it scrolls. 

## **S11 — AI Ecosystem Graph** 

EcosystemNode { id:       string    // unique, kebab-case label:    string logoUrl?: string group:    "products" | "investors" | "acquisitions" | "investments" | "competitors" | "alumni" | "research" meta?:    string    // e.g. acquisition year "2024" } 

The graph renders all nodes branching from the central company node. Group determines colour and legend label. 

## **S12 — Latest News** 

NewsItem { source:        string sourceLogoUrl: string timeAgo:       string    // "2 hours ago" | "1 day ago" — relative string headline:      string    // keep under ~100 chars category:      "Product" | "Funding" | "Partnership" | "Strategy" | "Research" url:           string } 

## **S13 — Open Jobs** 

JobListing { logoUrl:    string title:      string department: string     // "Engineering" | "Research" | "Product" etc. location:   string     // "San Francisco, CA" type:       "Full-time" | "Part-time" | "Contract" | "Internship" postedAgo:  string     // "2h ago" | "1d ago" } 

## **S14 — Research Papers** 

ResearchPaper { title:       string description: string    // 1–2 sentences date:        string    // "May 13, 2024" type:        "Technical Report" | "Research Paper" | "System Card" url:         string iconColor:   string    // hex — used for paper icon background } 

## **S15 — Patent Intelligence** 

PatentStats { totalPatents: number granted:      number pending:      number families:     number } 

PatentTrendPoint { year:         number granted:      number applications: number } 

PatentStatusSlice { label:      string    // "Granted" | "Pending" | "Expired" | "Other" percentage: number    // all slices must sum to 100 color:      string    // hex } 

## **S16 — Alumni Companies** 

AlumniCompany { name:        string logoUrl:     string categoryPill: string    // short tag — "AI Safety" | "AI Search" etc. alumniName:  string     // person's name formerRole:  string     // "Former VP Research" year:        number     // year they left / founded the company } 

## **S17 — Curated Collections** 

Collection { name:         string    // "Generative AI Leaders" description:  string    // one sentence companyCount: number iconEmoji:    string    // emoji used as fallback; frontend renders SVG icons based on name keywords } 

Frontend auto-picks an SVG icon based on name keywords (safety → shield, model → stack, top → star, yc/startup → rocket, alumni/edu → graduation cap, market/growth → trend). The emoji is a fallback only. 

## **S18 — Similar Companies** 

SimilarCompany { name:            string logoUrl:         string category:        string matchPercentage: number      // 0–100 similarity score sparkline:       number[]    // 6–8 data points for mini trend chart (relative values) } 

## **Notes** 

- All monetary amounts must include the $ prefix and M / B suffix (e.g. "$10M" , "$1.3B" ) 

- percentage fields in ownership and patent status must sum to 100 across their respective arrays 

- timeline should be sorted chronologically ascending 

- fundingRounds should be sorted chronologically ascending (oldest → newest) 

- acquisitions should be sorted newest first 

- news should be sorted newest first 

- All optional fields ( ? ) can be omitted entirely — the UI handles missing values gracefully 

- No field should be null — use undefined / omit the key if data isn't available 

