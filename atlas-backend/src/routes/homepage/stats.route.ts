import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { getHomepageStats } from '../../services/homepage/stats.service.js'

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

export const statsRoute = new Hono<AppEnv>()

statsRoute.get('/', async (c) => {
  const prisma = c.var.prisma

  const data = await getHomepageStats(prisma)
  c.header('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=60')
  return c.json({ success: true, data })
})