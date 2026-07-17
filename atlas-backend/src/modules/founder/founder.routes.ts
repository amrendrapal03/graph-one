import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { requireAdmin } from '../auth/admin.middleware.js'
import {
  createFounderHandler,
  deleteFounderHandler,
  getFounderHandler,
  getFounderStartupsHandler,
  ingestFounderHandler, 
  listFoundersHandler,
  updateFounderHandler,
} from './founder.controller.js'

type Variables = {
  prisma: PrismaClient
}

export const founderRoutes = new Hono<{ Bindings: Env; Variables: Variables }>()

founderRoutes.get('/', listFoundersHandler)
founderRoutes.post('/', requireAdmin, createFounderHandler)

founderRoutes.post('/ingest',  ingestFounderHandler)

founderRoutes.get('/search', async (c) => {
  const prisma = c.var.prisma;
  const q = c.req.query('q') || '';

  if (q.trim().length < 2) {
    return c.json([]);
  }

  const results = await prisma.$queryRaw`
    SELECT id, "fullName" as name, slug, "currentRole", bio
    FROM "founders"
    WHERE search_vector @@ plainto_tsquery('english', ${q})
      AND "publishedAt" IS NOT NULL
    ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
    LIMIT 10;
  `;

  return c.json(results);
});

founderRoutes.get('/:slug/startups', getFounderStartupsHandler)
founderRoutes.get('/:slug', getFounderHandler)
founderRoutes.patch('/:slug', requireAdmin, updateFounderHandler)
founderRoutes.delete('/:slug', requireAdmin, deleteFounderHandler)