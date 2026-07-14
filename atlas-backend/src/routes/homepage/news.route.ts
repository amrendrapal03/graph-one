import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getLatestNews } from '../../services/homepage/content.service.js'
import { parseLimit } from '../../utils/query.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const newsRoute = new Hono<AppEnv>()

newsRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const limit = parseLimit(c.req.query('limit'), 5, 20)

  const data = await getLatestNews(prisma, limit)
  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data })
})
