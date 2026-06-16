export const INVESTOR_DEFAULTS = {
  LIMIT: 20,
  MAX_LIMIT: 100,
  MIN_QUALITY: 0,
} as const

export const VALID_INVESTOR_TYPES = [
  'VENTURE_CAPITAL',
  'ANGEL',
  'CORPORATE_VC',
  'HEDGE_FUND',
  'FAMILY_OFFICE',
  'ACCELERATOR',
  'GOVERNMENT',
  'OTHER',
] as const

export const VALID_FUNDING_PARTICIPANT_ROLES = [
  'LEAD',
  'PARTICIPANT',
  'ANGEL',
  'STRATEGIC',
] as const

export const VALID_SORT_FIELDS = [
  'name',
  'portfolioCount',
  'dataQualityScore',
] as const

export const RESERVED_INVESTOR_SLUGS = new Set([
  'portfolio',
  'funding-rounds',
  'search',
  'admin',
  'api',
])
