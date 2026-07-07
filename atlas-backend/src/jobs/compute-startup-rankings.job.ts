import {
  RankingComputationStatus,
  StartupRankingType,
  type Prisma,
  type PrismaClient,
} from '@prisma/client'
import { aggregateStartupSignals, loadPriorSnapshots } from './startup-discovery/aggregate.js'
import { daysAgoUtc, startOfUtcDay } from './startup-discovery/dates.js'
import {
  buildSyntheticSparkline,
  isEligibleBaseline,
  normalizeDisplayGrowthPct,
  passesEmergingGates,
  scoreEmerging,
  scoreFastestGrowing,
  scoreTrending,
  selectRankedStartups,
} from './startup-discovery/scoring.js'
import type {
  PriorSnapshotMetrics,
  ScoredStartup,
  StartupRankingsComputeResult,
  StartupSignals,
} from './startup-discovery/types.js'

const RANKING_LIMITS = {
  TRENDING: { minScore: 15, limit: 12, maxPerCategory: 2 },
  FASTEST_GROWING: { minScore: 10, limit: 12, maxPerCategory: 2 },
  EMERGING: { minScore: 20, limit: 8, maxPerCategory: 2 },
} as const

function hasGrowthMovement(signals: StartupSignals): boolean {
  return (
    signals.fundingUsd90d > 0
    || signals.newJobsCount7d > 0
    || signals.newsMentionCount30d > 0
  )
}

async function writeMetricSnapshots(
  prisma: PrismaClient,
  signalsList: StartupSignals[],
  snapshotDate: Date,
): Promise<number> {
  let written = 0

  for (const signals of signalsList) {
    await prisma.startupMetricSnapshot.upsert({
      where: {
        startupId_snapshotDate: {
          startupId: signals.startupId,
          snapshotDate,
        },
      },
      create: {
        startupId: signals.startupId,
        snapshotDate,
        totalFundingUsd: signals.totalFundingUsd,
        latestValuationUsd: signals.latestValuationUsd,
        activeJobCount: signals.activeJobCount,
        newJobsCount: signals.newJobsCount7d,
        newsMentionCount7d: signals.newsMentionCount7d,
        newsMentionCount30d: signals.newsMentionCount30d,
        newsUpvoteCount7d: signals.newsUpvoteCount7d,
        pageViewCount: signals.pageViewCount,
        pageViewCount7d: signals.pageViewCount7d,
        jobViewCount7d: signals.jobViewCount7d,
        jobApplyClickCount7d: signals.jobApplyClickCount7d,
        productLikesTotal: signals.productLikesTotal,
        productSavesTotal: signals.productSavesTotal,
        productCommentsTotal: signals.productCommentsTotal,
        bestProductTrendingRank: signals.bestProductTrendingRank,
        fundingUsd30d: signals.fundingUsd30d,
        fundingUsd90d: signals.fundingUsd90d,
        fundingUsdPrior90d: signals.fundingUsdPrior90d,
        fundingRoundCount30d: signals.fundingRoundCount30d,
        fundingRoundCount90d: signals.fundingRoundCount90d,
        tier1InvestorCount: signals.tier1InvestorCount,
        hasRecentLeadRound: signals.hasRecentLeadRound,
      },
      update: {
        totalFundingUsd: signals.totalFundingUsd,
        latestValuationUsd: signals.latestValuationUsd,
        activeJobCount: signals.activeJobCount,
        newJobsCount: signals.newJobsCount7d,
        newsMentionCount7d: signals.newsMentionCount7d,
        newsMentionCount30d: signals.newsMentionCount30d,
        newsUpvoteCount7d: signals.newsUpvoteCount7d,
        pageViewCount: signals.pageViewCount,
        pageViewCount7d: signals.pageViewCount7d,
        jobViewCount7d: signals.jobViewCount7d,
        jobApplyClickCount7d: signals.jobApplyClickCount7d,
        productLikesTotal: signals.productLikesTotal,
        productSavesTotal: signals.productSavesTotal,
        productCommentsTotal: signals.productCommentsTotal,
        bestProductTrendingRank: signals.bestProductTrendingRank,
        fundingUsd30d: signals.fundingUsd30d,
        fundingUsd90d: signals.fundingUsd90d,
        fundingUsdPrior90d: signals.fundingUsdPrior90d,
        fundingRoundCount30d: signals.fundingRoundCount30d,
        fundingRoundCount90d: signals.fundingRoundCount90d,
        tier1InvestorCount: signals.tier1InvestorCount,
        hasRecentLeadRound: signals.hasRecentLeadRound,
      },
    })
    written += 1
  }

  return written
}

