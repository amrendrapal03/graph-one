import type { PrismaClient } from '@prisma/client'
import { Hono } from 'hono'
import type { Env } from '../../config/db.js'
import { requireAdmin } from '../auth/admin.middleware.js'
import {
  createProductHandler,
  getCompare,
  getFeatured,
  getProduct,
  listProducts,
  softDeleteHandler,
  updateProductHandler,
} from './product.controller.js'

type ProductRouterEnv = {
  Bindings: Env
  Variables: { prisma: PrismaClient }
}

export const productApp = new Hono<ProductRouterEnv>()

// Static routes must be registered before /:slug.
productApp.get('/compare', getCompare)
productApp.get('/featured', getFeatured)
productApp.get('/', listProducts)
productApp.get('/search', async (c) => {
  const prisma = c.var.prisma;
  const q = c.req.query('q') || '';

  if (q.trim().length < 2) {
    return c.json([]);
  }

  const results = await prisma.$queryRaw`
    SELECT id, name, slug, description, category
    FROM "products"
    WHERE search_vector @@ plainto_tsquery('english', ${q})
      AND "deletedAt" IS NULL
    ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
    LIMIT 10;
  `;

  return c.json(results);
});

productApp.get('/:slug', getProduct)

export const adminProductApp = new Hono<ProductRouterEnv>()

adminProductApp.use('*', requireAdmin)
adminProductApp.post('/', createProductHandler)
adminProductApp.patch('/:id', updateProductHandler)
adminProductApp.delete('/:id', softDeleteHandler)
