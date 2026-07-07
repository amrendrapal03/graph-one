import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import {
  RankingComputationStatus,
  StartupRankingType,
  type PrismaClient,
} from '@prisma/client'
import { computeStartupRankings } from '../src/jobs/compute-startup-rankings.job.js'
import * as aggregateModule from '../src/jobs/startup-discovery/aggregate.js'
import type { StartupSignals } from '../src/jobs/startup-discovery/types.js'

const NOW = new Date('2026-06-28T12:00:00.000Z')

function makeSignals(overrides: Partial<StartupSignals> = {}): StartupSignals {
  return {
    startupId: 'startup-hot',
    status: 'ACTIVE',
    primaryCategoryId: 'cat-ai',
    stage: 'seed',
    companyStage: null,
    foundedYear: 2024,
    totalFundingUsd: 10_000_000,
    latestValuationUsd: 50_000_000,
    publishedAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-06-20T00:00:00.000Z'),
    lastVerifiedAt: new Date('2026-06-20T00:00:00.000Z'),
    newsMentionCount7d: 5,
    newsMentionCount30d: 8,
    newsMentionCountPrior30d: 2,
    newsUpvoteCount7d: 40,
    activeJobCount: 3,
    newJobsCount7d: 2,
    jobViewCount7d: 100,
    jobApplyClickCount7d: 20,
    productLikesTotal: 200,
    productSavesTotal: 50,
    productCommentsTotal: 10,
    bestProductTrendingRank: 3,
    newestProductLaunch: new Date('2026-05-01T00:00:00.000Z'),
    fundingUsd30d: 5_000_000,
    fundingUsd90d: 10_000_000,
    fundingUsdPrior90d: 2_000_000,
    fundingRoundCount30d: 1,
    fundingRoundCount90d: 1,
    latestRoundType: 'SEED',
    hasRecentLeadRound: true,
    tier1InvestorCount: 2,
    firstFundingAt: new Date('2026-03-01T00:00:00.000Z'),
    firstNewsMentionAt: new Date('2026-06-01T00:00:00.000Z'),
    pageViewCount: 12,
    pageViewCount7d: 300,
    pageViewCount30d: 900,
    ...overrides,
  }
}

describe('computeStartupRankings integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('writes snapshots, rankings, and updates startup page view rollups', async () => {
    const signals = [makeSignals()]
    const rankingUpserts: unknown[] = []
    const snapshotUpserts: unknown[] = []
    const startupUpdates: unknown[] = []

    const runId = 'run-test-1'

    const prisma = {
      $transaction: vi.fn(async (ops: Promise<unknown>[]) => {
        await Promise.all(ops)
      }),
      rankingComputationRun: {
        create: vi.fn(async () => ({ id: runId })),
        update: vi.fn(async () => ({})),
      },
      startupMetricSnapshot: {
        upsert: vi.fn(async (args: unknown) => {
          snapshotUpserts.push(args)
        }),
        findMany: vi.fn(async () => []),
      },
      startupRanking: {
        deleteMany: vi.fn(async () => ({ count: 0 })),
        upsert: vi.fn(async (args: unknown) => {
          rankingUpserts.push(args)
        }),
        findMany: vi.fn(async () => []),
      },
      startup: {
        update: vi.fn(async (args: unknown) => {
          startupUpdates.push(args)
        }),
      },
    } as unknown as PrismaClient

    vi.spyOn(aggregateModule, 'aggregateStartupSignals').mockResolvedValue(signals)
    vi.spyOn(aggregateModule, 'loadPriorSnapshots').mockResolvedValue(new Map())

    const result = await computeStartupRankings(prisma, NOW)

    expect(result.trending_count).toBeGreaterThan(0)
    expect(result.fastest_growing_count).toBeGreaterThan(0)
    expect(result.snapshots_written).toBe(1)
    expect(result.computation_run_id).toBe(runId)

    expect(snapshotUpserts).toHaveLength(1)
    expect(startupUpdates).toHaveLength(1)
    expect(startupUpdates[0]).toMatchObject({
      where: { id: 'startup-hot' },
      data: {
        pageViewCount7d: 300,
        pageViewCount30d: 900,
      },
    })

    const rankingTypes = rankingUpserts.map(
      (row: any) => row.create.rankingType,
    )
    expect(rankingTypes).toContain(StartupRankingType.TRENDING)
    expect(rankingTypes).toContain(StartupRankingType.FASTEST_GROWING)

    expect(prisma.rankingComputationRun.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: runId },
        data: expect.objectContaining({
          status: RankingComputationStatus.COMPLETED,
        }),
      }),
    )
  })

  it('persists emerging rankings when startup is outside trending top 6', async () => {
    const signals = [
      makeSignals({
        startupId: 'startup-emerging',
        newsMentionCount7d: 0,
        newsUpvoteCount7d: 0,
        fundingUsd30d: 0,
        fundingUsd90d: 0,
        fundingUsdPrior90d: 0,
        fundingRoundCount30d: 0,
        fundingRoundCount90d: 0,
        hasRecentLeadRound: false,
        newJobsCount7d: 0,
        jobViewCount7d: 0,
        jobApplyClickCount7d: 0,
        productLikesTotal: 60,
        productSavesTotal: 10,
        bestProductTrendingRank: null,
        firstFundingAt: new Date('2026-04-01T00:00:00.000Z'),
        newestProductLaunch: new Date('2026-05-15T00:00:00.000Z'),
        firstNewsMentionAt: new Date('2026-06-10T00:00:00.000Z'),
        pageViewCount7d: 0,
        pageViewCount30d: 0,
      }),
      ...Array.from({ length: 6 }, (_, index) =>
        makeSignals({
          startupId: `startup-trending-${index}`,
          newsMentionCount7d: 10 + index,
          fundingUsd30d: 20_000_000,
        }),
      ),
    ]

    const rankingUpserts: unknown[] = []

    const prisma = {
      $transaction: vi.fn(async (ops: Promise<unknown>[]) => {
        await Promise.all(ops)
      }),
      rankingComputationRun: {
        create: vi.fn(async () => ({ id: 'run-emerging' })),
        update: vi.fn(async () => ({})),
      },
      startupMetricSnapshot: {
        upsert: vi.fn(async () => {}),
        findMany: vi.fn(async () => []),
      },
      startupRanking: {
        deleteMany: vi.fn(async () => ({ count: 0 })),
        upsert: vi.fn(async (args: unknown) => {
          rankingUpserts.push(args)
        }),
        findMany: vi.fn(async () => []),
      },
      startup: {
        update: vi.fn(async () => {}),
      },
    } as unknown as PrismaClient

    vi.spyOn(aggregateModule, 'aggregateStartupSignals').mockResolvedValue(signals)
    vi.spyOn(aggregateModule, 'loadPriorSnapshots').mockResolvedValue(new Map())

    const result = await computeStartupRankings(prisma, NOW)

    expect(result.emerging_count).toBeGreaterThan(0)
    const rankingTypes = rankingUpserts.map((row: any) => row.create.rankingType)
    expect(rankingTypes).toContain(StartupRankingType.EMERGING)
  })
})
