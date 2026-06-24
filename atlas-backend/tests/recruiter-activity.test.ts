import type { PrismaClient } from '@prisma/client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { JobsService } from '../src/modules/jobs/jobs.service.js'
import { updateRecruiterActivity } from '../src/modules/startups/startup.service.js'

// ──────────────────────────────────────────────
// Shared Prisma mock
// ──────────────────────────────────────────────
const jobMock = {
  findUnique: vi.fn(),
}

const fundingRoundMock = {
  count: vi.fn(),
  aggregate: vi.fn(),
  findMany: vi.fn(),
}

const startupMock = {
  update: vi.fn(),
}

const prisma = {
  job: jobMock,
  fundingRound: fundingRoundMock,
  startup: startupMock,
} as unknown as PrismaClient

// ──────────────────────────────────────────────
// Helper: build a minimal job mock with startup
// ──────────────────────────────────────────────
function makeJobWithStartup(recruiterLastActiveAt: Date | null) {
  return {
    id: 'job-uuid-b12',
    title: 'Software Engineer',
    slug: 'software-engineer-acme',
    description: '<p>Full job description.</p>',
    roleFamily: 'engineering',
    seniority: 'senior',
    isRemote: false,
    postedAt: new Date('2024-01-15T00:00:00Z'),
    expiresAt: new Date('2025-01-15T00:00:00Z'),
    startup: {
      id: 'startup-acme',
      slug: 'acme',
      name: 'Acme Corp',
      logoUrl: null,
      websiteUrl: 'https://acme.com',
      totalFundingUsd: null,
      companyStage: null,
      employeeRange: '50-200',
      status: 'ACTIVE',
      description: 'Acme makes everything.',
      tagline: 'Everything, everywhere.',
      employeeCount: 100,
      stage: 'growth',
      topInvestors: null,
      isActivelyHiring: true,
      recruiterLastActiveAt,
      hqLocation: { city: 'Austin', country: 'US' },
    },
    location: null,
    category: null,
  }
}

// ──────────────────────────────────────────────
// B12: recruiter_is_active computation in getJobBySlug
// ──────────────────────────────────────────────
describe('JobsService.getJobBySlug — B12: Recruiter Activity Signal', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Default: no funding rounds
    fundingRoundMock.count.mockResolvedValue(0)
    fundingRoundMock.findMany.mockResolvedValue([])
  })

  it('returns recruiter_is_active = true when recruiterLastActiveAt is within 14 days', async () => {
    const recentDate = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7) // 7 days ago
    jobMock.findUnique.mockResolvedValue(makeJobWithStartup(recentDate))

    const result = await JobsService.getJobBySlug(prisma, 'software-engineer-acme')

    expect(result).not.toBeNull()
    expect(result?.recruiter_is_active).toBe(true)
    expect(result?.startup?.recruiter_last_active_at).toBe(recentDate.toISOString())
  })

  it('returns recruiter_is_active = false when recruiterLastActiveAt is older than 14 days', async () => {
    const staleDate = new Date(Date.now() - 1000 * 60 * 60 * 24 * 20) // 20 days ago
    jobMock.findUnique.mockResolvedValue(makeJobWithStartup(staleDate))

    const result = await JobsService.getJobBySlug(prisma, 'software-engineer-acme')

    expect(result?.recruiter_is_active).toBe(false)
    expect(result?.startup?.recruiter_last_active_at).toBe(staleDate.toISOString())
  })

  it('returns recruiter_is_active = false when recruiterLastActiveAt is null', async () => {
    jobMock.findUnique.mockResolvedValue(makeJobWithStartup(null))

    const result = await JobsService.getJobBySlug(prisma, 'software-engineer-acme')

    expect(result?.recruiter_is_active).toBe(false)
    expect(result?.startup?.recruiter_last_active_at).toBeNull()
  })

  it('returns recruiter_is_active = false when startup is null', async () => {
    jobMock.findUnique.mockResolvedValue({
      id: 'job-uuid-b12-ns',
      title: 'Freelancer',
      slug: 'freelancer',
      description: 'Do stuff.',
      roleFamily: 'engineering',
      seniority: 'mid',
      isRemote: true,
      postedAt: new Date('2024-01-15T00:00:00Z'),
      expiresAt: new Date('2025-01-15T00:00:00Z'),
      startup: null,
      location: null,
      category: null,
    })

    const result = await JobsService.getJobBySlug(prisma, 'freelancer')

    expect(result?.recruiter_is_active).toBe(false)
  })

  it('returns recruiter_is_active = true exactly on the 14-day boundary (inclusive)', async () => {
    // Exactly 14 days ago minus 1 second — should still be active
    const boundaryDate = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000 + 1000)
    jobMock.findUnique.mockResolvedValue(makeJobWithStartup(boundaryDate))

    const result = await JobsService.getJobBySlug(prisma, 'software-engineer-acme')

    expect(result?.recruiter_is_active).toBe(true)
  })

  it('startup response includes recruiter_last_active_at as ISO string', async () => {
    const activeDate = new Date('2024-06-01T09:00:00.000Z')
    jobMock.findUnique.mockResolvedValue(makeJobWithStartup(activeDate))

    const result = await JobsService.getJobBySlug(prisma, 'software-engineer-acme')

    expect(result?.startup?.recruiter_last_active_at).toBe('2024-06-01T09:00:00.000Z')
  })
})

// ──────────────────────────────────────────────
// B12: updateRecruiterActivity service
// ──────────────────────────────────────────────
describe('updateRecruiterActivity', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('updates recruiterLastActiveAt with the provided ISO timestamp', async () => {
    const isoDate = '2024-01-10T09:00:00.000Z'
    const fakeStartup = {
      id: 'startup-acme',
      slug: 'acme',
      recruiterLastActiveAt: new Date(isoDate),
    }
    startupMock.update.mockResolvedValue(fakeStartup)

    const result = await updateRecruiterActivity(prisma, 'startup-acme', isoDate)

    expect(result).not.toBeNull()
    expect(startupMock.update).toHaveBeenCalledWith({
      where: { id: 'startup-acme' },
      data: { recruiterLastActiveAt: new Date(isoDate) },
    })
  })

  it('defaults to now when no last_active_at is provided', async () => {
    const before = new Date()
    startupMock.update.mockResolvedValue({ id: 'startup-acme', recruiterLastActiveAt: new Date() })

    await updateRecruiterActivity(prisma, 'startup-acme')
    const after = new Date()

    const call = startupMock.update.mock.calls[0]
    if (!call) throw new Error('startup.update was not called')
    const passedDate: Date = (call[0]?.data?.recruiterLastActiveAt) as Date
    expect(passedDate.getTime()).toBeGreaterThanOrEqual(before.getTime())
    expect(passedDate.getTime()).toBeLessThanOrEqual(after.getTime())
  })

  it('returns null when startup is not found (update throws)', async () => {
    startupMock.update.mockRejectedValue(new Error('Record not found'))

    const result = await updateRecruiterActivity(prisma, 'nonexistent-id')

    expect(result).toBeNull()
  })

  it('throws when last_active_at is an invalid date string', async () => {
    await expect(
      updateRecruiterActivity(prisma, 'startup-acme', 'not-a-date'),
    ).rejects.toThrow('Invalid last_active_at datetime string')

    expect(startupMock.update).not.toHaveBeenCalled()
  })
})
