import type { PrismaClient } from '@prisma/client'
import type {
  HomepageProduct,
  HomepageInvestor,
  HomepageNews,
  HomepageJob,
  HomepagePaper,
  HomepageInvestorStats,
} from '../../types/homepage.types.js'
import { normalizeProductCategory } from '../../modules/products/product.service.js'

function toHomepageCategory(displayCategory: string | null, category: string | null): string {
  const normalized = normalizeProductCategory(displayCategory ?? category)
  const HOMEPAGE_CATEGORY_MAP: Record<string, string> = {
    'Code': 'Code',
    'Chat': 'Chat',
    'Image': 'Image',
    'Video': 'Video',
    'Voice': 'Voice',
    'Search': 'Search',
    'Agents': 'Multimodal',
    'Productivity': 'Multimodal',
    'AI Tool': 'Multimodal',
  }
  return HOMEPAGE_CATEGORY_MAP[normalized] ?? 'Multimodal'
}

export async function getHottestProducts(
  prisma: PrismaClient,
  limit = 10,
  category?: string,
): Promise<HomepageProduct[]> {
  const products = await prisma.product.findMany({
    where: {
      deletedAt: null,
      ...(category ? { displayCategory: category } : {}),
    },
    take: limit,
    orderBy: [
      { heatRank: { sort: 'asc', nulls: 'last' } },
      { trendingRank: { sort: 'asc', nulls: 'last' } },
      { savesCount: 'desc' },
      { createdAt: 'desc' },
    ],
    select: {
      id: true,
      slug: true,
      name: true,
      logoUrl: true,
      description: true,
      category: true,
      displayCategory: true,
      pricingModel: true,
      heatRank: true,
      trendingRank: true,
      savesCount: true,
      likesCount: true,
      commentsCount: true,
      lastRankedAt: true,
      startup: {
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
        },
      },
    },
  })

  return products.map((product, index) => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    logoUrl: product.logoUrl,
    description: product.description,
    category: toHomepageCategory(product.displayCategory, product.category),
    displayCategory: product.displayCategory,
    pricingModel: product.pricingModel,
    heatRank: product.heatRank,
    hottestRank: index + 1,
    isHottest: index < 10,
    trendingRank: product.trendingRank,
    savesCount: product.savesCount,
    likesCount: product.likesCount,
    commentsCount: product.commentsCount,
    lastRankedAt: product.lastRankedAt ? product.lastRankedAt.toISOString() : null,
    startup: {
      id: product.startup.id,
      name: product.startup.name,
      slug: product.startup.slug,
      logoUrl: product.startup.logoUrl,
    },
  }))
}

function formatCurrency(amount: bigint | number): string {
  const value = typeof amount === 'bigint' ? Number(amount) : amount
  if (value === 0) return '$0'
  if (value >= 1e9) return `$${(value / 1e9).toFixed(1).replace(/\.0$/, '')}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1).replace(/\.0$/, '')}M`
  if (value >= 1e3) return `$${(value / 1e3).toFixed(1).replace(/\.0$/, '')}K`
  return `$${value}`
}

