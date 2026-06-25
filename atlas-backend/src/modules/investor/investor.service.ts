import {
  FundingParticipantRole,
  FundingRoundType,
  Prisma,
  PrismaClient,
} from '@prisma/client'
import type { Investor, Location } from '@prisma/client'
import { ModuleError } from '../admin-review/errors.js'
import { INVESTOR_DEFAULTS } from './investor.constants.js'
import type {
  CreateInvestorInput,
  FundingHistoryQuery,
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
