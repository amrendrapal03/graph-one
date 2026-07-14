import type { FundingRoundType } from '@prisma/client'
import type { PriorSnapshotMetrics, ScoreBreakdown, ScoredStartup, StartupSignals } from './types.js'
import { daysSince } from './dates.js'

const EARLY_STAGE_TOKENS = new Set([
  'pre_seed', 'pre-seed', 'preseed', 'seed', 'series_a', 'series-a', 'seriesa',
])
const LATE_ROUND_TYPES = new Set<FundingRoundType>([
  'SERIES_C', 'SERIES_D', 'SERIES_E', 'SERIES_F', 'GROWTH', 'IPO',
])

function normalizeStageToken(value: string | null | undefined): string {
  return (value ?? '').toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_')
}

export function isEarlyStage(signals: StartupSignals): boolean {
  const stage = normalizeStageToken(signals.stage ?? signals.companyStage)
  if (EARLY_STAGE_TOKENS.has(stage)) return true
  if (signals.latestRoundType) {
    return ['PRE_SEED', 'SEED', 'SERIES_A'].includes(signals.latestRoundType)
  }
  return false
}

export function isLateStage(signals: StartupSignals): boolean {
  if ((signals.latestValuationUsd ?? 0) >= 1_000_000_000) return true
  const stage = normalizeStageToken(signals.stage ?? signals.companyStage)
  if (stage.includes('series_c') || stage.includes('series_d') || stage.includes('growth')) {
    return true
  }
  return signals.latestRoundType ? LATE_ROUND_TYPES.has(signals.latestRoundType) : false
}

export function isEligibleBaseline(signals: StartupSignals, now = new Date()): boolean {
  if (!signals.publishedAt) return false
  if (signals.status && signals.status !== 'ACTIVE') return false
  return true
}

function fundingRecencyScore(signals: StartupSignals, now = new Date()): number {
  const days = signals.fundingRoundCount30d > 0
    ? 7
  : signals.fundingUsd90d > 0
    ? 45
    : Number.POSITIVE_INFINITY

  if (signals.fundingUsd30d > 0) return 30
  if (signals.fundingRoundCount30d > 0) return 20
  if (signals.fundingUsd90d > 0) return 10
  if (days <= 90 && signals.fundingRoundCount90d > 0) return 10
  return 0
}

export function scoreTrending(signals: StartupSignals, now = new Date()): { score: number; breakdown: ScoreBreakdown } {
  const newsBurst = Math.min(
    30,
    signals.newsMentionCount7d * 6 + Math.log1p(signals.newsUpvoteCount7d) * 2,
  )

  let fundingRecency = fundingRecencyScore(signals, now)
  if (signals.hasRecentLeadRound && fundingRecency > 0) {
    fundingRecency = Math.min(25, fundingRecency + 5)
  }

  const hiringBurst = Math.min(
    20,
    signals.newJobsCount7d * 4 + signals.activeJobCount * 0.5,
  )

  const productRankBonus = signals.bestProductTrendingRank
    ? Math.max(0, 15 - signals.bestProductTrendingRank)
    : 0
  const productBuzz = Math.min(
    15,
    productRankBonus + Math.log1p(signals.productLikesTotal) * 0.5,
  )

  const platformInterest = Math.min(
    10,
    Math.log1p(signals.jobViewCount7d) * 2 + Math.log1p(signals.jobApplyClickCount7d) * 3,
  )

  let score = newsBurst + fundingRecency + hiringBurst + productBuzz + platformInterest

  const noEngagement =
    signals.newsMentionCount7d === 0
    && signals.jobViewCount7d === 0
    && signals.jobApplyClickCount7d === 0

  if (noEngagement && score < 15) {
    const fallback =
      (signals.fundingUsd30d > 0 ? 20 : 0)
      + (signals.newsMentionCount7d >= 2 ? 15 : 0)
      + (signals.newJobsCount7d >= 3 ? 15 : 0)
    score = Math.max(score, fallback)
  }

  return {
    score: Math.min(100, score),
    breakdown: {
      news_burst: newsBurst,
      funding_recency: fundingRecency,
      hiring_burst: hiringBurst,
      product_buzz: productBuzz,
      platform_interest: platformInterest,
    },
  }
}

