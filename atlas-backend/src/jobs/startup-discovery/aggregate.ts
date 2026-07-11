import {
  JobStatus,
  NewsEntityType,
  type PrismaClient,
} from '@prisma/client'
import { loadPageViewRollups, resolvePageViewCounts } from '../../modules/startups/startup-page-views.service.js'
import { daysAgoUtc, startOfUtcDay } from './dates.js'
import type { StartupSignals } from './types.js'

const TIER1_QUALITY_THRESHOLD = 0.9
/** Keeps each findMany + relations load under Worker memory limits (~128MB). */
export const AGGREGATE_CHUNK_SIZE = 200

const PUBLISHED_STARTUP_WHERE = {
  publishedAt: { not: null },
  OR: [{ status: 'ACTIVE' as const }, { status: null }],
}

const STARTUP_SIGNALS_SELECT = {
  id: true,
  status: true,
  primaryCategoryId: true,
  stage: true,
  companyStage: true,
  foundedYear: true,
  totalFundingUsd: true,
  latestValuationUsd: true,
  publishedAt: true,
  updatedAt: true,
  lastVerifiedAt: true,
  fundingRounds: {
    select: {
      roundType: true,
      amountUsd: true,
      announcedAt: true,
      participants: {
        select: {
          role: true,
          investorId: true,
          investor: { select: { dataQualityScore: true } },
        },
      },
    },
  },
  jobs: {
    where: { status: JobStatus.ACTIVE },
    select: {
      postedAt: true,
      viewCount: true,
      applyClickCount: true,
      expiresAt: true,
    },
  },
  products: {
    where: { deletedAt: null },
    select: {
      likesCount: true,
      savesCount: true,
      commentsCount: true,
      trendingRank: true,
      launchDate: true,
    },
  },
} as const

type FundingRoundRow = {
  roundType: string
  amountUsd: bigint | null
  announcedAt: Date | null
  participants: {
    role: string
    investorId: string
    investor: { dataQualityScore: number }
  }[]
}

type JobRow = {
  postedAt: Date
  viewCount: number
  applyClickCount: number
  expiresAt: Date | null
}

type ProductRow = {
  likesCount: number
  savesCount: number
  commentsCount: number
  trendingRank: number | null
  launchDate: Date | null
}

type NewsLinkRow = {
  entityId: string | null
  article: { publishedAt: Date | null; upvoteCount: number }
}

function sumFundingInWindow(
  rounds: FundingRoundRow[],
  from: Date,
  to: Date,
): number {
  return rounds.reduce((sum, round) => {
    if (!round.announcedAt || round.announcedAt < from || round.announcedAt >= to) {
      return sum
    }
    return sum + Number(round.amountUsd ?? 0)
  }, 0)
}

function countRoundsInWindow(rounds: FundingRoundRow[], from: Date, to: Date): number {
  return rounds.filter(
    (round) =>
      round.announcedAt && round.announcedAt >= from && round.announcedAt < to,
  ).length
}

function isActiveJob(job: JobRow, now: Date): boolean {
  if (job.expiresAt && job.expiresAt <= now) return false
  return true
}

type StartupRow = {
  id: string
  status: string | null
  primaryCategoryId: string | null
  stage: string | null
  companyStage: string | null
  foundedYear: number | null
  totalFundingUsd: number | null
  latestValuationUsd: number | null
  publishedAt: Date | null
  updatedAt: Date
  lastVerifiedAt: Date | null
  fundingRounds: FundingRoundRow[]
  jobs: JobRow[]
  products: ProductRow[]
}

