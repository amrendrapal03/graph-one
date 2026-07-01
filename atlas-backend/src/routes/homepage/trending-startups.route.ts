import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getTrendingStartups } from '../../services/homepage/entities.service.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const trendingStartupsRoute = new Hono<AppEnv>()

trendingStartupsRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const limitQuery = Number(c.req.query('limit') || 10)
  const limit = Number.isInteger(limitQuery) && limitQuery > 0 && limitQuery <= 50 ? limitQuery : 10

  const data = await getTrendingStartups(prisma, limit)
  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data })
})
