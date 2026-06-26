import type { PrismaClient } from '@prisma/client'

/**
 * Result returned by computeTrendingJobs after a successful run.
 */
export interface TrendingComputeResult {
  /** Number of jobs marked is_trending = true */
  trending_count: number
  /** Total active jobs processed */
  total_jobs: number
  /** Unix timestamp (ms) when the computation ran */
  computed_at: number
  /** Whether the heuristic fallback was used instead of real engagement data */
  used_fallback: boolean
}

/**
 * Computes a trending score for every active job and updates is_trending flags
 * in a single database transaction (no N+1 queries).
 *
 * Scoring formula (max 100 pts):
 *   - Recency bonus: +30 if posted within the last 48 hours
 *   - View score:    view_count   × 0.4  (capped at 40)
 *   - Apply score:   apply_click_count × 1.5 (capped at 30)
 *
 * The top 10% of jobs (or top 20 — whichever is larger) by trending_score
 * receive is_trending = true. All other jobs receive is_trending = false.
 *
 * Heuristic fallback: If no job has any engagement data yet (all view_count
 * and apply_click_count are 0), falls back to marking jobs posted in the
 * last 48 hours with apply_click_count > 0 as trending.
 *
 * TODO: remove heuristic fallback once event tracking is live for 7+ days
 *
 * @param prisma - The Prisma Client instance (injected for testability)
 * @returns TrendingComputeResult describing the outcome
 */
export async function computeTrendingJobs(prisma: PrismaClient): Promise<TrendingComputeResult> {
  const now = Date.now()
  const fortyEightHoursAgo = new Date(now - 48 * 60 * 60 * 1000)

  // Fetch all active jobs — only the fields we need (not a full SELECT *)
  const jobs = await prisma.job.findMany({
    where: { status: 'ACTIVE' },
    select: {
      id: true,
      postedAt: true,
      viewCount: true,
      applyClickCount: true,
    },
  })

  if (jobs.length === 0) {
    return { trending_count: 0, total_jobs: 0, computed_at: now, used_fallback: false }
  }

  // Detect whether real engagement data exists yet
  const hasEngagementData = jobs.some(j => j.viewCount > 0 || j.applyClickCount > 0)

  let trendingIds: Set<string>
  let used_fallback = false

  if (!hasEngagementData) {
    // TODO: remove heuristic fallback once event tracking is live for 7+ days
    // Fallback: treat jobs posted in the last 48h as trending (they are "new")
    used_fallback = true
    trendingIds = new Set(
      jobs
        .filter(j => j.postedAt >= fortyEightHoursAgo)
        .map(j => j.id),
    )
  } else {
    // Score every job
    const scored = jobs.map(job => {
      const recencyBonus = job.postedAt >= fortyEightHoursAgo ? 30 : 0
      const viewScore = Math.min(job.viewCount * 0.4, 40)
      const applyScore = Math.min(job.applyClickCount * 1.5, 30)
      const trending_score = recencyBonus + viewScore + applyScore
      return { id: job.id, trending_score }
    })

    // Sort descending — top 10% or top 20 (whichever is larger)
    const sorted = scored.sort((a, b) => b.trending_score - a.trending_score)
    const trendingThreshold = Math.max(20, Math.floor(sorted.length * 0.1))
    trendingIds = new Set(sorted.slice(0, trendingThreshold).map(j => j.id))

    // Batch update trending_score for all jobs (no N+1)
    // We use a transaction containing the two bulk flag updates + individual score updates
    const trendingIdList = [...trendingIds]
    const nonTrendingIdList = jobs.map(j => j.id).filter(id => !trendingIds.has(id))

    await prisma.$transaction([
      // Mark trending jobs
      prisma.job.updateMany({
        where: { id: { in: trendingIdList } },
        data: { isTrending: true },
      }),
      // Clear flag for non-trending jobs
      prisma.job.updateMany({
        where: { id: { in: nonTrendingIdList } },
        data: { isTrending: false },
      }),
      // Write individual trending scores in the same transaction
      ...scored.map(j =>
        prisma.job.update({
          where: { id: j.id },
          data: { trendingScore: j.trending_score },
        }),
      ),
    ])

    return {
      trending_count: trendingIds.size,
      total_jobs: jobs.length,
      computed_at: now,
      used_fallback: false,
    }
  }

  // Fallback path — batch update flags only, no individual score writes
  const trendingIdList = [...trendingIds]
  const nonTrendingIdList = jobs.map(j => j.id).filter(id => !trendingIds.has(id))

  await prisma.$transaction([
    prisma.job.updateMany({
      where: { id: { in: trendingIdList } },
      data: { isTrending: true },
    }),
    prisma.job.updateMany({
      where: { id: { in: nonTrendingIdList } },
      data: { isTrending: false },
    }),
  ])

  return {
    trending_count: trendingIds.size,
    total_jobs: jobs.length,
    computed_at: now,
    used_fallback,
  }
}
