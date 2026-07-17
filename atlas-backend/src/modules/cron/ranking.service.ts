import { EntityType, FundingParticipantRole, NewsEntityType } from '@prisma/client'
import type { PrismaClient } from '@prisma/client'

const MS_PER_DAY = 24 * 60 * 60 * 1000

const JOB_ENGAGEMENT_WINDOW_DAYS = 90

// How far back we look when summing an investor's LEAD capital. Previously
// this summed every lead participation the investor ever had, so the payload
// (and CPU cost) grew with the lifetime of the platform. Bounding it is a
// scoring-semantics decision — 2 years is a reasonable default, but product
// should confirm whether "all-time lead capital" is actually the intended
// signal, and if so, this should be replaced with a decayed/weighted metric
// computed at the DB level instead of an unbounded fetch.
const INVESTOR_LEAD_CAPITAL_LOOKBACK_DAYS = 730

export const dampenScore = (value: number): number => Math.log1p(Math.max(0, value))

export const normalizeScores = <T extends { score: number }>(items: T[]): Array<T & { normalizedScore: number }> => {
  if (items.length === 0) {
    return []
  }

  let minScore = Number.POSITIVE_INFINITY
  let maxScore = Number.NEGATIVE_INFINITY
  for (const item of items) {
    if (item.score < minScore) minScore = item.score
    if (item.score > maxScore) maxScore = item.score
  }

  if (maxScore <= minScore) {
    return items.map((item) => ({ ...item, normalizedScore: 50 }))
  }

  const range = maxScore - minScore
  return items.map((item) => ({
    ...item,
    normalizedScore: ((item.score - minScore) / range) * 100,
  }))
}

type StartupMentionGroup = {
  entityId: string
  _count: { id: number }
}

type StartupWithRoundsJobs = {
  id: string
  fundingRounds: {
    amountUsd: bigint | null
    announcedAt: Date | null
  }[]
  jobs: {
    viewCount: number
    applyClickCount: number
  }[]
}

type FounderWithStartupRank = {
  id: string
  dataQualityScore: number | null
  startupLinks: {
    startup: { id: string; trendRank: number | null } | null
  }[]
}

type ProductRankPayload = {
  id: string
  savesCount: number
  likesCount: number
  commentsCount: number
}

type InvestorRankPayload = {
  id: string
  portfolioCount: number
  fundingParticipations: {
    role: FundingParticipantRole
    fundingRound: {
      amountUsd: bigint | null
      announcedAt: Date | null
    }
  }[]
}

const scoreStartup = (
  startup: StartupWithRoundsJobs,
  now: Date,
  startupMentionMap: Map<string, number>,
): { id: string; score: number } => {
  const fundingScore = startup.fundingRounds.reduce((sum, round) => {
    if (!round.announcedAt || round.amountUsd === null) {
      return sum
    }

    const ageDays = Math.max(0, (now.getTime() - round.announcedAt.getTime()) / MS_PER_DAY)
    const decay = Math.max(0, 1 - ageDays / 30)
    return sum + dampenScore(Number(round.amountUsd) / 1_000_000) * decay
  }, 0)

  const mentionCount = startupMentionMap.get(startup.id) ?? 0
  const mentionScore = Math.sqrt(mentionCount) * 8
  const engagementScore = startup.jobs.reduce(
    (sum, job) =>
      sum +
      Math.sqrt(Math.max(0, job.viewCount)) * 0.2 +
      Math.sqrt(Math.max(0, job.applyClickCount)) * 1.2,
    0,
  )

  return {
    id: startup.id,
    score: fundingScore + mentionScore + engagementScore,
  }
}

export const computeFounderScores = (
  founders: FounderWithStartupRank[],
  startupRankMap: Map<string, number>,
): Array<{ id: string; score: number }> => {
  return founders.map((founder) => {
    const bestTrendRank = founder.startupLinks.reduce((bestRank, link) => {
      const startupId = link.startup?.id
      const startupRank = startupId ? startupRankMap.get(startupId) ?? null : null
      return startupRank === null || startupRank === undefined ? bestRank : Math.min(bestRank, startupRank)
    }, Number.POSITIVE_INFINITY)

    const trendScore = Number.isFinite(bestTrendRank) && bestTrendRank > 0 ? 1 / bestTrendRank : 0
    const qualityScore = founder.dataQualityScore ?? 0
    const score = dampenScore(trendScore * 100) + dampenScore(qualityScore)

    return {
      id: founder.id,
      score,
    }
  })
}

const scoreProduct = (product: ProductRankPayload): { id: string; score: number } => ({
  id: product.id,
  score:
    Math.sqrt(product.savesCount) * 4 +
    Math.sqrt(product.likesCount) * 3 +
    Math.sqrt(product.commentsCount) * 6,
})

