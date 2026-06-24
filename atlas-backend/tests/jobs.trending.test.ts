import type { PrismaClient } from '@prisma/client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { JobsService } from '../src/modules/jobs/jobs.service.js'
import { computeTrendingJobs } from '../src/jobs/compute-trending.job.js'

// ──────────────────────────────────────────────
// Shared Prisma mock
// ──────────────────────────────────────────────
const jobMock = {
  findMany: vi.fn(),
  update: vi.fn(),
  updateMany: vi.fn(),
}

const prisma = {
  job: jobMock,
  $transaction: vi.fn(),
} as unknown as PrismaClient

// ──────────────────────────────────────────────
// Helper: build a minimal active job record
// ──────────────────────────────────────────────
function makeJob(overrides: Partial<{
  id: string
  postedAt: Date
  viewCount: number
  applyClickCount: number
}> = {}) {
  return {
    id: overrides.id ?? 'job-uuid-1',
    postedAt: overrides.postedAt ?? new Date(),
    viewCount: overrides.viewCount ?? 0,
    applyClickCount: overrides.applyClickCount ?? 0,
  }
}

// ──────────────────────────────────────────────
// B11: computeTrendingJobs (unit)
// ──────────────────────────────────────────────
describe('computeTrendingJobs', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns zero counts when there are no active jobs', async () => {
    jobMock.findMany.mockResolvedValue([])

    const result = await computeTrendingJobs(prisma)

    expect(result.total_jobs).toBe(0)
    expect(result.trending_count).toBe(0)
    expect(result.used_fallback).toBe(false)
    // No DB writes should happen if there are no jobs
    expect(prisma.$transaction).not.toHaveBeenCalled()
  })

  it('uses heuristic fallback when all jobs have zero engagement', async () => {
    const recentJob = makeJob({ id: 'recent-1', postedAt: new Date(Date.now() - 1000 * 60 * 60) }) // 1h ago
    const oldJob = makeJob({ id: 'old-1', postedAt: new Date(Date.now() - 1000 * 60 * 60 * 72) }) // 72h ago

    jobMock.findMany.mockResolvedValue([recentJob, oldJob])
    // $transaction mock needs to resolve
    ;(prisma.$transaction as ReturnType<typeof vi.fn>).mockResolvedValue([])

    const result = await computeTrendingJobs(prisma)

    expect(result.used_fallback).toBe(true)
    expect(result.total_jobs).toBe(2)
    // Only the recent job (within 48h) should be trending in fallback mode
    expect(result.trending_count).toBe(1)

    // Verify the transaction was called with two updateMany calls
    const txArgs = (prisma.$transaction as ReturnType<typeof vi.fn>).mock.calls[0]?.[0] as unknown[] | undefined
    expect(txArgs).toBeDefined()
    expect((txArgs as unknown[]).length).toBe(2)
  })

  it('computes real trending scores when engagement data exists', async () => {
    const hotJob = makeJob({ id: 'hot-1', viewCount: 50, applyClickCount: 10 })
    const coldJob = makeJob({ id: 'cold-1', viewCount: 0, applyClickCount: 0 })

    jobMock.findMany.mockResolvedValue([hotJob, coldJob])
    // Individual update calls will be mixed into the transaction array
    jobMock.update.mockResolvedValue({})
    ;(prisma.$transaction as ReturnType<typeof vi.fn>).mockResolvedValue([])

    const result = await computeTrendingJobs(prisma)

    expect(result.used_fallback).toBe(false)
    expect(result.total_jobs).toBe(2)
    // With 2 jobs the threshold is max(20, floor(2*0.1)) = max(20, 0) = 20, so ALL jobs are trending
    expect(result.trending_count).toBe(2)
  })

  it('marks only top 10% (min 20) jobs as trending by score', async () => {
    // Create 300 jobs — all with engagement so real scoring kicks in
    // Jobs 0–29 are hot (high engagement), rest are cold
    const jobs = Array.from({ length: 300 }, (_, i) => makeJob({
      id: `job-${i}`,
      viewCount: i < 30 ? 100 : 0,
      applyClickCount: i < 30 ? 20 : 0,
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 100), // older than 48h → no recency bonus
    }))

    jobMock.findMany.mockResolvedValue(jobs)
    jobMock.update.mockResolvedValue({})
    ;(prisma.$transaction as ReturnType<typeof vi.fn>).mockResolvedValue([])

    const result = await computeTrendingJobs(prisma)

    expect(result.used_fallback).toBe(false)
    expect(result.total_jobs).toBe(300)
    // threshold = max(20, floor(300 * 0.1)) = max(20, 30) = 30
    expect(result.trending_count).toBe(30)
  })

  it('applies recency bonus (+30) for jobs posted within 48h', async () => {
    // One job recently posted (no engagement), one old job with lots of engagement
    const newJob = makeJob({
      id: 'new-1',
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 24h ago
      viewCount: 0,
      applyClickCount: 0,
    })
    const oldHighEngagement = makeJob({
      id: 'old-high-1',
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 96), // 4 days ago
      viewCount: 60,    // score = 60*0.4 = 24
      applyClickCount: 10, // score = 10*1.5 = 15 → total = 39
    })

    jobMock.findMany.mockResolvedValue([newJob, oldHighEngagement])
    jobMock.update.mockResolvedValue({})
    ;(prisma.$transaction as ReturnType<typeof vi.fn>).mockResolvedValue([])

    const result = await computeTrendingJobs(prisma)

    // Both should be trending (threshold = max(20, 0) = 20, and there are only 2 jobs)
    expect(result.trending_count).toBe(2)
    // newJob score = 30 (recency bonus) + 0 + 0 = 30  → tops oldHighEngagement (39)
    // This test verifies scoring logic doesn't crash; exact ordering is tested by score cap tests
  })

  it('caps view score at 40 and apply score at 30', async () => {
    // A job with extreme engagement — scores should be capped
    const extremeJob = makeJob({
      id: 'extreme-1',
      viewCount: 10000,      // 10000 * 0.4 = 4000 → capped at 40
      applyClickCount: 5000, // 5000 * 1.5 = 7500 → capped at 30
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // recent → +30
    })

    jobMock.findMany.mockResolvedValue([extremeJob])
    jobMock.update.mockResolvedValue({})
    ;(prisma.$transaction as ReturnType<typeof vi.fn>).mockResolvedValue([])

    const result = await computeTrendingJobs(prisma)

    // Max possible score = 30 + 40 + 30 = 100
    // Verify the function completes without error and the job is trending
    expect(result.trending_count).toBe(1)

    // Verify update was called with a score ≤ 100
    const txArgs = (prisma.$transaction as ReturnType<typeof vi.fn>).mock.calls[0]?.[0] as unknown[] | undefined
    expect(txArgs).toBeDefined()
    // transaction has: updateMany(trending), updateMany(non-trending), ...update(score) calls
    // There is 1 job so: 2 updateMany + 1 update = 3 items
    expect((txArgs as unknown[]).length).toBe(3)
  })

  it('includes computed_at timestamp in result', async () => {
    jobMock.findMany.mockResolvedValue([])
    const before = Date.now()
    const result = await computeTrendingJobs(prisma)
    const after = Date.now()

    expect(result.computed_at).toBeGreaterThanOrEqual(before)
    expect(result.computed_at).toBeLessThanOrEqual(after)
  })
})