export async function getTopInvestors(prisma: PrismaClient, limit = 10): Promise<HomepageInvestor[]> {
  const investors = await prisma.investor.findMany({
    where: {
      publishedAt: { not: null },
    },
    take: limit,
    orderBy: [
      { topInvestorRank: { sort: 'asc', nulls: 'last' } },
      { lastRankedAt: { sort: 'desc', nulls: 'last' } },
      { createdAt: 'desc' },
    ],
    select: {
      id: true,
      slug: true,
      name: true,
      logoUrl: true,
      investorType: true,
      websiteUrl: true,
      portfolioCount: true,
      topInvestorRank: true,
      lastRankedAt: true,
      hqLocation: {
        select: {
          city: true,
          country: true,
          region: true,
        },
      },
      portfolioEntries: {
        where: { isActive: true },
        take: 4,
        orderBy: { firstInvestedAt: 'desc' },
        select: {
          startup: {
            select: {
              name: true,
              logoUrl: true,
            },
          },
        },
      },
      _count: {
        select: {
          portfolioEntries: {
            where: { isActive: true },
          },
        },
      },
      fundingParticipations: {
        select: {
          fundingRound: {
            select: {
              amountUsd: true,
            },
          },
        },
      },
    },
  })

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).getTime()
  const investorIds = investors.map((i) => i.id)
  const snapshots = await prisma.rankSnapshot.findMany({
    where: {
      entityType: 'INVESTOR',
      entityId: { in: investorIds },
    },
    orderBy: { snapshotAt: 'desc' },
  })

  const snapshotsByInvestor = snapshots.reduce((acc, snap) => {
    if (!acc[snap.entityId]) acc[snap.entityId] = []
    acc[snap.entityId]!.push(snap)
    return acc
  }, {} as Record<string, typeof snapshots>)

  return investors.map((investor) => {
    let growthPct: number | null = null
    const invSnaps = snapshotsByInvestor[investor.id] || []
    if (invSnaps.length >= 2) {
      const currentSnap = invSnaps[0]!
      let closestSnap = invSnaps[1]!
      let minDiff = Math.abs(closestSnap.snapshotAt.getTime() - thirtyDaysAgo)

      for (let i = 2; i < invSnaps.length; i++) {
        const snapI = invSnaps[i]!
        const diff = Math.abs(snapI.snapshotAt.getTime() - thirtyDaysAgo)
        if (diff < minDiff) {
          minDiff = diff
          closestSnap = snapI
        }
      }

      if (closestSnap.score > 0) {
        growthPct = Number((((currentSnap.score - closestSnap.score) / closestSnap.score) * 100).toFixed(1))
      }
    }

    let totalDeployedBigInt = 0n
    for (const p of investor.fundingParticipations) {
      if (p.fundingRound?.amountUsd) {
        totalDeployedBigInt += BigInt(p.fundingRound.amountUsd)
      }
    }
    const totalDeployed = totalDeployedBigInt > 0n ? formatCurrency(totalDeployedBigInt) : null

    return {
      id: investor.id,
      slug: investor.slug,
      name: investor.name,
      logoUrl: investor.logoUrl,
      investorType: investor.investorType,
      aum: null, // Known gap: NOT AVAILABLE in schema
      aiInvestments: investor._count.portfolioEntries,
      totalDeployed,
      topInvestorRank: investor.topInvestorRank,
      growthPct,
      portfolio: investor.portfolioEntries.map((pe) => ({
        name: pe.startup.name,
        logoUrl: pe.startup.logoUrl,
      })),
      websiteUrl: investor.websiteUrl,
      portfolioCount: investor.portfolioCount,
      lastRankedAt: investor.lastRankedAt ? investor.lastRankedAt.toISOString() : null,
      hqLocation: investor.hqLocation
        ? {
            city: investor.hqLocation.city,
            country: investor.hqLocation.country,
            region: investor.hqLocation.region,
          }
        : null,
    }
  })
}

