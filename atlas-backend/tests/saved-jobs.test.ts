import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import { savedJobsApp } from '../src/modules/saved-jobs/saved-jobs.routes.js'
import { AuthService } from '../src/modules/auth/service.js'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

const savedJobMock = {
  create: vi.fn(),
  deleteMany: vi.fn(),
  findMany: vi.fn(),
}

const mockPrisma = {
  savedJob: savedJobMock,
} as unknown as PrismaClient

function buildTestApp() {
  const app = new Hono<{
    Bindings: {}
    Variables: { prisma: PrismaClient; user: any }
  }>()

  app.use('*', async (c, next) => {
    c.set('prisma', mockPrisma)
    await next()
  })

  app.route('/api/v1/saved-jobs', savedJobsApp)
  return app
}

describe('Saved Jobs API', () => {
  let resolveUserSpy: any

  beforeEach(() => {
    vi.clearAllMocks()
    resolveUserSpy = vi.spyOn(AuthService.prototype, 'resolveUser').mockImplementation(async (token) => {
      if (token === 'user-1-token') {
        return { id: 'user-1', email: 'user1@example.com', name: 'User One', role: 'USER' } as any
      }
      if (token === 'user-2-token') {
        return { id: 'user-2', email: 'user2@example.com', name: 'User Two', role: 'USER' } as any
      }
      throw new Error('Invalid token')
    })
  })

  afterEach(() => {
    resolveUserSpy.mockRestore()
  })

  describe('POST /api/v1/saved-jobs', () => {
    it('returns 401 if authentication token is missing or invalid', async () => {
      const app = buildTestApp()
      const response = await app.request('/api/v1/saved-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: 'job-1' }),
      })

      expect(response.status).toBe(401)
      const body = (await response.json()) as any
      expect(body.error.code).toBe('UNAUTHORIZED')
    })

    it('successfully saves a valid job ID', async () => {
      const app = buildTestApp()
      savedJobMock.create.mockResolvedValue({ id: 'saved-1', userId: 'user-1', jobId: 'job-1' })

      const response = await app.request('/api/v1/saved-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer user-1-token',
        },
        body: JSON.stringify({ jobId: 'job-1' }),
      })

      expect(response.status).toBe(201)
      const body = (await response.json()) as any
      expect(body.success).toBe(true)
      expect(body.data.jobId).toBe('job-1')
      expect(savedJobMock.create).toHaveBeenCalledWith({
        data: {
          userId: 'user-1',
          jobId: 'job-1',
        },
      })
    })

    it('returns 409 if job is already saved', async () => {
      const app = buildTestApp()
      const p2002Error = new PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: 'x',
      })
      savedJobMock.create.mockRejectedValue(p2002Error)

      const response = await app.request('/api/v1/saved-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer user-1-token',
        },
        body: JSON.stringify({ jobId: 'job-1' }),
      })

      expect(response.status).toBe(409)
      const body = (await response.json()) as any
      expect(body.error.code).toBe('ALREADY_SAVED')
    })

    it('returns 422 if jobId is invalid (P2003)', async () => {
      const app = buildTestApp()
      const p2003Error = new PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: 'x',
      })
      savedJobMock.create.mockRejectedValue(p2003Error)

      const response = await app.request('/api/v1/saved-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer user-1-token',
        },
        body: JSON.stringify({ jobId: 'invalid-job-id' }),
      })

      expect(response.status).toBe(422)
      const body = (await response.json()) as any
      expect(body.error.code).toBe('INVALID_JOB_ID')
    })
  })

  describe('DELETE /api/v1/saved-jobs/:jobId', () => {
    it('successfully unsaves a saved job', async () => {
      const app = buildTestApp()
      savedJobMock.deleteMany.mockResolvedValue({ count: 1 })

      const response = await app.request('/api/v1/saved-jobs/job-1', {
        method: 'DELETE',
        headers: {
          'Authorization': 'Bearer user-1-token',
        },
      })

      expect(response.status).toBe(204)
      expect(savedJobMock.deleteMany).toHaveBeenCalledWith({
        where: {
          userId: 'user-1',
          jobId: 'job-1',
        },
      })
    })

    it('returns 404 if the saved job is not found', async () => {
      const app = buildTestApp()
      savedJobMock.deleteMany.mockResolvedValue({ count: 0 })

      const response = await app.request('/api/v1/saved-jobs/job-not-saved', {
        method: 'DELETE',
        headers: {
          'Authorization': 'Bearer user-1-token',
        },
      })

      expect(response.status).toBe(404)
      const body = (await response.json()) as any
      expect(body.error.code).toBe('NOT_FOUND')
    })
  })

  describe('User Isolation and Querying', () => {
    it('returns only the user\'s own saved jobs', async () => {
      const app = buildTestApp()
      savedJobMock.findMany.mockResolvedValue([{ jobId: 'job-1' }])

      const response = await app.request('/api/v1/saved-jobs', {
        method: 'GET',
        headers: {
          'Authorization': 'Bearer user-2-token',
        },
      })

      expect(response.status).toBe(200)
      const body = (await response.json()) as any
      expect(body.success).toBe(true)
      expect(body.data.savedJobIds).toEqual(['job-1'])
      expect(savedJobMock.findMany).toHaveBeenCalledWith({
        where: { userId: 'user-2' },
        select: { jobId: true },
      })
    })
  })
})