export function scoreFastestGrowing(
  signals: StartupSignals,
  prior: PriorSnapshotMetrics | null,
  now = new Date(),
): { score: number; breakdown: ScoreBreakdown; displayGrowthPct?: number } {
  const priorFunding90d = prior?.fundingUsd90d ?? 0
  const fundingRatio = signals.fundingUsd90d / Math.max(signals.fundingUsdPrior90d, 1)
  const fundingVelocity = priorFunding90d > 0
    ? Math.min(35, fundingRatio * 20)
    : Math.min(35, Math.log1p(signals.fundingUsd90d) * 3)

  const priorJobs = prior?.activeJobCount ?? 0
  const hiringRatio = priorJobs > 0
    ? signals.activeJobCount / priorJobs
    : signals.activeJobCount
  const hiringVelocity = priorJobs > 0
    ? Math.min(25, signals.newJobsCount7d * 3 + hiringRatio * 10)
    : Math.min(25, signals.newJobsCount7d * 4 + signals.activeJobCount * 0.3)

  const priorNews = signals.newsMentionCountPrior30d
  const newsRatio = priorNews > 0
    ? signals.newsMentionCount30d / priorNews
    : signals.newsMentionCount30d
  const newsVelocity = priorNews > 0
    ? Math.min(15, newsRatio * 8)
    : Math.min(15, signals.newsMentionCount30d * 2)

  const newestLaunchDays = daysSince(signals.newestProductLaunch, now)
  const productMomentum = Math.min(
    15,
    Math.log1p(signals.productLikesTotal + signals.productSavesTotal) * 2
      + (newestLaunchDays <= 180 ? 5 : 0),
  )

  let valuationSignal = 0
  if (signals.latestValuationUsd && signals.fundingRoundCount90d >= 1) {
    valuationSignal = 10
  } else if (signals.fundingUsd30d > 0) {
    valuationSignal = 5
  }

  const breakdown: ScoreBreakdown = {
    funding_velocity: fundingVelocity,
    hiring_velocity: hiringVelocity,
    news_velocity: newsVelocity,
    product_momentum: productMomentum,
    valuation_signal: valuationSignal,
    prior_funding_usd_90d: priorFunding90d,
    prior_active_jobs: priorJobs,
    prior_news_mentions_30d: priorNews,
  }

  let score =
    fundingVelocity + hiringVelocity + newsVelocity + productMomentum + valuationSignal

  if (isLateStage(signals)) {
    score *= 0.7
    breakdown.late_stage_penalty = score * (1 / 0.7 - 1)
  }

  const priorGrowth = prior?.growthScore ?? null
  const result: { score: number; breakdown: ScoreBreakdown; displayGrowthPct?: number } = {
    score: Math.min(100, score),
    breakdown,
  }

  if (priorGrowth !== null && priorGrowth > 0) {
    result.displayGrowthPct = Math.round(
      Math.min(500, Math.max(50, (score / priorGrowth) * 100)),
    )
  }

  return result
}

export function passesEmergingGates(signals: StartupSignals, now = new Date()): boolean {
  if (isLateStage(signals)) return false
  if ((signals.totalFundingUsd ?? 0) >= 200_000_000) return false
  if ((signals.latestValuationUsd ?? 0) >= 1_000_000_000) return false

  const currentYear = now.getUTCFullYear()
  const youngEnough =
    isEarlyStage(signals)
    || (signals.foundedYear !== null && signals.foundedYear >= currentYear - 4)
    || daysSince(signals.publishedAt, now) <= 365

  if (!youngEnough) return false

  const olderThanFiveYears =
    signals.foundedYear !== null && signals.foundedYear < currentYear - 5

  if (olderThanFiveYears) {
    const d365 = 365
    const recentFunding =
      signals.fundingUsd90d > 0
      || (signals.firstFundingAt !== null && daysSince(signals.firstFundingAt, now) <= d365)
    const recentProduct =
      signals.newestProductLaunch !== null
      && daysSince(signals.newestProductLaunch, now) <= d365
    const recentNews =
      signals.firstNewsMentionAt !== null
      && daysSince(signals.firstNewsMentionAt, now) <= d365
    const recentHiring = signals.newJobsCount7d > 0

    if (!recentFunding && !recentProduct && !recentNews && !recentHiring) {
      return false
    }
  }

  return true
}

