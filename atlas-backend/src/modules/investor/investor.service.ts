import {
  FundingParticipantRole,
  FundingRoundType,
  InvestorType,
  Prisma,
  PrismaClient,
} from '@prisma/client'
import type { Investor, Location } from '@prisma/client'
import { createHash } from 'node:crypto'
import { ModuleError } from '../admin-review/errors.js'
import { INVESTOR_DEFAULTS } from './investor.constants.js'
import {
  deleteInvestorSearchDocument,
  indexInvestorSearchDocument,
} from './investor.search.js'
import type {
  AddFundingParticipationInput,
  AddPortfolioEntryInput,
  CreateInvestorInput,
  FundingHistoryQuery,
  InvestorIngestionInput,
  ListInvestorsQuery,
  PortfolioQuery,
  UpdateInvestorInput,
} from './investor.schema.js'
import type {
  FundingHistoryItem,
  FundingHistoryResponse,
  InvestorDetail,
  InvestorListItem,
  InvestorListResponse,
  PortfolioItem,
  PortfolioResponse,
} from './investor.types.js'

type InvestorWithLocation = Investor & {
  hqLocation: Location | null
}

type PortfolioRow = Prisma.InvestorPortfolioGetPayload<{
  include: { startup: true }
}>

type FundingParticipantRow = Prisma.FundingParticipantGetPayload<{
  include: { fundingRound: { include: { startup: true } } }
}>

const investorInclude = {
  hqLocation: true,
} satisfies Prisma.InvestorInclude

function asStringArray(value: Prisma.JsonValue | null): string[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value.filter((item): item is string => typeof item === 'string')
}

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

function toInvestorListItem(investor: InvestorWithLocation): InvestorListItem {
  return {
    id: investor.id,
    slug: investor.slug,
    name: investor.name,
    investorType: investor.investorType,
    websiteUrl: investor.websiteUrl,
    description: investor.description,
    hqLocation: toLocationSummary(investor.hqLocation),
    focusStages: asStringArray(investor.focusStagesJson),
    focusCategories: asStringArray(investor.focusCategoriesJson),
    portfolioCount: investor.portfolioCount,
    dataQualityScore: investor.dataQualityScore,
    lastVerifiedAt: investor.lastVerifiedAt?.toISOString() ?? null,
    status: investor.status,
    publishedAt: investor.publishedAt?.toISOString() ?? null,
    entityType: 'INVESTOR',
  }
}

function toInvestorDetail(investor: InvestorWithLocation): InvestorDetail {
  return {
    ...toInvestorListItem(investor),
    createdAt: investor.createdAt.toISOString(),
    updatedAt: investor.updatedAt.toISOString(),
  }
}

