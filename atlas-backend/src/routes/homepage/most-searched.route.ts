import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getMostSearched } from '../../services/homepage/stats.service.js'
import { parseLimit } from '../../utils/query.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const mostSearchedRoute = new Hono<AppEnv>()

mostSearchedRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const limit = parseLimit(c.req.query('limit'))

  const data = await getMostSearched(prisma, limit)
  c.header('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=60')
  return c.json({ success: true, data })
})