export async function getInvestorStats(prisma: PrismaClient): Promise<HomepageInvestorStats> {
  const [
    activeInvestors,
    fundingRounds,
    aiCompaniesBackedResult,
    countriesRepresentedResult,
    globalUnicornsBackedResult,
  ] = await Promise.all([
    prisma.investor.count({
      where: {
        status: { not: 'ARCHIVED' },
        publishedAt: { not: null },
      },
    }),
    prisma.fundingRound.findMany({
      where: {
        participants: {
          some: {},
        },
      },
      select: { amountUsd: true },
    }),
    prisma.investorPortfolio.findMany({
      where: { isActive: true },
      distinct: ['startupId'],
      select: { startupId: true },
    }),
    prisma.investor.findMany({
      where: { hqLocationId: { not: null } },
      select: {
        hqLocation: {
          select: { country: true },
        },
      },
    }).then(investors => {
      const countries = new Set(
        investors
          .map(i => i.hqLocation?.country)
          .filter(Boolean)
      )
      return countries.size
    }),
    prisma.startup.count({
      where: {
        latestValuationUsd: { gte: 1000000000 },
        portfolioEntries: {
          some: { isActive: true },
        },
      },
    }),
  ])

  let totalDeployedBigInt = 0n
  for (const round of fundingRounds) {
    if (round.amountUsd) {
      totalDeployedBigInt += BigInt(round.amountUsd)
    }
  }

  // Known gap: no historical snapshot exists for distinct backed companies over time.
  const aiCompaniesGrowthPct = null

  return {
    activeInvestors,
    capitalDeployed: totalDeployedBigInt > 0n ? formatCurrency(totalDeployedBigInt) : '$0',
    aiCompaniesBacked: aiCompaniesBackedResult.length,
    aiCompaniesGrowthPct,
    countriesRepresented: countriesRepresentedResult,
    globalUnicornsBacked: globalUnicornsBackedResult,
  }
}

export function getSourceLogo(sourceUrl: string, sourceName: string): string {
  try {
    const url = new URL(sourceUrl)
    return url.hostname.replace(/^www\./i, '')
  } catch {
    return sourceName.toLowerCase().replace(/\s+/g, '')
  }
}

export function getSourceInitial(sourceName: string): string {
  return (sourceName.trim().charAt(0) || '?').toUpperCase()
}

const SOURCE_BG_PALETTE = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#f97316',
]

export function getSourceBg(sourceName: string): string {
  let hash = 0
  for (let i = 0; i < sourceName.length; i++) {
    hash = sourceName.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % SOURCE_BG_PALETTE.length
  return SOURCE_BG_PALETTE[index]!
}

const NEWS_TAG_KEYWORDS: Record<string, string[]> = {
  FUNDING: ['funding', 'investment', 'raise', 'series'],
  'PRODUCT LAUNCH': ['launch', 'release', 'ship', 'unveil'],
  RESEARCH: ['paper', 'study', 'benchmark', 'model'],
  PARTNERSHIP: ['partnership', 'collab', 'integration'],
  ANALYSIS: ['opinion', 'analysis', 'deep dive'],
  TRENDING: ['trending'],
}

function hasWholeWordMatch(text: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`\\b${escaped}\\b`, 'i')
  return pattern.test(text)
}

export function deriveTag(tags: string[]): string {
  const tagText = tags.join(' ').toLowerCase()
  for (const [category, keywords] of Object.entries(NEWS_TAG_KEYWORDS)) {
    if (keywords.some((keyword) => hasWholeWordMatch(tagText, keyword))) {
      return category
    }
  }
  return 'TOP STORY'
}

export async function getLatestNews(prisma: PrismaClient, limit = 5): Promise<HomepageNews[]> {
  const articles = await prisma.newsArticle.findMany({
    where: {
      status: 'PUBLISHED',
      publishedAt: { not: null },
    },
    take: limit,
    orderBy: [{ publishedAt: 'desc' }],
    select: {
      id: true,
      slug: true,
      title: true,
      summary: true,
      imageUrl: true,
      sourceName: true,
      sourceUrl: true,
      publishedAt: true,
      upvoteCount: true,
      tags: true,
    },
  })

  return articles.map((article, index) => ({
    id: article.id,
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    imageUrl: article.imageUrl,
    sourceName: article.sourceName,
    sourceUrl: article.sourceUrl,
    sourceLogo: getSourceLogo(article.sourceUrl, article.sourceName),
    sourceBg: getSourceBg(article.sourceName),
    sourceInitial: getSourceInitial(article.sourceName),
    publishedAt: article.publishedAt ? article.publishedAt.toISOString() : null,
    upvoteCount: article.upvoteCount,
    tags: article.tags,
    tag: deriveTag(article.tags),
    isFeatured: index === 0,
    isEditorsPick: index < 4,
  }))
}

