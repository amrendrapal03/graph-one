import { Hono } from 'hono'
import { z } from 'zod'
import { zValidator } from '@hono/zod-validator'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import type { UserRecord } from '../auth/repository.js'
import { requireAuth } from '../auth/auth.middleware.js'
import { SavedJobsService } from './saved-jobs.service.js'

type AppEnv = {
  Bindings: Env
  Variables: { prisma: PrismaClient; user: UserRecord }
}

export const savedJobsApp = new Hono<AppEnv>()

// Validate POST body
const saveJobSchema = z.object({
  jobId: z.string().min(1)
})

savedJobsApp.use('*', requireAuth)

savedJobsApp.post('/', zValidator('json', saveJobSchema), async (c) => {
  const { jobId } = c.req.valid('json')
  const user = c.get('user')
  const prisma = c.var.prisma

  try {
    await SavedJobsService.saveJob(prisma, user.id, jobId)
    return c.json({ success: true, data: { jobId } }, 201)
  } catch (error: any) {
    if (error.message === 'ALREADY_SAVED' || error.code === 'ALREADY_SAVED') {
      return c.json(
        { success: false, error: { code: 'ALREADY_SAVED', message: 'Job is already saved' } },
        409
      )
    }
    if (error.message === 'INVALID_JOB_ID' || error.code === 'INVALID_JOB_ID') {
      return c.json(
        { success: false, error: { code: 'INVALID_JOB_ID', message: 'Job ID does not exist' } },
        422
      )
    }
    throw error
  }
})

savedJobsApp.delete('/:jobId', async (c) => {
  const jobId = c.req.param('jobId')
  const user = c.get('user')
  const prisma = c.var.prisma

  try {
    await SavedJobsService.unsaveJob(prisma, user.id, jobId)
    return c.body(null, 204)
  } catch (error: any) {
    if (error.message === 'NOT_FOUND' || error.code === 'NOT_FOUND') {
      return c.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Saved job not found' } },
        404
      )
    }
    throw error
  }
})

savedJobsApp.get('/', async (c) => {
  const user = c.get('user')
  const prisma = c.var.prisma

  const savedJobIds = await SavedJobsService.getSavedJobIds(prisma, user.id)
  return c.json({ success: true, data: { savedJobIds } }, 200)
})

const listSavedJobsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

savedJobsApp.get('/details', zValidator('query', listSavedJobsSchema), async (c) => {
  const user = c.get('user')
  const prisma = c.var.prisma
  const { page, limit } = c.req.valid('query')

  const { items, total } = await SavedJobsService.getSavedJobs(prisma, user.id, { page, limit })
  return c.json({
    success: true,
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  }, 200)
})
