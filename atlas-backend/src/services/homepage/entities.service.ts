import type { PrismaClient } from '@prisma/client'
import type {
  HomepageStartup,
  HomepageFundingRound,
  HomepageFounder,
} from '../../types/homepage.types.js'

export async function getTrendingStartups(prisma: PrismaClient, limit = 10): Promise<HomepageStartup[]> {
  const startups = await prisma.$queryRaw<
    Array<{
      id: string
      slug: string
      name: string
      logoUrl: string | null
      shortDescription: string | null
      tagline: string | null
      companyStage: string | null
      city: string | null
      country: string | null
      region: string | null
      categoryId: string | null
      categoryName: string | null
      categorySlug: string | null
    }>
  >`
    SELECT
      s.id,
      s.slug,
      s.name,
      s."logoUrl",
      s."shortDescription",
      s.tagline,
      s."companyStage",
      l.city,
      l.country,
      l.region,
      c.id AS "categoryId",
      c.name AS "categoryName",
      c.slug AS "categorySlug"
    FROM "Startup" s
    LEFT JOIN "locations" l ON s."hqLocationId" = l.id
    LEFT JOIN "Category" c ON s."primaryCategoryId" = c.id
    WHERE s."publishedAt" IS NOT NULL
    ORDER BY s."createdAt" DESC
    LIMIT ${limit}
  `

  return startups.map((startup, index) => ({
    id: startup.id,
    slug: startup.slug,
    name: startup.name,
    logoUrl: startup.logoUrl,
    shortDescription: startup.shortDescription,
    tagline: startup.tagline,
    companyStage: startup.companyStage,
    trendRank: index + 1,
    lastRankedAt: null,
    hqLocation: startup.city
      ? {
          city: startup.city,
          country: startup.country,
          region: startup.region,
        }
      : null,
    primaryCategory:
      startup.categoryId && startup.categoryName && startup.categorySlug
        ? {
            id: startup.categoryId,
            name: startup.categoryName,
            slug: startup.categorySlug,
          }
        : null,
  }))
}

export async function getLatestFundingRounds(prisma: PrismaClient, limit = 10): Promise<HomepageFundingRound[]> {
  const fundingRounds = await prisma.fundingRound.findMany({
    where: {
      announcedAt: { not: null },
    },
    take: limit,
    orderBy: [{ announcedAt: 'desc' }],
    include: {
      startup: {
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
        },
      },
      participants: {
        include: {
          investor: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: { role: 'asc' },
      },
    },
  })

  return fundingRounds.map((round) => ({
    id: round.id,
    roundType: round.roundType,
    amountUsd: round.amountUsd ? round.amountUsd.toString() : null,
    announcedAt: round.announcedAt ? round.announcedAt.toISOString() : null,
    createdAt: round.createdAt.toISOString(),
    startup: {
      id: round.startup.id,
      name: round.startup.name,
      slug: round.startup.slug,
      logoUrl: round.startup.logoUrl,
    },
    participants: round.participants.map((participant) => ({
      investorId: participant.investorId,
      investorName: participant.investor.name,
      role: participant.role,
    })),
  }))
}

export async function getFounderSpotlight(prisma: PrismaClient, limit = 10): Promise<HomepageFounder[]> {
  const founders = await prisma.$queryRaw<
    Array<{
      id: string
      slug: string
      fullName: string
      bio: string | null
      currentRole: string | null
      city: string | null
      country: string | null
      region: string | null
      startupId: string | null
      startupName: string | null
      startupSlug: string | null
      startupCount: number
    }>
  >`
    SELECT DISTINCT ON (f.id)
      f.id,
      f.slug,
      f."fullName",
      f.bio,
      f."currentRole",
      l.city,
      l.country,
      l.region,
      s.id AS "startupId",
      s.name AS "startupName",
      s.slug AS "startupSlug",
      (SELECT COUNT(*) FROM startup_founders sf_count WHERE sf_count."founderId" = f.id) AS "startupCount"
    FROM founders f
    LEFT JOIN locations l ON f."locationId" = l.id
    LEFT JOIN startup_founders sf ON f.id = sf."founderId" AND sf."isCurrent" = true
    LEFT JOIN "Startup" s ON sf."startupId" = s.id
    WHERE f."publishedAt" IS NOT NULL
    ORDER BY f.id, f."createdAt" DESC
    LIMIT ${limit}
  `

  return founders.map((founder, index) => ({
    id: founder.id,
    slug: founder.slug,
    fullName: founder.fullName,
    bio: founder.bio,
    currentRole: founder.currentRole,
    spotlightRank: index + 1,
    lastRankedAt: null,
    location: founder.city
      ? {
          city: founder.city,
          country: founder.country,
          region: founder.region,
        }
      : null,
    topStartup: founder.startupId
      ? {
          id: founder.startupId,
          name: founder.startupName ?? '',
          slug: founder.startupSlug ?? '',
        }
      : null,
    startupCount: Number(founder.startupCount ?? 0),
  }))
}