const scoreInvestor = (investor: InvestorRankPayload, ninetyDaysAgo: Date): { id: string; score: number } => {
  const leadCapital = investor.fundingParticipations.reduce((sum, participation) => {
    if (participation.role !== FundingParticipantRole.LEAD) {
      return sum
    }

    return sum + Number(participation.fundingRound.amountUsd ?? 0n)
  }, 0)

  const recentRounds = investor.fundingParticipations.reduce((count, participation) => {
    const announcedAt = participation.fundingRound.announcedAt
    return announcedAt && announcedAt >= ninetyDaysAgo ? count + 1 : count
  }, 0)

  const capitalScore = dampenScore(leadCapital)
  const portfolioScore = Math.sqrt(investor.portfolioCount) * 5
  const recentScore = Math.min(recentRounds, 10) * 8
  return {
    id: investor.id,
    score: capitalScore + portfolioScore + recentScore,
  }
}

export class RankingCronService {
  static async run(prisma: PrismaClient): Promise<void> {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * MS_PER_DAY)
    const ninetyDaysAgo = new Date(now.getTime() - 90 * MS_PER_DAY)
    const jobEngagementWindow = new Date(now.getTime() - JOB_ENGAGEMENT_WINDOW_DAYS * MS_PER_DAY)
    const investorLeadCapitalWindow = new Date(now.getTime() - INVESTOR_LEAD_CAPITAL_LOOKBACK_DAYS * MS_PER_DAY)

    const startupMentions: StartupMentionGroup[] = (await prisma.newsEntityLink.groupBy({
      by: ['entityId'],
      where: {
        entityType: NewsEntityType.STARTUP,
      },
      _count: {
        id: true,
      },
    })) as unknown as StartupMentionGroup[]

    const startupMentionMap = new Map(startupMentions.map((item) => [item.entityId, item._count.id]))

    const batchSize = 1000
    const startupFilters = {
      publishedAt: { not: null },
      status: { not: 'ARCHIVED' },
    }

    const startupScores: { id: string; score: number }[] = []
    let lastStartupId: string | undefined = undefined
    while (true) {
      const q: any = {
        where: startupFilters,
        take: batchSize,
        orderBy: { id: 'asc' },
        select: {
          id: true,
          fundingRounds: {
            where: { announcedAt: { gte: thirtyDaysAgo } },
            select: {
              amountUsd: true,
              announcedAt: true,
            },
          },
          jobs: {
            where: { postedAt: { gte: jobEngagementWindow } },
            select: {
              viewCount: true,
              applyClickCount: true,
            },
          },
        },
      }

      if (lastStartupId) {
        q.cursor = { id: lastStartupId }
        q.skip = 1
      }

      const batch = (await prisma.startup.findMany(q)) as unknown as StartupWithRoundsJobs[]
      if (batch.length === 0) break

      for (const startup of batch) {
        startupScores.push(scoreStartup(startup, now, startupMentionMap))
      }

      lastStartupId = batch[batch.length - 1]?.id
      if (batch.length < batchSize) break
    }

    const normalizedStartupScores = normalizeScores(startupScores)
    const sortedStartupScores = normalizedStartupScores.sort((a, b) => b.normalizedScore - a.normalizedScore)

    const startupUpdates = sortedStartupScores.map((item, index) => ({
      id: item.id,
      trendRank: index + 1,
      score: item.normalizedScore,
    }))

    const startupRankMap = new Map(startupUpdates.map((item) => [item.id, item.trendRank]))

    const founderFilters = { publishedAt: { not: null }, status: { not: 'ARCHIVED' } }
    const founderScores: { id: string; score: number }[] = []
    let lastFounderId: string | undefined = undefined
    while (true) {
      const q: any = {
        where: founderFilters,
        take: batchSize,
        orderBy: { id: 'asc' },
        select: {
          id: true,
          dataQualityScore: true,
          startupLinks: {
            select: {
              startup: {
                select: { id: true, trendRank: true },
              },
            },
          },
        },
      }

      if (lastFounderId) {
        q.cursor = { id: lastFounderId }
        q.skip = 1
      }

      const batch = (await prisma.founder.findMany(q)) as unknown as FounderWithStartupRank[]
      if (batch.length === 0) break

      founderScores.push(...computeFounderScores(batch, startupRankMap))

      lastFounderId = batch[batch.length - 1]?.id
      if (batch.length < batchSize) break
    }

    const normalizedFounderScores = normalizeScores(founderScores)
    const sortedFounderScores = normalizedFounderScores.sort((a, b) => b.normalizedScore - a.normalizedScore)
    const founderUpdates = sortedFounderScores.map((item, index) => ({
      id: item.id,
      spotlightRank: index + 1,
      score: item.normalizedScore,
    }))

