import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getInvestorStats } from '../../services/homepage/content.service.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const investorStatsRoute = new Hono<AppEnv>()

investorStatsRoute.get('/', async (c) => {
  const prisma = c.var.prisma
  const data = await getInvestorStats(prisma)
  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data })
})
