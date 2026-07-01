export type HomepageStartup = {
  id: string
  slug: string
  name: string
  logoUrl?: string | null
  shortDescription?: string | null
  tagline?: string | null
  companyStage?: string | null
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
  slug: string
  fullName: string
  bio?: string | null
  currentRole?: string | null
  spotlightRank: number
  lastRankedAt: string | null
  location?: {
    city?: string | null
    country?: string | null
    region?: string | null
  } | null
  topStartup?: {
    id: string
    name: string
    slug: string
  } | null
  startupCount: number
}
