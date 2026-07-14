import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'
import { cache } from 'hono/cache'
import { JobsController } from './jobs.controller.js'
import { requireAdmin } from '../auth/admin.middleware.js'
import type { Env } from '../../config/db.js'
import type { PrismaClient } from '@prisma/client'
import { RankingCronService } from '../cron/ranking.service.js'
import { runStartupMetricsSnapshot } from '../company-profile/snapshot-job.js'

type JobsRouterEnv = {
  Bindings: Env
  Variables: { prisma: PrismaClient }
}

export const jobsApp = new Hono<JobsRouterEnv>()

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

jobsApp.get('/search', async (c) => {
  const prisma = c.var.prisma;
  const q = c.req.query('q') || '';

  if (q.trim().length < 2) {
    return c.json([]);
  }

  const results = await prisma.$queryRaw`
    SELECT id, title, slug, "roleFamily"
    FROM "Job"
    WHERE search_vector @@ plainto_tsquery('english', ${q})
      AND status = 'ACTIVE'
    ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
    LIMIT 10;
  `;

  return c.json(results);
});

// Event tracking endpoints — no auth required (public, fire-and-forget signals)
jobsApp.post('/:jobId/view', JobsController.trackView)
jobsApp.post('/:jobId/apply-click', JobsController.trackApplyClick)

// Get similar jobs
jobsApp.get('/:jobId/similar', JobsController.getSimilarJobs)

// Get a job by its URL-friendly slug
jobsApp.get('/:slug', JobsController.getJobBySlug)

// ---------------------------------------------------------------------------
// Admin sub-app — mounted at /api/v1/admin/jobs in app.ts
// ---------------------------------------------------------------------------
export const adminJobsApp = new Hono<JobsRouterEnv>()

adminJobsApp.use('*', requireAdmin)

/**
 * POST /api/v1/admin/jobs/compute-trending
 * Manually triggers the daily trending-score computation job.
 * Useful for forcing a refresh after bulk data imports.
 */
adminJobsApp.post('/compute-trending', JobsController.computeTrending)

/**
 * POST /api/v1/admin/jobs/run-ranking
 * Manually triggers the ranking cron job.
 */
adminJobsApp.post('/run-ranking', async (c) => {
  const prisma = c.var.prisma
  try {
    await RankingCronService.run(prisma)
    return c.json({ success: true, message: 'Ranking job completed' }, 200)
  } catch (error) {
    console.error('[AdminJobs] Error running ranking job:', error)
    return c.json({ error: 'Failed to run ranking job', code: 'INTERNAL_SERVER_ERROR' }, 500)
  }
})

/**
 * POST /api/v1/admin/jobs/run-metrics-snapshot
 * Manually triggers the daily startup metrics snapshot job.
 */
adminJobsApp.post('/run-metrics-snapshot', async (c) => {
  const prisma = c.var.prisma
  try {
    await runStartupMetricsSnapshot(prisma)
    return c.json({ success: true, message: 'Metrics snapshot job completed' }, 200)
  } catch (error) {
    console.error('[AdminJobs] Error running metrics snapshot job:', error)
    return c.json({ error: 'Failed to run metrics snapshot job', code: 'INTERNAL_SERVER_ERROR' }, 500)
  }
})