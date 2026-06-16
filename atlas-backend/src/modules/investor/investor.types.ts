import type { InvestorType, FundingParticipantRole, FundingRoundType } from '@prisma/client'

export type LocationSummary = {
  slug: string
  city: string | null
  country: string
}

export type InvestorListItem = {
  id: string
  slug: string
  name: string
  investorType: InvestorType
  websiteUrl: string | null
  description: string | null
  hqLocation: LocationSummary | null
  focusStages: string[]
  focusCategories: string[]
  portfolioCount: number
  dataQualityScore: number
  lastVerifiedAt: string | null
  status: string | null
  publishedAt: string | null
  entityType: 'INVESTOR'
}

export type InvestorDetail = InvestorListItem & {
  createdAt: string
  updatedAt: string
}

export type InvestorListResponse = {
  success: true
  count: number
  total: number
  cursor: string | null
  data: InvestorListItem[]
}

export type InvestorDetailResponse = {
  success: true
  data: InvestorDetail
}

export type PortfolioStartupSummary = {
  id: string
  slug: string
  name: string
}

export type PortfolioItem = {
  startup: PortfolioStartupSummary
  firstInvestedAt: string | null
  isActive: boolean
}

export type PortfolioResponse = {
  success: true
  investor: { slug: string; name: string }
  count: number
  total: number
  cursor: string | null
  data: PortfolioItem[]
}

export type FundingRoundSummary = {
  id: string
  roundType: FundingRoundType
  amountUsd: string | null
  announcedAt: string | null
  startup: PortfolioStartupSummary
}

export type FundingHistoryItem = {
  id: string
  role: FundingParticipantRole
  round: FundingRoundSummary
}

export type FundingHistoryResponse = {
  success: true
  investor: { slug: string; name: string }
  count: number
  total: number
  cursor: string | null
  data: FundingHistoryItem[]
}

export type DeleteInvestorResponse = {
  success: true
  deleted: true
}
