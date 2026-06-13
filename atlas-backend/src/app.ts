import { Hono } from 'hono'
import { prismaMiddleware, type Env } from './config/db.js'
import type { PrismaClient } from '@prisma/client'

// ── Import your search router ─────────────────────────────────────────────────
import { searchRouter } from './modules/search/search.routes.js'

type Variables = {
  prisma: PrismaClient
}

const app = new Hono<{ Bindings: Env; Variables: Variables }>()

// Attach prisma client to every request
app.use('*', prismaMiddleware)

// ── Core routes ───────────────────────────────────────────────────────────────
app.get('/', (c) => {
  return c.json({ hello: 'world' })
})

app.get('/health', async (c) => {
  try {
    const prisma = c.var.prisma
    await prisma.$queryRaw`SELECT 1`
    return c.json({ status: 'OK', database: 'connected' })
  } catch (error) {
    console.error('❌ [Database]: Health check failed:', error)
    return c.json(
      {
        status: 'ERROR',
        database: 'disconnected',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      503
    )
  }
})

// ── Feature routes ────────────────────────────────────────────────────────────
app.route('/api/search', searchRouter)

export { app }