async function persistRankings(
  prisma: PrismaClient,
  rankingType: StartupRankingType,
  ranked: ScoredStartup[],
  computationRunId: string,
  computedAt: Date,
): Promise<void> {
  const rankedIds = ranked.map((row) => row.startupId)

  await prisma.$transaction([
    prisma.startupRanking.deleteMany({
      where: {
        rankingType,
        ...(rankedIds.length > 0
          ? { startupId: { notIn: rankedIds } }
          : {}),
      },
    }),
    ...ranked.map((row, index) => {
      const rankingPayload: Prisma.StartupRankingUncheckedCreateInput = {
        startupId: row.startupId,
        rankingType,
        score: row.score,
        rank: index + 1,
        displayGrowthPct: row.displayGrowthPct ?? null,
        scoreBreakdownJson: row.breakdown,
        computationRunId,
        computedAt,
      }
      if (row.sparklineJson) {
        rankingPayload.sparklineJson = row.sparklineJson
      }

      return prisma.startupRanking.upsert({
        where: {
          startupId_rankingType: {
            startupId: row.startupId,
            rankingType,
          },
        },
        create: rankingPayload,
        update: {
          score: row.score,
          rank: index + 1,
          displayGrowthPct: row.displayGrowthPct ?? null,
          scoreBreakdownJson: row.breakdown,
          computationRunId,
          computedAt,
          ...(row.sparklineJson ? { sparklineJson: row.sparklineJson } : {}),
        },
      })
    }),
  ])
}

/**
 * Daily startup discovery rankings job.
 *
 * Storage: Postgres (StartupMetricSnapshot + StartupRanking tables).
 * KV was not chosen because scoring joins funding, jobs, news, and products
 * and requires 90-day snapshot comparison — relational data fits Postgres.
 */
