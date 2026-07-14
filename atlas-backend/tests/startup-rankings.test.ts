import { describe, expect, it } from 'vitest'
import {
  buildSyntheticSparkline,
  isEarlyStage,
  isLateStage,
  normalizeDisplayGrowthPct,
  passesEmergingGates,
  scoreEmerging,
  scoreFastestGrowing,
  scoreTrending,
  selectRankedStartups,
} from '../src/jobs/startup-discovery/scoring.js'
import type { PriorSnapshotMetrics, ScoredStartup, StartupSignals } from '../src/jobs/startup-discovery/types.js'

const NOW = new Date('2026-06-28T12:00:00.000Z')

function baseSignals(overrides: Partial<StartupSignals> = {}): StartupSignals {
  return {
    startupId: 'startup-1',
    status: 'ACTIVE',
    primaryCategoryId: 'cat-1',
    stage: 'seed',
    companyStage: null,
    foundedYear: 2024,
    totalFundingUsd: 5_000_000,
    latestValuationUsd: 20_000_000,
    publishedAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-06-20T00:00:00.000Z'),
    lastVerifiedAt: new Date('2026-06-20T00:00:00.000Z'),
    newsMentionCount7d: 0,
    newsMentionCount30d: 0,
    newsMentionCountPrior30d: 0,
    newsUpvoteCount7d: 0,
    activeJobCount: 0,
    newJobsCount7d: 0,
    jobViewCount7d: 0,
    jobApplyClickCount7d: 0,
    productLikesTotal: 0,
    productSavesTotal: 0,
    productCommentsTotal: 0,
    bestProductTrendingRank: null,
    newestProductLaunch: null,
    fundingUsd30d: 0,
    fundingUsd90d: 0,
    fundingUsdPrior90d: 0,
    fundingRoundCount30d: 0,
    fundingRoundCount90d: 0,
    latestRoundType: 'SEED',
    hasRecentLeadRound: false,
    tier1InvestorCount: 0,
    firstFundingAt: null,
    firstNewsMentionAt: null,
    pageViewCount: 0,
    pageViewCount7d: 0,
    pageViewCount30d: 0,
    ...overrides,
  }
}

describe('scoreTrending', () => {
  it('rewards recent funding and news burst', () => {
    const result = scoreTrending(
      baseSignals({
        fundingUsd30d: 10_000_000,
        fundingRoundCount30d: 1,
        hasRecentLeadRound: true,
        newsMentionCount7d: 3,
        newsUpvoteCount7d: 20,
        newJobsCount7d: 2,
      }),
      NOW,
    )

    expect(result.score).toBeGreaterThanOrEqual(15)
    expect(result.breakdown.news_burst).toBeGreaterThan(0)
    expect(result.breakdown.funding_recency).toBeGreaterThan(0)
  })
})

describe('scoreFastestGrowing', () => {
  it('uses prior snapshot for velocity comparison', () => {
    const prior: PriorSnapshotMetrics = {
      fundingUsd90d: 1_000_000,
      activeJobCount: 2,
      newsMentionCount30d: 1,
      growthScore: 40,
    }

    const result = scoreFastestGrowing(
      baseSignals({
        fundingUsd90d: 5_000_000,
        fundingUsdPrior90d: 500_000,
        activeJobCount: 8,
        newJobsCount7d: 3,
        newsMentionCount30d: 4,
        newsMentionCountPrior30d: 1,
        latestValuationUsd: 50_000_000,
        fundingRoundCount90d: 1,
      }),
      prior,
      NOW,
    )

    expect(result.score).toBeGreaterThan(0)
    expect(result.breakdown.prior_active_jobs).toBe(2)
    expect(result.displayGrowthPct).toBeDefined()
  })

  it('applies late-stage penalty', () => {
    const withoutPenalty = scoreFastestGrowing(
      baseSignals({ fundingUsd90d: 2_000_000, latestValuationUsd: 100_000_000 }),
      null,
      NOW,
    )
    const withPenalty = scoreFastestGrowing(
      baseSignals({
        fundingUsd90d: 2_000_000,
        latestValuationUsd: 2_000_000_000,
        latestRoundType: 'SERIES_D',
      }),
      null,
      NOW,
    )

    expect(withPenalty.score).toBeLessThan(withoutPenalty.score)
  })
})

describe('scoreEmerging', () => {
  it('passes gates for young early-stage startups', () => {
    const signals = baseSignals({
      foundedYear: 2025,
      stage: 'seed',
      latestRoundType: 'SEED',
      firstFundingAt: new Date('2026-03-01T00:00:00.000Z'),
      tier1InvestorCount: 2,
      hasRecentLeadRound: true,
    })

    expect(passesEmergingGates(signals, NOW)).toBe(true)
    const result = scoreEmerging(signals, NOW)
    expect(result.score).toBeGreaterThanOrEqual(20)
  })

  it('rejects unicorns', () => {
    expect(
      passesEmergingGates(
        baseSignals({ latestValuationUsd: 2_000_000_000 }),
        NOW,
      ),
    ).toBe(false)
  })
})

describe('selectRankedStartups', () => {
  it('enforces per-category cap', () => {
    const candidates: ScoredStartup[] = [
      { startupId: 'a', primaryCategoryId: 'cat-1', score: 90, breakdown: {} },
      { startupId: 'b', primaryCategoryId: 'cat-1', score: 80, breakdown: {} },
      { startupId: 'c', primaryCategoryId: 'cat-1', score: 70, breakdown: {} },
      { startupId: 'd', primaryCategoryId: 'cat-2', score: 60, breakdown: {} },
    ]

    const selected = selectRankedStartups(candidates, {
      minScore: 10,
      limit: 10,
      maxPerCategory: 2,
    })

    expect(selected).toHaveLength(3)
    expect(selected.filter((s) => s.primaryCategoryId === 'cat-1')).toHaveLength(2)
  })
})

describe('helpers', () => {
  it('detects early and late stage', () => {
    expect(isEarlyStage(baseSignals({ stage: 'seed' }))).toBe(true)
    expect(isLateStage(baseSignals({ latestValuationUsd: 1_500_000_000 }))).toBe(true)
  })

  it('builds sparkline with 10 points', () => {
    expect(buildSyntheticSparkline(80)).toHaveLength(10)
  })

  it('normalizes display growth percent', () => {
    expect(normalizeDisplayGrowthPct(80, 100, 40)).toBe(200)
    expect(normalizeDisplayGrowthPct(80, 100, null)).toBe(320)
  })
})
