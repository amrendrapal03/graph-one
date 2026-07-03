import { EntityType, FundingParticipantRole, NewsEntityType } from '@prisma/client'

const MS_PER_DAY = 24 * 60 * 60 * 1000

const dampenScore = (value: number): number => Math.log1p(Math.max(0, value))

const normalizeScores = <T extends { score: number }>(items: T[]): Array<T & { normalizedScore: number }> => {
  const scores = items.map((item) => item.score)
  const minScore = Math.min(...scores)
  const maxScore = Math.max(...scores)

  if (maxScore <= minScore) {
    return items.map((item) => ({ ...item, normalizedScore: 50 }))
  }

  return items.map((item) => ({
    ...item,
    normalizedScore: ((item.score - minScore) / (maxScore - minScore)) * 100,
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
    startup: { trendRank: number | null } | null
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

export class RankingCronService {
  static async run(prisma: any): Promise<void> {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * MS_PER_DAY)
    const ninetyDaysAgo = new Date(now.getTime() - 90 * MS_PER_DAY)

    const startupMentions: StartupMentionGroup[] = await prisma.newsEntityLink.groupBy({
      by: ['entityId'],
      where: {
        entityType: NewsEntityType.STARTUP,
      },
      _count: {
        id: true,
      },
    })

    const startups: StartupWithRoundsJobs[] = await prisma.startup.findMany({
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
          select: {
            viewCount: true,
            applyClickCount: true,
          },
        },
      },
    })

    const founders: FounderWithStartupRank[] = await prisma.founder.findMany({
      select: {
        id: true,
        dataQualityScore: true,
        startupLinks: {
          select: {
            startup: {
              select: {
                trendRank: true,
              },
            },
          },
        },
      },
    })

    const products: ProductRankPayload[] = await prisma.product.findMany({
      select: {
        id: true,
        savesCount: true,
        likesCount: true,
        commentsCount: true,
      },
    })

    const investors: InvestorRankPayload[] = await prisma.investor.findMany({
      select: {
        id: true,
        portfolioCount: true,
        fundingParticipations: {
          select: {
            role: true,
            fundingRound: {
              select: {
                amountUsd: true,
                announcedAt: true,
              },
            },
          },
        },
      },
    })

    const startupMentionMap = new Map(startupMentions.map((item) => [item.entityId, item._count.id]))

    const startupScores = startups.map((startup) => {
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
    })

    const normalizedStartupScores = normalizeScores(startupScores)
    const sortedStartupScores = normalizedStartupScores.sort((a, b) => b.normalizedScore - a.normalizedScore)

    const startupUpdates = sortedStartupScores.map((item, index) => ({
      id: item.id,
      trendRank: index + 1,
      score: item.normalizedScore,
    }))

    const founderScores = founders.map((founder) => {
      const bestTrendRank = founder.startupLinks.reduce((max, link) => {
        const startupRank = link.startup?.trendRank ?? 0
        return Math.max(max, startupRank)
      }, 0)

      const trendScore = bestTrendRank > 0 ? 1 / bestTrendRank : 0
      const qualityScore = founder.dataQualityScore ?? 0
      const score = dampenScore(trendScore * 100) + dampenScore(qualityScore)

      return {
        id: founder.id,
        score,
      }
    })

    const normalizedFounderScores = normalizeScores(founderScores)
    const sortedFounderScores = normalizedFounderScores.sort((a, b) => b.normalizedScore - a.normalizedScore)
    const founderUpdates = sortedFounderScores.map((item, index) => ({
      id: item.id,
      spotlightRank: index + 1,
      score: item.normalizedScore,
    }))

    const productScores = products.map((product) => {
      const score =
        Math.sqrt(product.savesCount) * 4 +
        Math.sqrt(product.likesCount) * 3 +
        Math.sqrt(product.commentsCount) * 6
      return {
        id: product.id,
        score,
      }
    })

    const normalizedProductScores = normalizeScores(productScores)
    const sortedProductScores = normalizedProductScores.sort((a, b) => b.normalizedScore - a.normalizedScore)
    const productUpdates = sortedProductScores.map((item, index) => ({
      id: item.id,
      heatRank: index + 1,
      score: item.normalizedScore,
    }))

    const investorScores = investors.map((investor) => {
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
      const score = capitalScore + portfolioScore + recentScore
      return {
        id: investor.id,
        score,
      }
    })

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

    // Apply updates in per-entity transactions with error isolation so a failure
    // in one group does not roll back other groups.
    try {
      if (startupUpdates.length > 0) {
        await prisma.$transaction([
          ...startupUpdates.map((item) =>
            prisma.startup.update({
              where: { id: item.id },
              data: { trendRank: item.trendRank, lastRankedAt: now },
            }),
          ),
          prisma.rankSnapshot.createMany({ data: startupSnapshots }),
        ])
      }
    } catch (error) {
      console.error('[Cron][Ranking] Failed to apply startup ranking updates:', error)
    }

    try {
      if (founderUpdates.length > 0) {
        await prisma.$transaction([
          ...founderUpdates.map((item) =>
            prisma.founder.update({
              where: { id: item.id },
              data: { spotlightRank: item.spotlightRank, lastRankedAt: now },
            }),
          ),
          prisma.rankSnapshot.createMany({ data: founderSnapshots }),
        ])
      }
    } catch (error) {
      console.error('[Cron][Ranking] Failed to apply founder ranking updates:', error)
    }

    try {
      if (productUpdates.length > 0) {
        await prisma.$transaction([
          ...productUpdates.map((item) =>
            prisma.product.update({
              where: { id: item.id },
              data: { heatRank: item.heatRank, lastRankedAt: now },
            }),
          ),
          prisma.rankSnapshot.createMany({ data: productSnapshots }),
        ])
      }
    } catch (error) {
      console.error('[Cron][Ranking] Failed to apply product ranking updates:', error)
    }

    try {
      if (investorUpdates.length > 0) {
        await prisma.$transaction([
          ...investorUpdates.map((item) =>
            prisma.investor.update({
              where: { id: item.id },
              data: { topInvestorRank: item.topInvestorRank, lastRankedAt: now },
            }),
          ),
          prisma.rankSnapshot.createMany({ data: investorSnapshots }),
        ])
      }
    } catch (error) {
      console.error('[Cron][Ranking] Failed to apply investor ranking updates:', error)
    }
  }
}
