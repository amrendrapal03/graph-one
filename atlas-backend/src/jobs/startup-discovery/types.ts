import type { FundingRoundType, StartupRankingType } from '@prisma/client'

export interface StartupSignals {
  startupId: string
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

  newsMentionCount7d: number
  newsMentionCount30d: number
  newsMentionCountPrior30d: number
  newsUpvoteCount7d: number

  activeJobCount: number
  newJobsCount7d: number
  jobViewCount7d: number
  jobApplyClickCount7d: number

  productLikesTotal: number
  productSavesTotal: number
  productCommentsTotal: number
  bestProductTrendingRank: number | null
  newestProductLaunch: Date | null

  fundingUsd30d: number
  fundingUsd90d: number
  fundingUsdPrior90d: number
  fundingRoundCount30d: number
  fundingRoundCount90d: number
  latestRoundType: FundingRoundType | null
  hasRecentLeadRound: boolean
  tier1InvestorCount: number

  firstFundingAt: Date | null
  firstNewsMentionAt: Date | null

  pageViewCount: number
  pageViewCount7d: number
  pageViewCount30d: number
}

export interface PriorSnapshotMetrics {
  fundingUsd90d: number | null
  activeJobCount: number | null
  newsMentionCount30d: number | null
  growthScore: number | null
}

export interface ScoreBreakdown {
  [key: string]: number
}

export interface ScoredStartup {
  startupId: string
  primaryCategoryId: string | null
  score: number
  breakdown: ScoreBreakdown
  displayGrowthPct?: number
  sparklineJson?: number[]
}

export interface RankingSelectionConfig {
  rankingType: StartupRankingType
  minScore: number
  limit: number
  maxPerCategory: number
}

export interface StartupRankingsComputeResult {
  computation_run_id: string
  snapshot_date: string
  snapshots_written: number
  trending_count: number
  fastest_growing_count: number
  emerging_count: number
  total_startups_scored: number
  computed_at: string
  duration_ms: number
}