async function mapStartupsToSignals(
  prisma: PrismaClient,
  startups: StartupRow[],
  now: Date,
): Promise<StartupSignals[]> {
  const today = startOfUtcDay(now)
  const d7 = daysAgoUtc(7, now)
  const d30 = daysAgoUtc(30, now)
  const d60 = daysAgoUtc(60, now)
  const d90 = daysAgoUtc(90, now)
  const d180 = daysAgoUtc(180, now)

  const startupIds = startups.map((s) => s.id)

  const newsLinks: NewsLinkRow[] = startupIds.length
    ? await prisma.newsEntityLink.findMany({
        where: {
          entityType: NewsEntityType.STARTUP,
          entityId: { in: startupIds },
          article: { status: 'PUBLISHED' },
        },
        select: {
          entityId: true,
          article: { select: { publishedAt: true, upvoteCount: true } },
        },
      })
    : []

  const newsByStartup = new Map<string, NewsLinkRow[]>()
  for (const link of newsLinks) {
    if (!link.entityId) continue
    const list = newsByStartup.get(link.entityId) ?? []
    list.push(link)
    newsByStartup.set(link.entityId, list)
  }

  const pageViewRollups = await loadPageViewRollups(prisma, startupIds, now)

  return startups.map((startup) => {
    const rounds = startup.fundingRounds as FundingRoundRow[]
    const jobs = startup.jobs as JobRow[]
    const products = startup.products as ProductRow[]
    const linkedNews = newsByStartup.get(startup.id) ?? []

    const countNewsInWindow = (from: Date, to: Date) =>
      linkedNews.filter((link) => {
        const publishedAt = link.article.publishedAt
        return publishedAt && publishedAt >= from && publishedAt < to
      }).length

    const sumNewsUpvotesInWindow = (from: Date, to: Date) =>
      linkedNews.reduce((sum, link) => {
        const publishedAt = link.article.publishedAt
        if (!publishedAt || publishedAt < from || publishedAt >= to) return sum
        return sum + link.article.upvoteCount
      }, 0)

    const activeJobs = jobs.filter((job) => isActiveJob(job, now))
    const newJobs7d = jobs.filter((job) => job.postedAt >= d7).length

    const sortedRounds = [...rounds]
      .filter((r) => r.announcedAt)
      .sort((a, b) => b.announcedAt!.getTime() - a.announcedAt!.getTime())

    const latestRound = sortedRounds[0] ?? null
    const firstFundingAt = sortedRounds.length
      ? sortedRounds[sortedRounds.length - 1]!.announcedAt
      : null

    const newsDates = linkedNews
      .map((l) => l.article.publishedAt)
      .filter((d): d is Date => d !== null)
      .sort((a, b) => a.getTime() - b.getTime())
    const firstNewsMentionAt = newsDates[0] ?? null

    const tier1InvestorIds = new Set<string>()
    let hasRecentLeadRound = false
    for (const round of rounds) {
      if (round.announcedAt && round.announcedAt >= d90) {
        for (const participant of round.participants) {
          if (participant.role === 'LEAD') hasRecentLeadRound = true
          if (participant.investor.dataQualityScore >= TIER1_QUALITY_THRESHOLD) {
            tier1InvestorIds.add(participant.investorId)
          }
        }
      }
    }

    const productRanks = products
      .map((p) => p.trendingRank)
      .filter((rank): rank is number => rank !== null)
    const bestProductTrendingRank = productRanks.length ? Math.min(...productRanks) : null

    const launchDates = products
      .map((p) => p.launchDate)
      .filter((d): d is Date => d !== null)
    const newestProductLaunch = launchDates.length
      ? launchDates.sort((a, b) => b.getTime() - a.getTime())[0]!
      : null

    const newsMentionCount7d = countNewsInWindow(d7, today)
    const jobViewCount7d = activeJobs.reduce((sum, job) => sum + job.viewCount, 0)
    const pageViews = resolvePageViewCounts(
      pageViewRollups.get(startup.id),
      newsMentionCount7d,
      jobViewCount7d,
    )

    return {
      startupId: startup.id,
      status: startup.status,
      primaryCategoryId: startup.primaryCategoryId,
      stage: startup.stage,
      companyStage: startup.companyStage,
      foundedYear: startup.foundedYear,
      totalFundingUsd: startup.totalFundingUsd,
      latestValuationUsd: startup.latestValuationUsd,
      publishedAt: startup.publishedAt,
      updatedAt: startup.updatedAt,
      lastVerifiedAt: startup.lastVerifiedAt,

      newsMentionCount7d,
      newsMentionCount30d: countNewsInWindow(d30, today),
      newsMentionCountPrior30d: countNewsInWindow(d60, d30),
      newsUpvoteCount7d: sumNewsUpvotesInWindow(d7, today),

      activeJobCount: activeJobs.length,
      newJobsCount7d: newJobs7d,
      jobViewCount7d,
      jobApplyClickCount7d: activeJobs.reduce((sum, job) => sum + job.applyClickCount, 0),

      productLikesTotal: products.reduce((sum, p) => sum + p.likesCount, 0),
      productSavesTotal: products.reduce((sum, p) => sum + p.savesCount, 0),
      productCommentsTotal: products.reduce((sum, p) => sum + p.commentsCount, 0),
      bestProductTrendingRank,
      newestProductLaunch,

      fundingUsd30d: sumFundingInWindow(rounds, d30, today),
      fundingUsd90d: sumFundingInWindow(rounds, d90, today),
      fundingUsdPrior90d: sumFundingInWindow(rounds, d180, d90),
      fundingRoundCount30d: countRoundsInWindow(rounds, d30, today),
      fundingRoundCount90d: countRoundsInWindow(rounds, d90, today),
      latestRoundType: latestRound?.roundType as StartupSignals['latestRoundType'],
      hasRecentLeadRound,
      tier1InvestorCount: tier1InvestorIds.size,

      firstFundingAt,
      firstNewsMentionAt,

      pageViewCount: pageViews.pageViewCount,
      pageViewCount7d: pageViews.pageViewCount7d,
      pageViewCount30d: pageViews.pageViewCount30d,
    } satisfies StartupSignals
  })
}

