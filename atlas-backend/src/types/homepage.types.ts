export type HomepageStartup = {
  id: string
  slug: string
  name: string
  logoUrl?: string | null
  shortDescription?: string | null
  tagline?: string | null
  companyStage?: string | null
  totalFundingUsd?: string | null
  employeeRange?: string | null
  openJobsCount?: number
  trendRank: number
  lastRankedAt: string | null
  hqLocation?: {
    city?: string | null
    country?: string | null
    region?: string | null
  } | null
  primaryCategory?: {
    id: string
    name: string
    slug: string
  } | null
}

export type HomepageFundingRoundParticipant = {
  investorId: string
  investorName: string
  role: string
}

export type HomepageFundingRound = {
  id: string
  roundType: string
  amountUsd: string | null
  announcedAt: string | null
  createdAt: string
  startup: {
    id: string
    name: string
    slug: string
    logoUrl?: string | null
  }
  participants: HomepageFundingRoundParticipant[]
}

export type HomepageFounder = {
  id: string
  name: string
  role: string
  photoUrl?: string | null
  location: string
  verified: boolean
  initBg?: string | null
  company?: string | null
  companySlug?: string | null
}

export type HomepageProduct = {
  id: string
  slug: string
  name: string
  logoUrl?: string | null
  description?: string | null
  category?: string | null
  displayCategory?: string | null
  pricingModel?: string | null
  heatRank: number | null
  hottestRank: number
  isHottest: boolean
  trendingRank: number | null
  savesCount: number
  likesCount: number
  commentsCount: number
  lastRankedAt: string | null
  startup: {
    id: string
    name: string
    slug: string
    logoUrl?: string | null
  }
}

export type HomepageInvestorStats = {
  activeInvestors: number
  capitalDeployed: string
  aiCompaniesBacked: number
  aiCompaniesGrowthPct: number | null
  countriesRepresented: number
  globalUnicornsBacked: number
}

export type HomepageInvestor = {
  id: string
  slug: string
  name: string
  logoUrl?: string | null
  investorType: string
  aum: string | null
  aiInvestments: number
  totalDeployed: string | null
  topInvestorRank: number | null
  growthPct: number | null
  portfolio: { name: string; logoUrl: string | null }[]
  websiteUrl?: string | null
  portfolioCount: number
  lastRankedAt: string | null
  hqLocation?: {
    city?: string | null
    country?: string | null
    region?: string | null
  } | null
}

export type HomepageNews = {
  id: string
  slug: string
  title: string
  summary?: string | null
  imageUrl?: string | null
  sourceName: string
  sourceUrl: string
  sourceLogo: string
  sourceBg: string
  sourceInitial: string
  publishedAt: string | null
  upvoteCount: number
  tags: string[]
  tag: string
  isFeatured: boolean
  isEditorsPick: boolean
}

export type HomepageJob = {
  id: string
  slug: string
  title: string
  roleFamily?: string | null
  seniority?: string | null
  department?: string | null
  jobType?: string | null
  isRemote: boolean
  postedAt: string
  salaryMinUsd?: number | null
  salaryMaxUsd?: number | null
  isTrending: boolean
  isNew: boolean
  tags: string[]
  startup: {
    id: string
    name: string
    slug: string
    logoUrl?: string | null
  }
  location?: {
    city?: string | null
    country?: string | null
  } | null
}

export type HomepagePaper = {
  id: string
  title: string
  description: string
  publishedAt: string
  type: string
  url: string
  iconColor?: string | null
  startup: {
    id: string
    name: string
    slug: string
    logoUrl?: string | null
  }
}
// ─── Module A ─────────────────────────────────────────────────────────────────

export type HomepageStats = {
  startup_count:       number
  founder_count:       number
  investor_count:      number
  total_funding_usd:   number
  countries_covered:   number
  startup_growth_pct:  number
  founder_growth_pct:  number
  investor_growth_pct: number
  news_count:          number  // ← ADD
  news_growth_pct:     number  // ← ADD
}

export type HomepageMostSearched = {
  id:              string
  name:            string
  slug:            string
  logoUrl:         string | null
  category:        string | null
  totalFunding:    string | null
  employeeRange:   string | null
  openJobsCount:   number
}