    // --- Products -------------------------------------------------------------
    const productFilters = { deletedAt: null }
    const productScores: { id: string; score: number }[] = []
    let lastProductId: string | undefined = undefined
    while (true) {
      const q: any = {
        where: productFilters,
        take: batchSize,
        orderBy: { id: 'asc' },
        select: { id: true, savesCount: true, likesCount: true, commentsCount: true },
      }

      if (lastProductId) {
        q.cursor = { id: lastProductId }
        q.skip = 1
      }

      const batch = (await prisma.product.findMany(q)) as ProductRankPayload[]
      if (batch.length === 0) break

      for (const product of batch) {
        productScores.push(scoreProduct(product))
      }

      lastProductId = batch[batch.length - 1]?.id
      if (batch.length < batchSize) break
    }

    const normalizedProductScores = normalizeScores(productScores)
    const sortedProductScores = normalizedProductScores.sort((a, b) => b.normalizedScore - a.normalizedScore)
    const productUpdates = sortedProductScores.map((item, index) => ({
      id: item.id,
      heatRank: index + 1,
      score: item.normalizedScore,
    }))

    const investorFilters = { publishedAt: { not: null }, status: { not: 'ARCHIVED' } }
    const investorScores: { id: string; score: number }[] = []
    let lastInvestorId: string | undefined = undefined
    while (true) {
      const q: any = {
        where: investorFilters,
        take: batchSize,
        orderBy: { id: 'asc' },
        select: {
          id: true,
          portfolioCount: true,
          fundingParticipations: {
            where: { fundingRound: { announcedAt: { gte: investorLeadCapitalWindow } } },
            select: {
              role: true,
              fundingRound: { select: { amountUsd: true, announcedAt: true } },
            },
          },
        },
      }

      if (lastInvestorId) {
        q.cursor = { id: lastInvestorId }
        q.skip = 1
      }

      const batch = (await prisma.investor.findMany(q)) as unknown as InvestorRankPayload[]
      if (batch.length === 0) break

      for (const investor of batch) {
        investorScores.push(scoreInvestor(investor, ninetyDaysAgo))
      }

      lastInvestorId = batch[batch.length - 1]?.id
      if (batch.length < batchSize) break
    }

    const normalizedInvestorScores = normalizeScores(investorScores)
    const sortedInvestorScores = normalizedInvestorScores.sort((a, b) => b.normalizedScore - a.normalizedScore)
    const investorUpdates = sortedInvestorScores.map((item, index) => ({
      id: item.id,
      topInvestorRank: index + 1,
      score: item.normalizedScore,
    }))

    const startupSnapshots = startupUpdates.map((item) => ({
      entityType: EntityType.STARTUP,
      entityId: item.id,
      score: item.score,
      rank: item.trendRank,
    }))

    const founderSnapshots = founderUpdates.map((item) => ({
      entityType: EntityType.FOUNDER,
      entityId: item.id,
      score: item.score,
      rank: item.spotlightRank,
    }))

    const productSnapshots = productUpdates.map((item) => ({
      entityType: EntityType.PRODUCT,
      entityId: item.id,
      score: item.score,
      rank: item.heatRank,
    }))

    const investorSnapshots = investorUpdates.map((item) => ({
      entityType: EntityType.INVESTOR,
      entityId: item.id,
      score: item.score,
      rank: item.topInvestorRank,
    }))

    const runStart = Date.now()
    const planned = {
      startups: startupUpdates.length,
      founders: founderUpdates.length,
      products: productUpdates.length,
      investors: investorUpdates.length,
    }

    console.info('[Cron][Ranking] Planned updates', planned)

    const failures: { entity: string; error: unknown }[] = []

    // START: startups
    if (planned.startups > 0) {
      const t0 = Date.now()
      try {
        const startupIds = startupUpdates.map((item) => item.id)
        const startupRanks = startupUpdates.map((item) => item.trendRank)

        const txnResults: any = await prisma.$transaction([
          prisma.$executeRaw`
            UPDATE "Startup" AS s
            SET "trendRank" = data.rank, "lastRankedAt" = ${now}
            FROM (
              SELECT * FROM unnest(${startupIds}::text[], ${startupRanks}::int[]) AS t(id, rank)
            ) AS data
            WHERE s.id = data.id
          `,
          prisma.rankSnapshot.createMany({ data: startupSnapshots }),
        ])

        const snapRes = Array.isArray(txnResults) ? txnResults[txnResults.length - 1] : txnResults
        const createdSnapshots = snapRes?.count ?? startupSnapshots.length
        const duration = Date.now() - t0
        console.info('[Cron][Ranking][Startup] Applied', planned.startups, 'updates in', duration, 'ms; snapshots created:', createdSnapshots)
      } catch (err) {
        failures.push({ entity: 'startup', error: err })
        console.error('[Cron][Ranking][Startup] Failed to apply updates:', err)
      }
    }

