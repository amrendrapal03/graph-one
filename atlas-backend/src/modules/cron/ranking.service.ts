import { EntityType, FundingParticipantRole, NewsEntityType } from '@prisma/client'

const MS_PER_DAY = 24 * 60 * 60 * 1000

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
        return sum + (Number(round.amountUsd) / 1_000_000) * decay
      }, 0)

      const mentionScore = (startupMentionMap.get(startup.id) ?? 0) * 5
      const engagementScore = startup.jobs.reduce(
        (sum, job) => sum + job.viewCount * 0.05 + job.applyClickCount * 1.0,
        0,
      )

      return {
        id: startup.id,
        score: fundingScore + mentionScore + engagementScore,
      }
    })

    const sortedStartupScores = startupScores.sort((a, b) => b.score - a.score)

    const startupUpdates = sortedStartupScores.map((item, index) => ({
      id: item.id,
      trendRank: index + 1,
      score: item.score,
    }))

    const founderScores = founders.map((founder) => {
      const bestTrendRank = founder.startupLinks.reduce((max, link) => {
        const startupRank = link.startup?.trendRank ?? 0
        return Math.max(max, startupRank)
      }, 0)

      const score = bestTrendRank * 2 + (founder.dataQualityScore ?? 0)

      return {
        id: founder.id,
        score,
      }
    })

    const sortedFounderScores = founderScores.sort((a, b) => b.score - a.score)
    const founderUpdates = sortedFounderScores.map((item, index) => ({
      id: item.id,
      spotlightRank: index + 1,
      score: item.score,
    }))

    const productScores = products.map((product) => {
      const score = product.savesCount * 1 + product.likesCount * 0.75 + product.commentsCount * 2
      return {
        id: product.id,
        score,
      }
    })

    const sortedProductScores = productScores.sort((a, b) => b.score - a.score)
    const productUpdates = sortedProductScores.map((item, index) => ({
      id: item.id,
      heatRank: index + 1,
      score: item.score,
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

      const score = investor.portfolioCount * 5 + leadCapital / 100_000_000 + recentRounds * 10
      return {
        id: investor.id,
        score,
      }
    })

    const sortedInvestorScores = investorScores.sort((a, b) => b.score - a.score)
    const investorUpdates = sortedInvestorScores.map((item, index) => ({
      id: item.id,
      topInvestorRank: index + 1,
      score: item.score,
    }))

    const snapshots = [
      ...startupUpdates.map((item) => ({
        entityType: EntityType.STARTUP,
        entityId: item.id,
        score: item.score,
        rank: item.trendRank,
      })),
      ...founderUpdates.map((item) => ({
        entityType: EntityType.FOUNDER,
        entityId: item.id,
        score: item.score,
        rank: item.spotlightRank,
      })),
      ...productUpdates.map((item) => ({
        entityType: EntityType.PRODUCT,
        entityId: item.id,
        score: item.score,
        rank: item.heatRank,
      })),
      ...investorUpdates.map((item) => ({
        entityType: EntityType.INVESTOR,
        entityId: item.id,
        score: item.score,
        rank: item.topInvestorRank,
      })),
    ]

    await prisma.$transaction([
      ...startupUpdates.map((item) =>
        prisma.startup.update({
          where: { id: item.id },
          data: {
            trendRank: item.trendRank,
            lastRankedAt: now,
          },
        }),
      ),
      ...founderUpdates.map((item) =>
        prisma.founder.update({
          where: { id: item.id },
          data: {
            spotlightRank: item.spotlightRank,
            lastRankedAt: now,
          },
        }),
      ),
      ...productUpdates.map((item) =>
        prisma.product.update({
          where: { id: item.id },
          data: {
            heatRank: item.heatRank,
            lastRankedAt: now,
          },
        }),
      ),
      ...investorUpdates.map((item) =>
        prisma.investor.update({
          where: { id: item.id },
          data: {
            topInvestorRank: item.topInvestorRank,
            lastRankedAt: now,
          },
        }),
      ),
      prisma.rankSnapshot.createMany({ data: snapshots }),
    ])
  }
}
