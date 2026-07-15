import { Prisma, PrismaClient } from '@prisma/client'
import type { Founder, Location } from '@prisma/client'
import { ModuleError } from '../admin-review/errors.js'
import { FOUNDER_DEFAULTS } from './founder.constants.js'
import { enqueueFounderChange, indexFounderSearchDocument } from './founder.search.js'
import type {
  CreateFounderInput,
  FounderStartupsQuery,
  ListFoundersQuery,
  UpdateFounderInput,
} from './founder.schema.js'
import type {
  FounderDetail,
  FounderListItem,
  FounderListResponse,
  FounderStartupLink,
  FounderStartupsResponse,
} from './founder.types.js'
import {
  asCareerHistoryEntries,
  asEducationEntries,
  computeDataQualityScore,
  isFounderVerified,
  isLinkVerified,
} from './founder.utils.js'

type FounderWithLocation = Founder & {
  location: Location | null
}

type FounderWithGraph = FounderWithLocation & {
  startupLinks: Array<
    Prisma.StartupFounderGetPayload<{
      include: {
        startup: true
        sourceClaim: { select: { reviewStatus: true } }
      }
    }>
  >
}

const founderInclude = {
  location: true,
} satisfies Prisma.FounderInclude

const founderGraphInclude = {
  location: true,
  startupLinks: {
    include: {
      startup: true,
      sourceClaim: { select: { reviewStatus: true } },
    },
    orderBy: [{ isCurrent: 'desc' as const }, { startDate: 'desc' as const }],
  },
} satisfies Prisma.FounderInclude

function toLocationSummary(location: Location | null) {
  if (!location) {
    return null
  }

  return {
    slug: location.slug,
    city: location.city,
    country: location.country,
  }
}

function countVerifiedStartups(
  links: FounderWithGraph['startupLinks'],
): number {
  return links.filter((link) => isLinkVerified(link.sourceClaim)).length
}

function toStartupLink(
  link: FounderWithGraph['startupLinks'][number],
): FounderStartupLink {
  return {
    id: link.startup.id,
    slug: link.startup.slug,
    name: link.startup.name,
    logoUrl: link.startup.logoUrl,
    companyStage: link.startup.companyStage,
    totalFundingUsd: link.startup.totalFundingUsd,
    roleTitle: link.roleTitle,
    startDate: link.startDate?.toISOString().slice(0, 10) ?? null,
    endDate: link.endDate?.toISOString().slice(0, 10) ?? null,
    isCurrent: link.isCurrent,
    verified: isLinkVerified(link.sourceClaim),
  }
}

function toFounderListItem(founder: FounderWithLocation): FounderListItem {
  return {
    id: founder.id,
    slug: founder.slug,
    fullName: founder.fullName,
    currentRole: founder.currentRole,
    bio: founder.bio,
    location: toLocationSummary(founder.location),
    dataQualityScore: founder.dataQualityScore,
    lastVerifiedAt: founder.lastVerifiedAt?.toISOString() ?? null,
    status: founder.status,
    publishedAt: founder.publishedAt?.toISOString() ?? null,
    entityType: 'FOUNDER',
  }
}

function toFounderDetail(founder: FounderWithGraph): FounderDetail {
  const verifiedStartupCount = countVerifiedStartups(founder.startupLinks)

  return {
    ...toFounderListItem(founder),
    linkedinUrl: founder.linkedinUrl,
    twitterUrl: founder.twitterUrl,
    personalWebsite: founder.personalWebsite,
    education: asEducationEntries(founder.educationJson),
    careerHistory: asCareerHistoryEntries(founder.careerHistoryJson),
    verification: {
      dataQualityScore: founder.dataQualityScore,
      lastVerifiedAt: founder.lastVerifiedAt?.toISOString() ?? null,
      isVerified: isFounderVerified(founder),
    },
    startups: founder.startupLinks.map(toStartupLink),
    createdAt: founder.createdAt.toISOString(),
    updatedAt: founder.updatedAt.toISOString(),
  }
}

function buildListWhere(query: ListFoundersQuery): Prisma.FounderWhereInput {
  const AND: Prisma.FounderWhereInput[] = []

  if (query.q?.trim()) {
    const q = query.q.trim()
    AND.push({
      OR: [
        { fullName: { contains: q, mode: 'insensitive' } },
        { bio: { contains: q, mode: 'insensitive' } },
        { currentRole: { contains: q, mode: 'insensitive' } },
      ],
    })
  }

  if (query.location) {
    const loc = query.location.trim()
    AND.push({
      location: {
        OR: [
          { country: { equals: loc.toUpperCase(), mode: 'insensitive' } },
          { slug: { equals: loc.toLowerCase(), mode: 'insensitive' } },
        ],
      },
    })
  }

  if (query.minQuality !== undefined) {
    AND.push({
      dataQualityScore: { gte: query.minQuality },
    })
  }

  return AND.length > 0 ? { AND } : {}
}

function buildListOrderBy(
  sort: ListFoundersQuery['sort'],
): Prisma.FounderOrderByWithRelationInput {
  switch (sort) {
    case 'fullName':
      return { fullName: 'asc' }
    case 'dataQualityScore':
    default:
      return { dataQualityScore: 'desc' }
  }
}

