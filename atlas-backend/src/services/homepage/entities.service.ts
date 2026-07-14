import type { PrismaClient } from '@prisma/client'
import type {
  HomepageStartup,
  HomepageFundingRound,
  HomepageFounder,
} from '../../types/homepage.types.js'

export async function getTrendingStartups(prisma: PrismaClient, limit = 10): Promise<HomepageStartup[]> {
  const startups = await prisma.startup.findMany({
    where: {
      publishedAt: { not: null },
    },
    take: limit,
    orderBy: [
      { trendRank: { sort: 'asc', nulls: 'last' } },
      { lastRankedAt: { sort: 'desc', nulls: 'last' } },
      { createdAt: 'desc' },
    ],
    select: {
      id: true,
      slug: true,
      name: true,
      logoUrl: true,
      shortDescription: true,
      tagline: true,
      companyStage: true,
      totalFundingUsd: true,
      employeeRange: true,
      trendRank: true,
      lastRankedAt: true,
      hqLocation: {
        select: {
          city: true,
          country: true,
          region: true,
        },
      },
      primaryCategory: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      _count: {
        select: {
          jobs: {
            where: {
              status: 'ACTIVE'
            }
          }
        }
      }
    },
  })

  return startups.map((startup) => ({
    id: startup.id,
    slug: startup.slug,
    name: startup.name,
    logoUrl: startup.logoUrl,
    shortDescription: startup.shortDescription,
    tagline: startup.tagline,
    companyStage: startup.companyStage,
    totalFundingUsd: startup.totalFundingUsd ? startup.totalFundingUsd.toString() : null,
    employeeRange: startup.employeeRange,
    openJobsCount: startup._count.jobs,
    trendRank: startup.trendRank ?? 0,
    lastRankedAt: startup.lastRankedAt ? startup.lastRankedAt.toISOString() : null,
    hqLocation: startup.hqLocation
      ? {
          city: startup.hqLocation.city,
          country: startup.hqLocation.country,
          region: startup.hqLocation.region,
        }
      : null,
    primaryCategory: startup.primaryCategory
      ? {
          id: startup.primaryCategory.id,
          name: startup.primaryCategory.name,
          slug: startup.primaryCategory.slug,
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
  const founders = await prisma.founder.findMany({
    where: {
      publishedAt: { not: null },
    },
    take: limit,
    orderBy: [
      { spotlightRank: { sort: 'asc', nulls: 'last' } },
      { lastRankedAt: { sort: 'desc', nulls: 'last' } },
      { createdAt: 'desc' },
    ],
    select: {
      id: true,
      fullName: true,
      currentRole: true,
      linkedinUrl: true,
      twitterUrl: true,
      personalWebsite: true,
      lastVerifiedAt: true,
      educationJson: true,
      careerHistoryJson: true,
      location: {
        select: {
          city: true,
          country: true,
          region: true,
        },
      },
      startupLinks: {
        where: { isCurrent: true },
        take: 1,
        select: {
          startup: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      },
    },
  })

  return founders.map((founder) => {
    // Get photoUrl from linkedinUrl, twitterUrl, or personalWebsite
    const photoUrl = founder.linkedinUrl || founder.twitterUrl || founder.personalWebsite || null

    // Get location string
    const location = founder.location
      ? `${founder.location.city || ''} ${founder.location.country || ''} ${founder.location.region || ''}`.trim()
      : ''

    // Get verified status
    const verified = !!founder.lastVerifiedAt

    // Get initBg from education or career history
    const initBg = (founder.educationJson as any)?.[0]?.school || (founder.educationJson as any)?.[0]?.degree ||
      (founder.careerHistoryJson as any)?.[0]?.company || (founder.careerHistoryJson as any)?.[0]?.role || null

    // Get company from current startup link
    const company = founder.startupLinks[0]?.startup?.name || null
    const companySlug = founder.startupLinks[0]?.startup?.slug || null

    return {
      id: founder.id,
      name: founder.fullName,
      role: founder.currentRole || '',
      photoUrl,
      location,
      verified,
      initBg,
      company,
      companySlug,
    }
  })
}
