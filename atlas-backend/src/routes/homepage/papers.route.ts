import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getFeaturedPapers } from '../../services/homepage/content.service.js'
import { parseLimit } from '../../utils/query.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const papersRoute = new Hono<AppEnv>()

papersRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const limit = parseLimit(c.req.query('limit'), 4, 20)

  const data = await getFeaturedPapers(prisma, limit)
  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data })
})