function mapCreateData(input: CreateFounderInput): Prisma.FounderCreateInput {
  return {
    slug: input.slug,
    fullName: input.fullName,
    bio: input.bio ?? null,
    linkedinUrl: input.linkedinUrl ?? null,
    twitterUrl: input.twitterUrl ?? null,
    personalWebsite: input.personalWebsite ?? null,
    currentRole: input.currentRole ?? null,
    ...(input.locationId
      ? { location: { connect: { id: input.locationId } } }
      : {}),
    educationJson: input.education ?? [],
    careerHistoryJson: input.careerHistory ?? [],
    dataQualityScore: input.dataQualityScore ?? 0,
    status: input.status ?? null,
    publishedAt: input.publishedAt ?? null,
  }
}

function mapUpdateData(input: UpdateFounderInput): Prisma.FounderUpdateInput {
  const data: Prisma.FounderUpdateInput = {}

  if (input.fullName !== undefined) data.fullName = input.fullName
  if (input.bio !== undefined) data.bio = input.bio
  if (input.linkedinUrl !== undefined) data.linkedinUrl = input.linkedinUrl
  if (input.twitterUrl !== undefined) data.twitterUrl = input.twitterUrl
  if (input.personalWebsite !== undefined) {
    data.personalWebsite = input.personalWebsite
  }
  if (input.currentRole !== undefined) data.currentRole = input.currentRole
  if (input.locationId !== undefined) {
    data.location = input.locationId
      ? { connect: { id: input.locationId } }
      : { disconnect: true }
  }
  if (input.education !== undefined) {
    data.educationJson = input.education
  }
  if (input.careerHistory !== undefined) {
    data.careerHistoryJson = input.careerHistory
  }
  if (input.dataQualityScore !== undefined) {
    data.dataQualityScore = input.dataQualityScore
  }
  if (input.status !== undefined) data.status = input.status
  if (input.publishedAt !== undefined) data.publishedAt = input.publishedAt

  return data
}

async function refreshFounderQualityAndSearch(
  prisma: PrismaClient,
  founderId: string,
  options?: { enqueue?: boolean; eventType?: string },
): Promise<FounderWithGraph> {
  const founder = await prisma.founder.findUniqueOrThrow({
    where: { id: founderId },
    include: founderGraphInclude,
  })

  const verifiedStartupCount = countVerifiedStartups(founder.startupLinks)
  const dataQualityScore = computeDataQualityScore({
    fullName: founder.fullName,
    bio: founder.bio,
    linkedinUrl: founder.linkedinUrl,
    twitterUrl: founder.twitterUrl,
    personalWebsite: founder.personalWebsite,
    currentRole: founder.currentRole,
    locationId: founder.locationId,
    educationJson: founder.educationJson,
    verifiedStartupCount,
  })

  const updated = await prisma.founder.update({
    where: { id: founderId },
    data: { dataQualityScore },
    include: founderGraphInclude,
  })

  if (updated.publishedAt) {
    await indexFounderSearchDocument(prisma, updated)
  }

  if (options?.enqueue) {
    await enqueueFounderChange(
      prisma,
      updated.id,
      updated.slug,
      options.eventType ?? 'FOUNDER_PROFILE_UPDATED',
    )
  }

  return updated
}

export async function listFounders(
  prisma: PrismaClient,
  query: ListFoundersQuery,
): Promise<FounderListResponse> {
  const limit = query.limit ?? FOUNDER_DEFAULTS.LIMIT
  const where = buildListWhere(query)
  const orderBy = buildListOrderBy(query.sort)

  const paginationArgs: Prisma.FounderFindManyArgs = {
    where,
    include: founderInclude,
    orderBy,
    take: limit,
  }

  if (query.cursor) {
    paginationArgs.skip = 1
    paginationArgs.cursor = { id: query.cursor }
  }

  const [rows, total] = await Promise.all([
    prisma.founder.findMany(paginationArgs),
    prisma.founder.count({ where }),
  ])

  const lastRow = rows.at(-1)
  const nextCursor = rows.length === limit && lastRow ? lastRow.id : null

  return {
    success: true,
    count: rows.length,
    total,
    cursor: nextCursor,
    data: rows.map((row) => toFounderListItem(row as FounderWithLocation)),
  }
}

export async function getFounderBySlug(
  prisma: PrismaClient,
  slug: string,
): Promise<FounderDetail | null> {
  const founder = await prisma.founder.findUnique({
    where: { slug },
    include: founderGraphInclude,
  })

  if (!founder) {
    return null
  }

  return toFounderDetail(founder as FounderWithGraph)
}

export async function createFounder(
  prisma: PrismaClient,
  input: CreateFounderInput,
): Promise<FounderDetail> {
  try {
    const founder = await prisma.founder.create({
      data: mapCreateData(input),
      include: founderGraphInclude,
    })

    const refreshed = await refreshFounderQualityAndSearch(prisma, founder.id, {
      enqueue: Boolean(input.publishedAt),
      eventType: 'FOUNDER_PROFILE_PUBLISHED',
    })

    return toFounderDetail(refreshed)
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ModuleError(
        409,
        'FOUNDER_ALREADY_EXISTS',
        `Founder with slug "${input.slug}" already exists`,
      )
    }

    throw error
  }
}