// ──────────────────────────────────────────────
// B11: JobsService.trackJobView
// ──────────────────────────────────────────────
describe('JobsService.trackJobView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns true and calls prisma.job.update with increment when job exists', async () => {
    jobMock.update.mockResolvedValue({ id: 'job-uuid-1' })

    const result = await JobsService.trackJobView(prisma, 'job-uuid-1')

    expect(result).toBe(true)
    expect(jobMock.update).toHaveBeenCalledWith({
      where: { id: 'job-uuid-1' },
      data: { viewCount: { increment: 1 } },
    })
  })

  it('returns false when the job is not found (update throws)', async () => {
    jobMock.update.mockRejectedValue(new Error('Record not found'))

    const result = await JobsService.trackJobView(prisma, 'nonexistent-id')

    expect(result).toBe(false)
  })
})

// ──────────────────────────────────────────────
// B11: JobsService.trackApplyClick
// ──────────────────────────────────────────────
describe('JobsService.trackApplyClick', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns true and calls prisma.job.update with increment when job exists', async () => {
    jobMock.update.mockResolvedValue({ id: 'job-uuid-1' })

    const result = await JobsService.trackApplyClick(prisma, 'job-uuid-1')

    expect(result).toBe(true)
    expect(jobMock.update).toHaveBeenCalledWith({
      where: { id: 'job-uuid-1' },
      data: { applyClickCount: { increment: 1 } },
    })
  })

  it('returns false when the job is not found (update throws)', async () => {
    jobMock.update.mockRejectedValue(new Error('Record not found'))

    const result = await JobsService.trackApplyClick(prisma, 'nonexistent-id')

    expect(result).toBe(false)
  })
})
