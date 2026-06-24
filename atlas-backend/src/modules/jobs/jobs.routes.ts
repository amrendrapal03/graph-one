import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'
import { cache } from 'hono/cache'
import { JobsController } from './jobs.controller.js'
import type { Env } from '../../config/db.js'
import type { PrismaClient } from '@prisma/client'

export const jobsApp = new Hono<{ 
  Bindings: Env
  Variables: { prisma: PrismaClient } 
}>()

const jobQuerySchema = z.object({
  keyword: z.string().optional(), // Used for the search bar
  role_family: z.string().optional(),
  seniority: z.string().optional(),
  location: z.string().optional(),
  remote: z.enum(['true', 'false']).optional(),
  startup: z.string().optional(), 
  salary_min: z.coerce.number().optional(),
  cursor: z.string().optional(), // Used for infinite scroll
  limit: z.coerce.number().default(20)
})

jobsApp.get(
  '/', 
  cache({
    cacheName: 'atlas-jobs-list',
    cacheControl: 'max-age=60', // Cache jobs for 1 minute at the edge
  }),
  // @ts-ignore: Bypassing Hono/Zod version mismatch type collapse
  zValidator('query', jobQuerySchema),
  JobsController.getJobs
)

// Get similar jobs
jobsApp.get('/:jobId/similar', JobsController.getSimilarJobs)

// Get a job by its URL-friendly slug
jobsApp.get('/:slug', JobsController.getJobBySlug)