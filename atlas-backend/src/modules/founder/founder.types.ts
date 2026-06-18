export type LocationSummary = {
  slug: string
  city: string | null
  country: string
}

export type EducationEntry = {
  degree?: string
  school?: string
  year?: number | string
}

export type CareerHistoryEntry = {
  company?: string
  role?: string
  startYear?: number | string
  endYear?: number | string
}

export type FounderStartupLink = {
  id: string
  slug: string
  name: string
  logoUrl: string | null
  companyStage: string | null
  totalFundingUsd: number | null
  roleTitle: string | null
  startDate: string | null
  endDate: string | null
  isCurrent: boolean
  verified: boolean
}

export type FounderVerification = {
  dataQualityScore: number
  lastVerifiedAt: string | null
  isVerified: boolean
}

export type FounderListItem = {
  id: string
  slug: string
  fullName: string
  currentRole: string | null
  bio: string | null
  location: LocationSummary | null
  dataQualityScore: number
  lastVerifiedAt: string | null
  status: string | null
  publishedAt: string | null
  entityType: 'FOUNDER'
}

export type FounderDetail = FounderListItem & {
  linkedinUrl: string | null
  twitterUrl: string | null
  personalWebsite: string | null
  education: EducationEntry[]
  careerHistory: CareerHistoryEntry[]
  verification: FounderVerification
  startups: FounderStartupLink[]
  createdAt: string
  updatedAt: string
}

export type FounderListResponse = {
  success: true
  count: number
  total: number
  cursor: string | null
  data: FounderListItem[]
}

export type FounderStartupsResponse = {
  success: true
  founder: { slug: string; fullName: string }
  count: number
  total: number
  cursor: string | null
  data: FounderStartupLink[]
}