    if (planned.founders > 0) {
      const t0 = Date.now()
      try {
        const founderIds = founderUpdates.map((item) => item.id)
        const founderRanks = founderUpdates.map((item) => item.spotlightRank)

        const txnResults: any = await prisma.$transaction([
          prisma.$executeRaw`
            UPDATE "founders" AS f
            SET "spotlightRank" = data.rank, "lastRankedAt" = ${now}
            FROM (
              SELECT * FROM unnest(${founderIds}::text[], ${founderRanks}::int[]) AS t(id, rank)
            ) AS data
            WHERE f.id = data.id
          `,
          prisma.rankSnapshot.createMany({ data: founderSnapshots }),
        ])

        const snapRes = Array.isArray(txnResults) ? txnResults[txnResults.length - 1] : txnResults
        const createdSnapshots = snapRes?.count ?? founderSnapshots.length
        const duration = Date.now() - t0
        console.info('[Cron][Ranking][Founder] Applied', planned.founders, 'updates in', duration, 'ms; snapshots created:', createdSnapshots)
      } catch (err) {
        failures.push({ entity: 'founder', error: err })
        console.error('[Cron][Ranking][Founder] Failed to apply updates:', err)
      }
    }

    if (planned.products > 0) {
      const t0 = Date.now()
      try {
        const productIds = productUpdates.map((item) => item.id)
        const productRanks = productUpdates.map((item) => item.heatRank)

        const txnResults: any = await prisma.$transaction([
          prisma.$executeRaw`
            UPDATE "products" AS p
            SET "heatRank" = data.rank, "lastRankedAt" = ${now}
            FROM (
              SELECT * FROM unnest(${productIds}::text[], ${productRanks}::int[]) AS t(id, rank)
            ) AS data
            WHERE p.id = data.id
          `,
          prisma.rankSnapshot.createMany({ data: productSnapshots }),
        ])

        const snapRes = Array.isArray(txnResults) ? txnResults[txnResults.length - 1] : txnResults
        const createdSnapshots = snapRes?.count ?? productSnapshots.length
        const duration = Date.now() - t0
        console.info('[Cron][Ranking][Product] Applied', planned.products, 'updates in', duration, 'ms; snapshots created:', createdSnapshots)
      } catch (err) {
        failures.push({ entity: 'product', error: err })
        console.error('[Cron][Ranking][Product] Failed to apply updates:', err)
      }
    }

    if (planned.investors > 0) {
      const t0 = Date.now()
      try {
        const investorIds = investorUpdates.map((item) => item.id)
        const investorRanks = investorUpdates.map((item) => item.topInvestorRank)

        const txnResults: any = await prisma.$transaction([
          prisma.$executeRaw`
            UPDATE "investors" AS i
            SET "topInvestorRank" = data.rank, "lastRankedAt" = ${now}
            FROM (
              SELECT * FROM unnest(${investorIds}::text[], ${investorRanks}::int[]) AS t(id, rank)
            ) AS data
            WHERE i.id = data.id
          `,
          prisma.rankSnapshot.createMany({ data: investorSnapshots }),
        ])

        const snapRes = Array.isArray(txnResults) ? txnResults[txnResults.length - 1] : txnResults
        const createdSnapshots = snapRes?.count ?? investorSnapshots.length
        const duration = Date.now() - t0
        console.info('[Cron][Ranking][Investor] Applied', planned.investors, 'updates in', duration, 'ms; snapshots created:', createdSnapshots)
      } catch (err) {
        failures.push({ entity: 'investor', error: err })
        console.error('[Cron][Ranking][Investor] Failed to apply updates:', err)
      }
    }

    const runDuration = Date.now() - runStart
    const totalSnapshots = startupSnapshots.length + founderSnapshots.length + productSnapshots.length + investorSnapshots.length
    const completedGroups = Object.entries(planned).filter(([, count]) => count > 0).length
    const successfulGroups = Object.entries(planned).filter(([entity, count]) => count > 0 && !failures.some((failure) => failure.entity === entity)).length

    console.info('[Cron][Ranking] Completed run in', runDuration, 'ms; planned updates:', planned, 'total snapshots planned:', totalSnapshots, 'failures:', failures.length)
    if (failures.length > 0) {
      console.error('[Cron][Ranking] Partial failure summary', {
        completedGroups,
        successfulGroups,
        failures,
        note: 'Entity groups are updated independently; a failure in one group can leave other groups fresh while this group remains stale.',
      })
    }
  }
}