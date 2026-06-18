export const FOUNDER_DEFAULTS = {
  LIMIT: 20,
  MAX_LIMIT: 100,
  MIN_QUALITY: 0,
  MAX_QUALITY: 100,
  VERIFIED_QUALITY_THRESHOLD: 70,
} as const

export const VALID_SORT_FIELDS = ['fullName', 'dataQualityScore'] as const

export const RESERVED_FOUNDER_SLUGS = new Set([
  'startups',
  'search',
  'admin',
  'api',
])
