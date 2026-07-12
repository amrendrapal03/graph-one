import type { PrismaClient } from '@prisma/client'
import type {
  HomepageProduct,
  HomepageInvestor,
  HomepageNews,
  HomepageJob,
  HomepagePaper,
} from '../../types/homepage.types.js'

const CATEGORY_MAP: Record<string, string> = {
  'ai assistant': 'Chat',
  'ai platform': 'Chat',
  'developer tools': 'Code',
  'generative ai': 'Multimodal',
  'ai coding': 'Code',
  'image generation': 'Image',
  'video generation': 'Video',
  'voice ai': 'Voice',
  'search': 'Search',
}

function normalizeCategory(displayCategory: string | null, category: string | null): string {
  const key = (displayCategory ?? category ?? '').toLowerCase()
  return CATEGORY_MAP[key] ?? 'Multimodal'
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
    category: normalizeCategory(product.displayCategory, product.category),
    displayCategory: product.displayCategory,
    pricingModel: product.pricingModel,
    heatRank: product.heatRank,
    hottestRank: index + 1,
    isHottest: index < 3,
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
    },
  })

  return investors.map((investor) => ({
    id: investor.id,
    slug: investor.slug,
    name: investor.name,
    logoUrl: investor.logoUrl,
    investorType: investor.investorType,
    websiteUrl: investor.websiteUrl,
    portfolioCount: investor.portfolioCount,
    topInvestorRank: investor.topInvestorRank ?? 0,
    lastRankedAt: investor.lastRankedAt ? investor.lastRankedAt.toISOString() : null,
    hqLocation: investor.hqLocation
      ? {
          city: investor.hqLocation.city,
          country: investor.hqLocation.country,
          region: investor.hqLocation.region,
        }
      : null,
  }))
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
    publishedAt: article.publishedAt ? article.publishedAt.toISOString() : null,
    upvoteCount: article.upvoteCount,
    tags: article.tags,
    isFeatured: index === 0,
  }))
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
