import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { cache } from 'hono/cache'
import { getStartup, getStartups, patchRecruiterActivity, computeStartupRankingsHandler, recordStartupPageViewHandler } from './startup.controller.js'
import {
  getEmergingStartupsHandler,
  getFastestGrowingStartupsHandler,
  getTrendingStartupsHandler,
} from './startup-discovery.controller.js'
import { startupDiscoveryQuerySchema } from './startup-discovery.schema.js'
import { requireAdmin } from '../auth/admin.middleware.js'
import type { Env } from '../../config/db.js'
import type { PrismaClient } from '@prisma/client'

type StartupRouterEnv = {
  Bindings: Env
  Variables: { prisma: PrismaClient }
}

const discoveryCache = cache({
  cacheName: 'atlas-startup-discovery',
  cacheControl: 'max-age=300',
})

// Initializing a sub-router instance
export const startupRoutes = new Hono<StartupRouterEnv>()

startupRoutes.get(
  '/trending',
  discoveryCache,
  // @ts-ignore: Hono/Zod validator type mismatch
  zValidator('query', startupDiscoveryQuerySchema),
  getTrendingStartupsHandler,
)

startupRoutes.get(
  '/fastest-growing',
  discoveryCache,
  // @ts-ignore: Hono/Zod validator type mismatch
  zValidator('query', startupDiscoveryQuerySchema),
  getFastestGrowingStartupsHandler,
)

startupRoutes.get(
  '/emerging',
  discoveryCache,
  // @ts-ignore: Hono/Zod validator type mismatch
  zValidator('query', startupDiscoveryQuerySchema),
  getEmergingStartupsHandler,
)

startupRoutes.get('/', getStartups)
startupRoutes.get('/search', async (c: any) => {
  const prisma = c.var.prisma;
  const q = c.req.query('q') || '';

  if (q.trim().length < 2) {
    return c.json([]);
  }

  const results = await prisma.$queryRaw`
    SELECT id, name, slug, "shortDescription"
    FROM "Startup"
    WHERE search_vector @@ plainto_tsquery('english', ${q})
      AND "publishedAt" IS NOT NULL
    ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
    LIMIT 10;
  `;

  return c.json(results);
});

startupRoutes.post('/:slug/view', recordStartupPageViewHandler)

startupRoutes.get('/:slug', getStartup)

/**
 * PATCH /api/v1/startups/:startupId/recruiter-activity
 * Admin/system-only: updates recruiter_last_active_at for the HOT badge signal.
 * Called by D7 scraper or recruiter login tracking.
 */
startupRoutes.patch('/:startupId/recruiter-activity', requireAdmin, patchRecruiterActivity)

export const adminStartupsApp = new Hono<StartupRouterEnv>()

adminStartupsApp.use('*', requireAdmin)

/**
 * POST /api/v1/admin/startups/compute-rankings
 * Manually triggers daily Trending / Fastest Growing / Emerging computation.
 */
adminStartupsApp.post('/compute-rankings', computeStartupRankingsHandler)