export function scoreEmerging(signals: StartupSignals, now = new Date()): { score: number; breakdown: ScoreBreakdown } {
  const round = signals.latestRoundType
  let earlyStageFit = 0
  if (round === 'PRE_SEED' || round === 'SEED') earlyStageFit = 25
  else if (round === 'SERIES_A') earlyStageFit = 18
  else if (round === 'SERIES_B') earlyStageFit = 10
  else if (isEarlyStage(signals)) earlyStageFit = 18

  let firstSignalBonus = 0
  if (signals.firstFundingAt && daysSince(signals.firstFundingAt, now) <= 365) {
    firstSignalBonus += 10
  }
  if (signals.newestProductLaunch && daysSince(signals.newestProductLaunch, now) <= 365) {
    firstSignalBonus += 10
  }
  if (signals.firstNewsMentionAt && daysSince(signals.firstNewsMentionAt, now) <= 30) {
    firstSignalBonus += 10
  }
  firstSignalBonus = Math.min(30, firstSignalBonus)

  const investorQuality = Math.min(
    20,
    signals.tier1InvestorCount * 5 + (signals.hasRecentLeadRound ? 5 : 0),
  )

  const launchDays = daysSince(signals.newestProductLaunch, now)
  let productNewness = 0
  if (launchDays <= 180) productNewness = 15
  else if (launchDays <= 365) productNewness = 8
  if (signals.productLikesTotal + signals.productSavesTotal > 50) {
    productNewness = Math.min(15, productNewness + 5)
  }

  const freshnessDays = Math.min(
    daysSince(signals.lastVerifiedAt, now),
    daysSince(signals.updatedAt, now),
  )
  let freshness = 0
  if (freshnessDays <= 30) freshness = 10
  else if (freshnessDays <= 90) freshness = 5

  const score = earlyStageFit + firstSignalBonus + investorQuality + productNewness + freshness

  return {
    score: Math.min(100, score),
    breakdown: {
      early_stage_fit: earlyStageFit,
      first_signal_bonus: firstSignalBonus,
      investor_quality: investorQuality,
      product_newness: productNewness,
      freshness,
    },
  }
}

export function buildSyntheticSparkline(score: number): number[] {
  const base = Math.max(10, Math.min(90, score))
  return Array.from({ length: 10 }, (_, i) =>
    Math.round(base * (0.55 + (i / 9) * 0.45)),
  )
}

export function selectRankedStartups(
  candidates: ScoredStartup[],
  config: { minScore: number; limit: number; maxPerCategory: number },
): ScoredStartup[] {
  const sorted = [...candidates]
    .filter((c) => c.score >= config.minScore)
    .sort((a, b) => b.score - a.score)

  const categoryCounts = new Map<string, number>()
  const selected: ScoredStartup[] = []

  for (const candidate of sorted) {
    const cat = candidate.primaryCategoryId ?? '__none__'
    const count = categoryCounts.get(cat) ?? 0
    if (count >= config.maxPerCategory) continue
    selected.push(candidate)
    categoryCounts.set(cat, count + 1)
    if (selected.length >= config.limit) break
  }

  return selected
}

export function normalizeDisplayGrowthPct(
  score: number,
  maxScoreInCohort: number,
  priorGrowthScore: number | null,
): number {
  if (priorGrowthScore !== null && priorGrowthScore > 0) {
    return Math.round(Math.min(500, Math.max(50, (score / priorGrowthScore) * 100)))
  }
  if (maxScoreInCohort <= 0) return 50
  return Math.round(Math.min(500, Math.max(50, (score / maxScoreInCohort) * 400)))
}
