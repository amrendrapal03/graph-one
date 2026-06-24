import type { PrismaClient } from '@prisma/client'
import { Hono } from 'hono'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { jobsApp } from '../src/modules/jobs/jobs.routes.js'

const jobMock = {
  findUnique: vi.fn(),
  findMany: vi.fn(),
}

const mockPrisma = { job: jobMock } as unknown as PrismaClient

function buildTestApp() {
  const app = new Hono<{
    Bindings: {}
    Variables: { prisma: PrismaClient }
  }>()

  app.use('*', async (c, next) => {
    c.set('prisma', mockPrisma)
    await next()
  })

  app.route('/api/v1/jobs', jobsApp)
  return app
}

describe('Similar Jobs API (GET /api/v1/jobs/:jobId/similar)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns 400 if jobId is not a valid UUID', async () => {
    const app = buildTestApp()

    const response = await app.request('/api/v1/jobs/invalid-uuid/similar')

    expect(response.status).toBe(400)
    const body = await response.json()
    expect(body).toEqual({
      error: 'jobId must be a valid UUID',
      code: 'INVALID_UUID',
    })
    expect(jobMock.findUnique).not.toHaveBeenCalled()
  })

  it('returns 400 if limit query param is out of bounds (1-10)', async () => {
    const app = buildTestApp()

    const res1 = await app.request('/api/v1/jobs/11111111-1111-1111-1111-111111111111/similar?limit=0')
    expect(res1.status).toBe(400)
    expect(await res1.json()).toEqual({
      error: 'limit must be integer between 1 and 10',
      code: 'INVALID_LIMIT',
    })

    const res2 = await app.request('/api/v1/jobs/11111111-1111-1111-1111-111111111111/similar?limit=11')
    expect(res2.status).toBe(400)

    const res3 = await app.request('/api/v1/jobs/11111111-1111-1111-1111-111111111111/similar?limit=abc')
    expect(res3.status).toBe(400)
  })

  it('returns 404 if target job does not exist', async () => {
    const app = buildTestApp()
    jobMock.findUnique.mockResolvedValue(null)

    const response = await app.request('/api/v1/jobs/11111111-1111-1111-1111-111111111111/similar')

    expect(response.status).toBe(404)
    const body = await response.json()
    expect(body).toEqual({
      error: 'JOB_NOT_FOUND',
      code: 'JOB_NOT_FOUND',
    })
    expect(jobMock.findUnique).toHaveBeenCalledWith({
      where: { id: '11111111-1111-1111-1111-111111111111' },
      select: { id: true, roleFamily: true, startupId: true },
    })
  })

  it('returns similar jobs sorted by match priority and postedAt descending', async () => {
    const app = buildTestApp()

    const targetJob = {
      id: '11111111-1111-1111-1111-111111111111',
      roleFamily: 'engineering',
      startupId: 'startup-openai',
    }
    jobMock.findUnique.mockResolvedValue(targetJob)

    const dbCandidates = [
      {
        id: '22222222-2222-2222-2222-222222222222',
        slug: 'designer-openai',
        title: 'Product Designer',
        roleFamily: 'design',
        startupId: 'startup-openai',
        seniority: 'senior',
        isRemote: false,
        postedAt: new Date('2024-01-20T00:00:00.000Z'),
        startup: { id: 'startup-openai', slug: 'openai', name: 'OpenAI', logoUrl: 'logo.png' },
        location: { city: 'San Francisco', country: 'US' },
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        slug: 'engineer-google',
        title: 'Backend Engineer',
        roleFamily: 'engineering',
        startupId: 'startup-google',
        seniority: 'mid',
        isRemote: true,
        postedAt: new Date('2024-01-22T00:00:00.000Z'),
        startup: { id: 'startup-google', slug: 'google', name: 'Google', logoUrl: 'logo2.png' },
        location: { city: 'Mountain View', country: 'US' },
      },
      {
        id: '44444444-4444-4444-4444-444444444444',
        slug: 'engineer-openai',
        title: 'Senior Engineer',
        roleFamily: 'engineering',
        startupId: 'startup-openai',
        seniority: 'lead',
        isRemote: true,
        postedAt: new Date('2024-01-15T00:00:00.000Z'),
        startup: { id: 'startup-openai', slug: 'openai', name: 'OpenAI', logoUrl: 'logo.png' },
        location: { city: 'San Francisco', country: 'US' },
      },
    ]
    jobMock.findMany.mockResolvedValue(dbCandidates)

    const response = await app.request('/api/v1/jobs/11111111-1111-1111-1111-111111111111/similar?limit=3')

    expect(response.status).toBe(200)
    const body = (await response.json()) as any

    expect(body.total).toBe(3)
    expect(body.similar_jobs).toHaveLength(3)

    // Expected Sorting:
    // 1st: Job C (id: 44444444...) - priority 3 (role family AND company match)
    // 2nd: Job B (id: 33333333...) - priority 2 (role family match only)
    // 3rd: Job A (id: 22222222...) - priority 1 (company match only)
    expect(body.similar_jobs[0].id).toBe('44444444-4444-4444-4444-444444444444')
    expect(body.similar_jobs[0].match_reason).toBe('same_role_family_and_company')

    expect(body.similar_jobs[1].id).toBe('33333333-3333-3333-3333-333333333333')
    expect(body.similar_jobs[1].match_reason).toBe('same_role_family')

    expect(body.similar_jobs[2].id).toBe('22222222-2222-2222-2222-222222222222')
    expect(body.similar_jobs[2].match_reason).toBe('same_company')
  })
})
