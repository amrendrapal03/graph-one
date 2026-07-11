import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getTopInvestors } from '../../services/homepage/content.service.js'
import { parseLimit } from '../../utils/query.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const investorsRoute = new Hono<AppEnv>()

investorsRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const limit = parseLimit(c.req.query('limit'), 10, 50)

  const data = await getTopInvestors(prisma, limit)
  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data })
})