export async function aggregateStartupSignals(
  prisma: PrismaClient,
  now = new Date(),
): Promise<StartupSignals[]> {
  const allSignals: StartupSignals[] = []
  let skip = 0

  while (true) {
    const startups = await prisma.startup.findMany({
      where: PUBLISHED_STARTUP_WHERE,
      select: STARTUP_SIGNALS_SELECT,
      orderBy: { id: 'asc' },
      skip,
      take: AGGREGATE_CHUNK_SIZE,
    })

    if (startups.length === 0) break

    const chunkSignals = await mapStartupsToSignals(
      prisma,
      startups as StartupRow[],
      now,
    )
    allSignals.push(...chunkSignals)

    skip += AGGREGATE_CHUNK_SIZE
    if (startups.length < AGGREGATE_CHUNK_SIZE) break
  }

  return allSignals
}

const PRIOR_SNAPSHOT_CHUNK_SIZE = 500

export async function loadPriorSnapshots(
  prisma: PrismaClient,
  snapshotDate: Date,
  startupIds: string[],
): Promise<Map<string, import('./types.js').PriorSnapshotMetrics>> {
  if (startupIds.length === 0) return new Map()

  const result = new Map<string, import('./types.js').PriorSnapshotMetrics>()
  const growthByStartup = new Map<string, number>()

  for (let i = 0; i < startupIds.length; i += PRIOR_SNAPSHOT_CHUNK_SIZE) {
    const idChunk = startupIds.slice(i, i + PRIOR_SNAPSHOT_CHUNK_SIZE)

    const [metricSnapshots, growthRankings] = await Promise.all([
      prisma.startupMetricSnapshot.findMany({
        where: {
          snapshotDate,
          startupId: { in: idChunk },
        },
      }),
      prisma.startupRanking.findMany({
        where: {
          rankingType: 'FASTEST_GROWING',
          startupId: { in: idChunk },
        },
        select: { startupId: true, score: true },
      }),
    ])

    for (const row of growthRankings) {
      growthByStartup.set(row.startupId, row.score)
    }

    for (const snapshot of metricSnapshots) {
      result.set(snapshot.startupId, {
        fundingUsd90d: snapshot.fundingUsd90d,
        activeJobCount: snapshot.activeJobCount,
        newsMentionCount30d: snapshot.newsMentionCount30d,
        growthScore: growthByStartup.get(snapshot.startupId) ?? null,
      })
    }
  }

  return result
}