export async function updateFounder(
  prisma: PrismaClient,
  slug: string,
  input: UpdateFounderInput,
): Promise<FounderDetail | null> {
  try {
    const existing = await prisma.founder.findUnique({ where: { slug } })
    if (!existing) {
      return null
    }

    await prisma.founder.update({
      where: { slug },
      data: mapUpdateData(input),
    })

    const refreshed = await refreshFounderQualityAndSearch(prisma, existing.id, {
      enqueue: true,
    })

    return toFounderDetail(refreshed)
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      return null
    }

    throw error
  }
}

export async function deleteFounder(
  prisma: PrismaClient,
  slug: string,
): Promise<boolean> {
  try {
    const founder = await prisma.founder.findUnique({ where: { slug } })
    if (!founder) {
      return false
    }

    await prisma.searchDocument.deleteMany({
      where: {
        entity_type: 'founder',
        entity_id: slug,
      },
    })

    await prisma.founder.delete({ where: { slug } })
    return true
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      return false
    }

    throw error
  }
}

export async function getFounderStartups(
  prisma: PrismaClient,
  slug: string,
  query: FounderStartupsQuery,
): Promise<FounderStartupsResponse | null> {
  const founder = await prisma.founder.findUnique({
    where: { slug },
    select: { id: true, slug: true, fullName: true },
  })

  if (!founder) {
    return null
  }

  const limit = query.limit ?? FOUNDER_DEFAULTS.LIMIT
  const where: Prisma.StartupFounderWhereInput = {
    founderId: founder.id,
    ...(query.isCurrent !== undefined ? { isCurrent: query.isCurrent } : {}),
  }

  const paginationArgs: Prisma.StartupFounderFindManyArgs = {
    where,
    include: {
      startup: true,
      sourceClaim: { select: { reviewStatus: true } },
    },
    orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }],
    take: limit,
  }

  if (query.cursor) {
    paginationArgs.skip = 1
    paginationArgs.cursor = {
      startupId_founderId: {
        startupId: query.cursor,
        founderId: founder.id,
      },
    }
  }

  const [rows, total] = await Promise.all([
    prisma.startupFounder.findMany(paginationArgs),
    prisma.startupFounder.count({ where }),
  ])

  const lastRow = rows.at(-1)
  const nextCursor =
    rows.length === limit && lastRow ? lastRow.startupId : null

  type StartupFounderRow = FounderWithGraph['startupLinks'][number]

  return {
    success: true,
    founder: { slug: founder.slug, fullName: founder.fullName },
    count: rows.length,
    total,
    cursor: nextCursor,
    data: (rows as StartupFounderRow[]).map(toStartupLink),
  }
}

/**
 * Ingests a founder record. If the founder exists, we update their details.
 * If not, we create a new founder record.
 */
export async function ingestFounder(
  prisma: PrismaClient,
  input: CreateFounderInput,
): Promise<FounderDetail> {
  const mappedData = mapCreateData(input)

  // Explicitly build the update payload to satisfy "exactOptionalPropertyTypes: true"
  const updatePayload: Prisma.FounderUpdateInput = {
    fullName: mappedData.fullName,
  }

  // Only assign optional fields if they are not undefined
  if (mappedData.bio !== undefined) updatePayload.bio = mappedData.bio
  if (mappedData.linkedinUrl !== undefined) updatePayload.linkedinUrl = mappedData.linkedinUrl
  if (mappedData.twitterUrl !== undefined) updatePayload.twitterUrl = mappedData.twitterUrl
  if (mappedData.personalWebsite !== undefined) updatePayload.personalWebsite = mappedData.personalWebsite
  if (mappedData.currentRole !== undefined) updatePayload.currentRole = mappedData.currentRole
  if (mappedData.educationJson !== undefined) updatePayload.educationJson = mappedData.educationJson
  if (mappedData.careerHistoryJson !== undefined) updatePayload.careerHistoryJson = mappedData.careerHistoryJson
  if (mappedData.status !== undefined) updatePayload.status = mappedData.status
  if (mappedData.publishedAt !== undefined) updatePayload.publishedAt = mappedData.publishedAt

  // Map locationId to Prisma's relation structure instead of using the raw ID
  if (input.locationId !== undefined) {
    updatePayload.location = input.locationId
      ? { connect: { id: input.locationId } }
      : { disconnect: true }
  }

  const founder = await prisma.founder.upsert({
    where: { slug: input.slug },
    update: updatePayload,
    create: mappedData,
    include: founderGraphInclude,
  })

  // Recalculates quality score, saves, indexes to search, and runs the outbox routine
  const refreshed = await refreshFounderQualityAndSearch(prisma, founder.id, {
    enqueue: true,
    eventType: 'FOUNDER_PROFILE_UPDATED',
  })

  return toFounderDetail(refreshed)
}