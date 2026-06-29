import { Hono } from 'hono'
import { getStartup, getStartups, patchRecruiterActivity } from './startup.controller.js'
import { requireAdmin } from '../auth/admin.middleware.js'

// Initializing a sub-router instance
export const startupRoutes = new Hono()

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

startupRoutes.get('/:slug', getStartup)

/**
 * PATCH /api/v1/startups/:startupId/recruiter-activity
 * Admin/system-only: updates recruiter_last_active_at for the HOT badge signal.
 * Called by D7 scraper or recruiter login tracking.
 */
startupRoutes.patch('/:startupId/recruiter-activity', requireAdmin, patchRecruiterActivity)