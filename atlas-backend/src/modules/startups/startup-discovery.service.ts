import {
  StartupRankingType,
  type Prisma,
  type PrismaClient,
} from '@prisma/client'
import type { StartupDiscoveryQuery } from './startup-discovery.schema.js'

const STARTUP_INCLUDE = {
  hqLocation: {
    select: { id: true, city: true, country: true, region: true },
  },
  primaryCategory: { select: { id: true, name: true, slug: true } },
} satisfies Prisma.StartupInclude

type RankedRow = Prisma.StartupRankingGetPayload<{
  include: {
    startup: { include: typeof STARTUP_INCLUDE }
  }
}>

function formatFundingUsd(value: number | null | undefined): string {
  if (!value || value <= 0) return ''
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B+`
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(0)}M+`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K+`
  return `$${value}`
}

function formatTrendingViews(pageViewCount7d: number): string {
  if (pageViewCount7d <= 0) return ''
  if (pageViewCount7d >= 1_000_000) {
    return `${(pageViewCount7d / 1_000_000).toFixed(1)}M views (7d)`
  }
  if (pageViewCount7d >= 1_000) {
    return `${(pageViewCount7d / 1_000).toFixed(1)}K views (7d)`
  }
  return `${pageViewCount7d} views (7d)`
}

function stripWebsite(url: string | null | undefined): string {
  if (!url) return ''
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

function logoInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase() || '?'
}

async function getLastUpdated(
  prisma: PrismaClient,
  rankingType: StartupRankingType,
): Promise<string | null> {
  const latest = await prisma.startupRanking.findFirst({
    where: { rankingType },
    orderBy: { computedAt: 'desc' },
    select: { computedAt: true },
  })
  return latest?.computedAt.toISOString() ?? null
}

async function fetchRankedStartups(
  prisma: PrismaClient,
  rankingType: StartupRankingType,
  query: StartupDiscoveryQuery,
): Promise<{ rows: RankedRow[]; total: number }> {
  const skip = (query.page - 1) * query.limit

  const [total, rows] = await Promise.all([
    prisma.startupRanking.count({ where: { rankingType } }),
    prisma.startupRanking.findMany({
      where: { rankingType },
      orderBy: { rank: 'asc' },
      skip,
      take: query.limit,
      include: {
        startup: { include: STARTUP_INCLUDE },
      },
    }),
  ])

  return { rows, total }
}

function baseStartupFields(startup: RankedRow['startup'], rank: RankedRow) {
  return {
    id: startup.slug,
    slug: startup.slug,
    name: startup.name,
    website: stripWebsite(startup.websiteUrl),
    founded: startup.foundedYear ?? null,
    hqCity: startup.hqLocation?.city ?? '',
    hqCountry: startup.hqLocation?.country ?? '',
    category: startup.primaryCategory?.name ?? '',
    employees: startup.employeeRange ?? '',
    totalFunding: formatFundingUsd(startup.totalFundingUsd),
    latestRound: startup.companyStage ?? startup.stage ?? '',
    shortDesc: startup.shortDescription ?? startup.description ?? '',
    description: startup.longDescription ?? startup.description ?? '',
    logoUrl: startup.logoUrl ?? null,
    logoInitial: logoInitial(startup.name),
    rank: rank.rank,
    score: rank.score,
  }
}

function formatTrendingItem(row: RankedRow) {
  const startup = row.startup
  return {
    ...baseStartupFields(startup, row),
    trendingRank: row.rank,
    trendingViews: formatTrendingViews(startup.pageViewCount7d),
    isTrending: true,
  }
}

function formatFastestGrowingItem(row: RankedRow) {
  const startup = row.startup
  const sparkline = Array.isArray(row.sparklineJson)
    ? (row.sparklineJson as number[])
    : []

  return {
    ...baseStartupFields(startup, row),
    growth: row.displayGrowthPct ?? Math.round(row.score * 4),
    sparkline,
    label: startup.primaryCategory?.name ?? '',
  }
}

function formatEmergingItem(row: RankedRow) {
  return {
    ...baseStartupFields(row.startup, row),
    isEmerging: true,
  }
}

function buildPaginatedResponse<T>(
  data: T[],
  total: number,
  query: StartupDiscoveryQuery,
  lastUpdated: string | null,
) {
  const totalPages = total === 0 ? 0 : Math.ceil(total / query.limit)

  return {
    success: true,
    lastUpdated,
    count: data.length,
    total,
    page: query.page,
    limit: query.limit,
    totalPages,
    data,
  }
}

export async function getTrendingStartups(
  prisma: PrismaClient,
  query: StartupDiscoveryQuery,
) {
  const [lastUpdated, { rows, total }] = await Promise.all([
    getLastUpdated(prisma, StartupRankingType.TRENDING),
    fetchRankedStartups(prisma, StartupRankingType.TRENDING, query),
  ])

  return buildPaginatedResponse(
    rows.map(formatTrendingItem),
    total,
    query,
    lastUpdated,
  )
}

export async function getFastestGrowingStartups(
  prisma: PrismaClient,
  query: StartupDiscoveryQuery,
) {
  const [lastUpdated, { rows, total }] = await Promise.all([
    getLastUpdated(prisma, StartupRankingType.FASTEST_GROWING),
    fetchRankedStartups(prisma, StartupRankingType.FASTEST_GROWING, query),
  ])

  return buildPaginatedResponse(
    rows.map(formatFastestGrowingItem),
    total,
    query,
    lastUpdated,
  )
}

export async function getEmergingStartups(
  prisma: PrismaClient,
  query: StartupDiscoveryQuery,
) {
  const [lastUpdated, { rows, total }] = await Promise.all([
    getLastUpdated(prisma, StartupRankingType.EMERGING),
    fetchRankedStartups(prisma, StartupRankingType.EMERGING, query),
  ])

  return buildPaginatedResponse(
    rows.map(formatEmergingItem),
    total,
    query,
    lastUpdated,
  )
}
