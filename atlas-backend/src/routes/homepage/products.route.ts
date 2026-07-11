import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getHottestProducts } from '../../services/homepage/content.service.js'
import { parseLimit } from '../../utils/query.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const productsRoute = new Hono<AppEnv>()

productsRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const limit = parseLimit(c.req.query('limit'), 10, 50)
  const category = c.req.query('category') || undefined

  const data = await getHottestProducts(prisma, limit, category)
  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data })
})