function capitalizeFirst(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

function buildJobTags(job: {
  seniority: string | null
  roleFamily: string | null
  department: string | null
  isRemote: boolean
  jobType: string | null
}): string[] {
  const tags: string[] = []

  if (job.seniority) {
    tags.push(capitalizeFirst(job.seniority))
  }

  const role = job.roleFamily ? capitalizeFirst(job.roleFamily) : null
  if (role) {
    tags.push(role)
  }

  if (job.department) {
    const dept = capitalizeFirst(job.department)
    if (dept !== role) {
      tags.push(dept)
    }
  }

  if (job.isRemote) {
    tags.push('Remote')
  }

  if (job.jobType) {
    const jobTypeMap: Record<string, string> = {
      FULL_TIME: 'Full-time',
      PART_TIME: 'Part-time',
      CONTRACT: 'Contract',
      INTERNSHIP: 'Internship',
    }
    const formatted = jobTypeMap[job.jobType] ?? job.jobType.split('_').map((w, i) => i === 0 ? capitalizeFirst(w) : w.toLowerCase()).join('-')
    tags.push(formatted)
  }

  return tags
}

export async function getLatestJobs(prisma: PrismaClient, limit = 6): Promise<HomepageJob[]> {
  const now = new Date()
  const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)

  const jobs = await prisma.job.findMany({
    where: {
      status: 'ACTIVE',
      OR: [{ expiresAt: { gt: now } }, { expiresAt: null }],
    },
    take: limit,
    orderBy: [{ isTrending: 'desc' }, { postedAt: 'desc' }],
    select: {
      id: true,
      slug: true,
      title: true,
      roleFamily: true,
      seniority: true,
      department: true,
      jobType: true,
      isRemote: true,
      postedAt: true,
      salaryMinUsd: true,
      salaryMaxUsd: true,
      isTrending: true,
      startup: {
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
        },
      },
      location: {
        select: {
          city: true,
          country: true,
        },
      },
    },
  })

  return jobs.map((job) => ({
    id: job.id,
    slug: job.slug,
    title: job.title,
    roleFamily: job.roleFamily,
    seniority: job.seniority,
    department: job.department,
    jobType: job.jobType,
    isRemote: job.isRemote,
    postedAt: job.postedAt.toISOString(),
    salaryMinUsd: job.salaryMinUsd,
    salaryMaxUsd: job.salaryMaxUsd,
    isTrending: job.isTrending,
    isNew: job.postedAt >= twoDaysAgo,
    tags: buildJobTags(job),
    startup: {
      id: job.startup.id,
      name: job.startup.name,
      slug: job.startup.slug,
      logoUrl: job.startup.logoUrl,
    },
    location: job.location
      ? {
          city: job.location.city,
          country: job.location.country,
        }
      : null,
  }))
}

export async function getFeaturedPapers(prisma: PrismaClient, limit = 4): Promise<HomepagePaper[]> {
  const papers = await prisma.researchPaper.findMany({
    take: limit,
    orderBy: [{ publishedAt: 'desc' }],
    select: {
      id: true,
      title: true,
      description: true,
      publishedAt: true,
      type: true,
      url: true,
      iconColor: true,
      startup: {
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
        },
      },
    },
  })

  return papers.map((paper) => ({
    id: paper.id,
    title: paper.title,
    description: paper.description,
    publishedAt: paper.publishedAt.toISOString(),
    type: paper.type,
    url: paper.url,
    iconColor: paper.iconColor,
    startup: {
      id: paper.startup.id,
      name: paper.startup.name,
      slug: paper.startup.slug,
      logoUrl: paper.startup.logoUrl,
    },
  }))
}
