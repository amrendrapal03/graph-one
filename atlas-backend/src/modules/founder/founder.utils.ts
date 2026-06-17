import type { Prisma } from '@prisma/client'
import { FOUNDER_DEFAULTS } from './founder.constants.js'
import type {
  CareerHistoryEntry,
  EducationEntry,
} from './founder.types.js'

export function slugifyFullName(fullName: string): string {
  return fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function asEducationEntries(
  value: Prisma.JsonValue | null,
): EducationEntry[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value.filter(
    (item): item is EducationEntry =>
      typeof item === 'object' && item !== null && !Array.isArray(item),
  )
}

export function asCareerHistoryEntries(
  value: Prisma.JsonValue | null,
): CareerHistoryEntry[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value.filter(
    (item): item is CareerHistoryEntry =>
      typeof item === 'object' && item !== null && !Array.isArray(item),
  )
}

export function computeDataQualityScore(input: {
  fullName: string
  bio: string | null
  linkedinUrl: string | null
  twitterUrl: string | null
  personalWebsite: string | null
  currentRole: string | null
  locationId: string | null
  educationJson: Prisma.JsonValue | null
  verifiedStartupCount: number
}): number {
  let score = 0

  if (input.fullName.trim().length >= 2) score += 10
  if (input.bio && input.bio.length >= 100) score += 20
  else if (input.bio && input.bio.length > 0) score += 10
  if (input.linkedinUrl) score += 10
  if (input.twitterUrl) score += 5
  if (input.personalWebsite) score += 5
  if (input.currentRole) score += 10
  if (input.locationId) score += 10

  const education = asEducationEntries(input.educationJson)
  if (education.length > 0) score += 15

  score += Math.min(input.verifiedStartupCount * 10, 25)

  return Math.min(score, FOUNDER_DEFAULTS.MAX_QUALITY)
}

export function isLinkVerified(sourceClaim: { reviewStatus: string } | null): boolean {
  if (!sourceClaim) {
    return true
  }

  return sourceClaim.reviewStatus === 'APPROVED'
}

export function isFounderVerified(input: {
  dataQualityScore: number
  lastVerifiedAt: Date | null
  publishedAt: Date | null
}): boolean {
  return (
    input.publishedAt !== null &&
    input.dataQualityScore >= FOUNDER_DEFAULTS.VERIFIED_QUALITY_THRESHOLD &&
    input.lastVerifiedAt !== null
  )
}