function buildListWhere(query: ListInvestorsQuery): Prisma.InvestorWhereInput {
  const AND: Prisma.InvestorWhereInput[] = []

  if (query.q?.trim()) {
    const q = query.q.trim()
    AND.push({
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
      ],
    })
  }

  if (query.investorType) {
    AND.push({ investorType: query.investorType })
  }

  if (query.category) {
    AND.push({
      focusCategoriesJson: {
        array_contains: [query.category],
      },
    })
  }

  if (query.stage) {
    AND.push({
      focusStagesJson: {
        array_contains: [query.stage],
      },
    })
  }

  if (query.location) {
    const loc = query.location.trim()
    AND.push({
      hqLocation: {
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
  sort: ListInvestorsQuery['sort'],
): Prisma.InvestorOrderByWithRelationInput {
  switch (sort) {
    case 'name':
      return { name: 'asc' }
    case 'dataQualityScore':
      return { dataQualityScore: 'desc' }
    case 'portfolioCount':
    default:
      return { portfolioCount: 'desc' }
  }
}

function mapCreateData(input: CreateInvestorInput): Prisma.InvestorCreateInput {
  return {
    slug: input.slug,
    name: input.name,
    investorType: input.investorType,
    websiteUrl: input.websiteUrl ?? null,
    description: input.description ?? null,
    ...(input.hqLocationId
      ? { hqLocation: { connect: { id: input.hqLocationId } } }
      : {}),
    focusStagesJson: input.focusStages ?? [],
    focusCategoriesJson: input.focusCategories ?? [],
    dataQualityScore: input.dataQualityScore ?? 0,
    status: input.status ?? null,
    publishedAt: input.publishedAt ?? null,
  }
}

function mapUpdateData(input: UpdateInvestorInput): Prisma.InvestorUpdateInput {
  const data: Prisma.InvestorUpdateInput = {}

  if (input.name !== undefined) data.name = input.name
  if (input.investorType !== undefined) data.investorType = input.investorType
  if (input.websiteUrl !== undefined) data.websiteUrl = input.websiteUrl
  if (input.description !== undefined) data.description = input.description
  if (input.hqLocationId !== undefined) {
    data.hqLocation = input.hqLocationId
      ? { connect: { id: input.hqLocationId } }
      : { disconnect: true }
  }
  if (input.focusStages !== undefined) {
    data.focusStagesJson = input.focusStages
  }
  if (input.focusCategories !== undefined) {
    data.focusCategoriesJson = input.focusCategories
  }
  if (input.dataQualityScore !== undefined) {
    data.dataQualityScore = input.dataQualityScore
  }
  if (input.status !== undefined) data.status = input.status
  if (input.publishedAt !== undefined) data.publishedAt = input.publishedAt

  return data
}

export async function listInvestors(
  prisma: PrismaClient,
  query: ListInvestorsQuery,
): Promise<InvestorListResponse> {
  const limit = query.limit ?? INVESTOR_DEFAULTS.LIMIT
  const where = buildListWhere(query)
  const orderBy = buildListOrderBy(query.sort)

  const paginationArgs: Prisma.InvestorFindManyArgs = {
    where,
    include: investorInclude,
    orderBy,
    take: limit,
  }

  if (query.cursor) {
    paginationArgs.skip = 1
    paginationArgs.cursor = { id: query.cursor }
  }

  const [rows, total] = await Promise.all([
    prisma.investor.findMany({
      ...paginationArgs,
      include: investorInclude,
    }),
    prisma.investor.count({ where }),
  ])

  const lastRow = rows.at(-1)
  const nextCursor = rows.length === limit && lastRow ? lastRow.id : null

  const data = rows.map((row) => toInvestorListItem(row as InvestorWithLocation))

  return {
    success: true,
    count: data.length,
    total,
    cursor: nextCursor,
    data,
  }
}

export async function getInvestorBySlug(
  prisma: PrismaClient,
  slug: string,
): Promise<InvestorDetail | null> {
  const investor = await prisma.investor.findUnique({
    where: { slug },
    include: investorInclude,
  })

  if (!investor) {
    return null
  }

  return toInvestorDetail(investor)
}

export async function createInvestor(
  prisma: PrismaClient,
  input: CreateInvestorInput,
): Promise<InvestorDetail> {
  try {
    const investor = await prisma.investor.create({
      data: mapCreateData(input),
      include: investorInclude,
    })

    await indexInvestorSearchDocument(prisma, investor)

    return toInvestorDetail(investor)
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ModuleError(
        409,
        'INVESTOR_ALREADY_EXISTS',
        `Investor with slug "${input.slug}" already exists`,
      )
    }

    throw error
  }
}

export async function updateInvestor(
  prisma: PrismaClient,
  slug: string,
  input: UpdateInvestorInput,
): Promise<InvestorDetail | null> {
  try {
    const investor = await prisma.investor.update({
      where: { slug },
      data: mapUpdateData(input),
      include: investorInclude,
    })

    await indexInvestorSearchDocument(prisma, investor)

    return toInvestorDetail(investor)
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

export async function deleteInvestor(
  prisma: PrismaClient,
  slug: string,
): Promise<boolean> {
  try {
    await prisma.investor.delete({ where: { slug } })
    await deleteInvestorSearchDocument(prisma, slug)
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

export async function getInvestorPortfolio(
  prisma: PrismaClient,
  slug: string,
  query: PortfolioQuery,
): Promise<PortfolioResponse | null> {
  const investor = await prisma.investor.findUnique({
    where: { slug },
    select: { id: true, slug: true, name: true },
  })

  if (!investor) {
    return null
  }

  const limit = query.limit ?? INVESTOR_DEFAULTS.LIMIT
  const where: Prisma.InvestorPortfolioWhereInput = {
    investorId: investor.id,
    ...(query.isActive !== undefined ? { isActive: query.isActive } : {}),
  }

  const paginationArgs: Prisma.InvestorPortfolioFindManyArgs = {
    where,
    include: { startup: true },
    orderBy: { firstInvestedAt: 'desc' },
    take: limit,
  }

  if (query.cursor) {
    paginationArgs.skip = 1
    paginationArgs.cursor = { id: query.cursor }
  }

  const [rows, total] = await Promise.all([
    prisma.investorPortfolio.findMany(paginationArgs),
    prisma.investorPortfolio.count({ where }),
  ])

  const lastRow = rows.at(-1)
  const nextCursor = rows.length === limit && lastRow ? lastRow.id : null

  const data: PortfolioItem[] = (rows as PortfolioRow[]).map((row) => ({
    startup: {
      id: row.startup.id,
      slug: row.startup.slug,
      name: row.startup.name,
    },
    firstInvestedAt: row.firstInvestedAt?.toISOString() ?? null,
    isActive: row.isActive,
  }))

  return {
    success: true,
    investor: { slug: investor.slug, name: investor.name },
    count: data.length,
    total,
    cursor: nextCursor,
    data,
  }
}

export async function getInvestorFundingRounds(
  prisma: PrismaClient,
  slug: string,
  query: FundingHistoryQuery,
): Promise<FundingHistoryResponse | null> {
  const investor = await prisma.investor.findUnique({
    where: { slug },
    select: { id: true, slug: true, name: true },
  })

  if (!investor) {
    return null
  }

  const limit = query.limit ?? INVESTOR_DEFAULTS.LIMIT
  const where: Prisma.FundingParticipantWhereInput = {
    investorId: investor.id,
    ...(query.role ? { role: query.role as FundingParticipantRole } : {}),
    ...(query.roundType
      ? { fundingRound: { roundType: query.roundType as FundingRoundType } }
      : {}),
  }

  const paginationArgs: Prisma.FundingParticipantFindManyArgs = {
    where,
    include: {
      fundingRound: {
        include: { startup: true },
      },
    },
    orderBy: {
      fundingRound: { announcedAt: { sort: 'desc', nulls: 'last' } },
    },
    take: limit,
  }

  if (query.cursor) {
    paginationArgs.skip = 1
    paginationArgs.cursor = { id: query.cursor }
  }

  const [rows, total] = await Promise.all([
    prisma.fundingParticipant.findMany(paginationArgs),
    prisma.fundingParticipant.count({ where }),
  ])

  const lastRow = rows.at(-1)
  const nextCursor = rows.length === limit && lastRow ? lastRow.id : null

  const data: FundingHistoryItem[] = (rows as FundingParticipantRow[]).map((row) => ({
    id: row.id,
    role: row.role,
    round: {
      id: row.fundingRound.id,
      roundType: row.fundingRound.roundType,
      amountUsd: row.fundingRound.amountUsd?.toString() ?? null,
      announcedAt: row.fundingRound.announcedAt?.toISOString() ?? null,
      startup: {
        id: row.fundingRound.startup.id,
        slug: row.fundingRound.startup.slug,
        name: row.fundingRound.startup.name,
      },
    },
  }))

  return {
    success: true,
    investor: { slug: investor.slug, name: investor.name },
    count: data.length,
    total,
    cursor: nextCursor,
    data,
  }
}

async function resolveOrCreateLocation(
  prisma: PrismaClient,
  locationInput: {
    city?: string
    country?: string
    countryCode?: string
    raw?: string
  },
): Promise<string | null> {
  if (!locationInput.city && !locationInput.raw) {
    return null
  }

  const city = locationInput.city ?? locationInput.raw ?? ''
  const country = locationInput.country ?? locationInput.countryCode ?? ''

  const existing = await prisma.location.findFirst({
    where: {
      city: { equals: city, mode: 'insensitive' },
      ...(country ? { country: { equals: country, mode: 'insensitive' } } : {}),
    },
  })

  if (existing) {
    return existing.id
  }

  const slug = `${city}-${country || 'unknown'}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  const created = await prisma.location.create({
    data: {
      slug,
      city,
      country: country || 'Unknown',
    },
  })

  return created.id
}

function normalizeStartupSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function resolveStartupIdentity(
  prisma: PrismaClient,
  identity: {
    startupId?: string | undefined
    startupSlug?: string | undefined
    startupName?: string | undefined
  },
  options?: { createStub?: boolean },
) {
  if (identity.startupId) {
    const startup = await prisma.startup.findUnique({ where: { id: identity.startupId } })
    if (startup) {
      return startup
    }
  }

  if (identity.startupSlug) {
    const startup = await prisma.startup.findUnique({
      where: { slug: identity.startupSlug },
    })
    if (startup) {
      return startup
    }
  }

  if (identity.startupName) {
    const startup = await prisma.startup.findFirst({
      where: { name: { equals: identity.startupName, mode: 'insensitive' } },
    })
    if (startup) {
      return startup
    }
  }

  if (!options?.createStub) {
    return null
  }

  const startupName =
    identity.startupName?.trim() ||
    identity.startupSlug?.replace(/-/g, ' ').trim() ||
    ''
  if (!startupName) {
    return null
  }

  const slugSource = identity.startupSlug?.trim() || startupName
  const startupSlug =
    normalizeStartupSlug(slugSource) ||
    `startup-${createHash('sha256').update(startupName).digest('hex').slice(0, 10)}`

  return prisma.startup.upsert({
    where: { slug: startupSlug },
    update: {},
    create: {
      name: startupName,
      slug: startupSlug,
      status: 'STUB',
      dataQualityScore: 0,
      profileCompleteness: 0,
      publishedAt: null,
    },
  })
}

export async function refreshPortfolioCount(
  prisma: PrismaClient,
  investorId: string,
): Promise<number> {
  const count = await prisma.investorPortfolio.count({
    where: { investorId, isActive: true },
  })

  await prisma.investor.update({
    where: { id: investorId },
    data: { portfolioCount: count },
  })

  return count
}

export async function addPortfolioEntry(
  prisma: PrismaClient,
  investorSlug: string,
  input: AddPortfolioEntryInput,
): Promise<PortfolioItem> {
  const investor = await prisma.investor.findUnique({
    where: { slug: investorSlug },
    select: { id: true },
  })

  if (!investor) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${investorSlug}" not found`)
  }

  const startup = await resolveStartupIdentity(prisma, input, { createStub: true })
  if (!startup) {
    throw new ModuleError(
      422,
      'PORTFOLIO_STARTUP_NOT_FOUND',
      'The portfolio entry could not be matched to a startup.',
      {
        startupId: input.startupId ?? null,
        startupSlug: input.startupSlug ?? null,
        startupName: input.startupName ?? null,
      },
    )
  }

  const entry = await prisma.investorPortfolio.upsert({
    where: {
      investorId_startupId: {
        investorId: investor.id,
        startupId: startup.id,
      },
    },
    create: {
      investorId: investor.id,
      startupId: startup.id,
      firstInvestedAt: input.firstInvestedAt ?? null,
      isActive: input.isActive ?? true,
    },
    update: {
      ...(input.firstInvestedAt !== undefined
        ? { firstInvestedAt: input.firstInvestedAt }
        : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    },
    include: { startup: true },
  })

  await refreshPortfolioCount(prisma, investor.id)

  return {
    startup: {
      id: entry.startup.id,
      slug: entry.startup.slug,
      name: entry.startup.name,
    },
    firstInvestedAt: entry.firstInvestedAt?.toISOString() ?? null,
    isActive: entry.isActive,
  }
}

export async function addFundingParticipation(
  prisma: PrismaClient,
  investorSlug: string,
  input: AddFundingParticipationInput,
): Promise<FundingHistoryItem> {
  const investor = await prisma.investor.findUnique({
    where: { slug: investorSlug },
    select: { id: true, slug: true, name: true },
  })

  if (!investor) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${investorSlug}" not found`)
  }

  let fundingRoundId = input.fundingRoundId

  if (!fundingRoundId) {
    const startup = await resolveStartupIdentity(prisma, input, { createStub: true })
    if (!startup || !input.roundType) {
      throw new ModuleError(
        422,
        'FUNDING_ROUND_NOT_RESOLVED',
        'Provide fundingRoundId or startup identity with roundType.',
      )
    }

    const existingRound = await prisma.fundingRound.findFirst({
      where: {
        startupId: startup.id,
        roundType: input.roundType as FundingRoundType,
        ...(input.announcedAt ? { announcedAt: input.announcedAt } : {}),
      },
      orderBy: { announcedAt: 'desc' },
    })

    const fundingRound =
      existingRound ??
      (await prisma.fundingRound.create({
        data: {
          startupId: startup.id,
          roundType: input.roundType as FundingRoundType,
          amountUsd:
            input.amountUsd !== undefined ? BigInt(Math.trunc(input.amountUsd)) : null,
          announcedAt: input.announcedAt ?? null,
        },
        include: { startup: true },
      }))

    fundingRoundId = fundingRound.id
  }

  const participant = await prisma.fundingParticipant.upsert({
    where: {
      investorId_fundingRoundId: {
        investorId: investor.id,
        fundingRoundId,
      },
    },
    create: {
      investorId: investor.id,
      fundingRoundId,
      role: (input.role ?? 'PARTICIPANT') as FundingParticipantRole,
    },
    update: {
      role: (input.role ?? 'PARTICIPANT') as FundingParticipantRole,
    },
    include: {
      fundingRound: {
        include: { startup: true },
      },
    },
  })

  return {
    id: participant.id,
    role: participant.role,
    round: {
      id: participant.fundingRound.id,
      roundType: participant.fundingRound.roundType,
      amountUsd: participant.fundingRound.amountUsd?.toString() ?? null,
      announcedAt: participant.fundingRound.announcedAt?.toISOString() ?? null,
      startup: {
        id: participant.fundingRound.startup.id,
        slug: participant.fundingRound.startup.slug,
        name: participant.fundingRound.startup.name,
      },
    },
  }
}

export async function upsertInvestorFromIngestion(
  prisma: PrismaClient,
  input: InvestorIngestionInput,
): Promise<{
  investor: InvestorDetail
  action: 'created' | 'updated'
  portfolioLinked: number
  fundingLinked: number
}> {
  const slug =
    input.slug?.trim() ||
    normalizeStartupSlug(input.name) ||
    `investor-${createHash('sha256').update(input.name).digest('hex').slice(0, 10)}`

  let hqLocationId = input.hqLocationId ?? null
  if (!hqLocationId && input.hqLocation) {
    const locationInput: {
      city?: string
      country?: string
      countryCode?: string
      raw?: string
    } = {}
    if (input.hqLocation.city !== undefined) locationInput.city = input.hqLocation.city
    if (input.hqLocation.country !== undefined) {
      locationInput.country = input.hqLocation.country
    }
    if (input.hqLocation.countryCode !== undefined) {
      locationInput.countryCode = input.hqLocation.countryCode
    }
    if (input.hqLocation.raw !== undefined) locationInput.raw = input.hqLocation.raw
    hqLocationId = await resolveOrCreateLocation(prisma, locationInput)
  }

  const investorData: Prisma.InvestorCreateInput = {
    slug,
    name: input.name,
    investorType: input.investorType as InvestorType,
    websiteUrl: input.websiteUrl ?? null,
    description: input.description ?? null,
    ...(hqLocationId ? { hqLocation: { connect: { id: hqLocationId } } } : {}),
    focusStagesJson: input.focusStages ?? [],
    focusCategoriesJson: input.focusCategories ?? [],
    dataQualityScore: input.dataQualityScore ?? 0,
    status: input.status ?? 'ACTIVE',
    publishedAt: input.publishedAt ?? new Date(),
    lastVerifiedAt: new Date(),
  }

  const existing = await prisma.investor.findUnique({ where: { slug } })
  const investor = existing
    ? await prisma.investor.update({
        where: { slug },
        data: {
          name: input.name,
          investorType: input.investorType as InvestorType,
          websiteUrl: input.websiteUrl ?? null,
          description: input.description ?? null,
          ...(hqLocationId
            ? { hqLocation: { connect: { id: hqLocationId } } }
            : {}),
          focusStagesJson: input.focusStages ?? [],
          focusCategoriesJson: input.focusCategories ?? [],
          dataQualityScore: input.dataQualityScore ?? 0,
          status: input.status ?? 'ACTIVE',
          publishedAt: input.publishedAt ?? new Date(),
          lastVerifiedAt: new Date(),
        },
        include: investorInclude,
      })
    : await prisma.investor.create({
        data: investorData,
        include: investorInclude,
      })

  let portfolioLinked = 0
  for (const company of input.portfolioCompanies ?? []) {
    const portfolioInput: AddPortfolioEntryInput = {}
    if (company.startupId !== undefined) portfolioInput.startupId = company.startupId
    if (company.startupSlug !== undefined) portfolioInput.startupSlug = company.startupSlug
    if (company.startupName !== undefined) portfolioInput.startupName = company.startupName
    if (company.firstInvestedAt !== undefined) {
      portfolioInput.firstInvestedAt = new Date(company.firstInvestedAt)
    }
    if (company.isActive !== undefined) portfolioInput.isActive = company.isActive

    await addPortfolioEntry(prisma, investor.slug, portfolioInput)
    portfolioLinked += 1
  }

  let fundingLinked = 0
  for (const participation of input.fundingParticipations ?? []) {
    const fundingInput: AddFundingParticipationInput = {}
    if (participation.fundingRoundId !== undefined) {
      fundingInput.fundingRoundId = participation.fundingRoundId
    }
    if (participation.startupId !== undefined) fundingInput.startupId = participation.startupId
    if (participation.startupSlug !== undefined) {
      fundingInput.startupSlug = participation.startupSlug
    }
    if (participation.startupName !== undefined) {
      fundingInput.startupName = participation.startupName
    }
    if (participation.roundType !== undefined) fundingInput.roundType = participation.roundType
    if (participation.amountUsd !== undefined) fundingInput.amountUsd = participation.amountUsd
    if (participation.announcedAt !== undefined) {
      fundingInput.announcedAt = new Date(participation.announcedAt)
    }
    if (participation.role !== undefined) fundingInput.role = participation.role

    await addFundingParticipation(prisma, investor.slug, fundingInput)
    fundingLinked += 1
  }

  const refreshed = await prisma.investor.findUnique({
    where: { id: investor.id },
    include: investorInclude,
  })

  if (!refreshed) {
    throw new ModuleError(500, 'INVESTOR_UPSERT_FAILED', 'Investor upsert failed unexpectedly')
  }

  await indexInvestorSearchDocument(prisma, refreshed)

  return {
    investor: toInvestorDetail(refreshed),
    action: existing ? 'updated' : 'created',
    portfolioLinked,
    fundingLinked,
  }
}