export async function computeStartupRankings(
  prisma: PrismaClient,
  now = new Date(),
): Promise<StartupRankingsComputeResult> {
  const startedAt = Date.now()
  const snapshotDate = startOfUtcDay(now)
  const priorSnapshotDate = daysAgoUtc(90, now)

  const run = await prisma.rankingComputationRun.create({
    data: {
      status: RankingComputationStatus.RUNNING,
      snapshotDate,
      startedAt: new Date(startedAt),
    },
  })

  try {
    const allSignals = await aggregateStartupSignals(prisma, now)
    const eligibleSignals = allSignals.filter((signals) => isEligibleBaseline(signals, now))
    const startupIds = eligibleSignals.map((s) => s.startupId)

    const snapshotsWritten = await writeMetricSnapshots(prisma, eligibleSignals, snapshotDate)

    const priorSnapshots = await loadPriorSnapshots(
      prisma,
      priorSnapshotDate,
      startupIds,
    )

    for (const signals of eligibleSignals) {
      await prisma.startup.update({
        where: { id: signals.startupId },
        data: {
          pageViewCount7d: signals.pageViewCount7d,
          pageViewCount30d: signals.pageViewCount30d,
          discoveryScoresComputedAt: new Date(),
        },
      })
    }

    const trendingCandidates: ScoredStartup[] = []
    const growthCandidates: ScoredStartup[] = []
    const emergingCandidates: ScoredStartup[] = []

    for (const signals of eligibleSignals) {
      const trending = scoreTrending(signals, now)
      trendingCandidates.push({
        startupId: signals.startupId,
        primaryCategoryId: signals.primaryCategoryId,
        score: trending.score,
        breakdown: trending.breakdown,
      })

      if (!hasGrowthMovement(signals)) continue

      const prior: PriorSnapshotMetrics | null =
        priorSnapshots.get(signals.startupId) ?? null
      const growth = scoreFastestGrowing(signals, prior, now)
      growthCandidates.push({
        startupId: signals.startupId,
        primaryCategoryId: signals.primaryCategoryId,
        score: growth.score,
        breakdown: growth.breakdown,
        sparklineJson: buildSyntheticSparkline(growth.score),
        ...(growth.displayGrowthPct !== undefined
          ? { displayGrowthPct: growth.displayGrowthPct }
          : {}),
      })

      if (!passesEmergingGates(signals, now)) continue
      const emerging = scoreEmerging(signals, now)
      emergingCandidates.push({
        startupId: signals.startupId,
        primaryCategoryId: signals.primaryCategoryId,
        score: emerging.score,
        breakdown: emerging.breakdown,
      })
    }

    const maxGrowthScore = growthCandidates.reduce(
      (max, row) => Math.max(max, row.score),
      0,
    )
    for (const row of growthCandidates) {
      const prior = priorSnapshots.get(row.startupId)
      row.displayGrowthPct = normalizeDisplayGrowthPct(
        row.score,
        maxGrowthScore,
        prior?.growthScore ?? null,
      )
      row.breakdown.display_growth_pct = row.displayGrowthPct ?? 0
    }

    const trendingRanked = selectRankedStartups(
      trendingCandidates,
      RANKING_LIMITS.TRENDING,
    )
    const growthRanked = selectRankedStartups(
      growthCandidates,
      RANKING_LIMITS.FASTEST_GROWING,
    )

    const trendingTopIds = new Set(trendingRanked.slice(0, 6).map((r) => r.startupId))
    const emergingFiltered = emergingCandidates.filter(
      (row) => !trendingTopIds.has(row.startupId),
    )
    const emergingRanked = selectRankedStartups(
      emergingFiltered,
      RANKING_LIMITS.EMERGING,
    )

    const computedAt = new Date()

    await persistRankings(
      prisma,
      StartupRankingType.TRENDING,
      trendingRanked,
      run.id,
      computedAt,
    )
    await persistRankings(
      prisma,
      StartupRankingType.FASTEST_GROWING,
      growthRanked,
      run.id,
      computedAt,
    )
    await persistRankings(
      prisma,
      StartupRankingType.EMERGING,
      emergingRanked,
      run.id,
      computedAt,
    )

    const durationMs = Date.now() - startedAt

    await prisma.rankingComputationRun.update({
      where: { id: run.id },
      data: {
        status: RankingComputationStatus.COMPLETED,
        finishedAt: new Date(),
        statsJson: {
          snapshots_written: snapshotsWritten,
          total_startups_scored: eligibleSignals.length,
          trending_count: trendingRanked.length,
          fastest_growing_count: growthRanked.length,
          emerging_count: emergingRanked.length,
          prior_snapshot_date: priorSnapshotDate.toISOString().slice(0, 10),
          duration_ms: durationMs,
        },
      },
    })

    return {
      computation_run_id: run.id,
      snapshot_date: snapshotDate.toISOString().slice(0, 10),
      snapshots_written: snapshotsWritten,
      trending_count: trendingRanked.length,
      fastest_growing_count: growthRanked.length,
      emerging_count: emergingRanked.length,
      total_startups_scored: eligibleSignals.length,
      computed_at: computedAt.toISOString(),
      duration_ms: durationMs,
    }
  } catch (error) {
    await prisma.rankingComputationRun.update({
      where: { id: run.id },
      data: {
        status: RankingComputationStatus.FAILED,
        finishedAt: new Date(),
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
      },
    })
    throw error
  }
}
