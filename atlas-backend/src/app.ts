import { Hono } from 'hono'
import { prismaMiddleware, type Env } from './config/db.js'
import type { PrismaClient } from '@prisma/client'
import { ModuleError } from './modules/admin-review/errors.js'
import { buildAdminReviewModule } from './modules/admin-review/index.js'

type Variables = {
  prisma: PrismaClient
}

export type AppEnv = { Bindings: Env; Variables: Variables }

const app = new Hono<AppEnv>()

// Attach prisma client to every request
app.use('*', prismaMiddleware)

// --- Global Error Handler ---
app.onError((error, c) => {
  if (error instanceof ModuleError) {
    return c.json(
      {
        error: {
          code: error.code,
          message: error.message,
          ...(error.details === undefined ? {} : { details: error.details }),
        },
      },
      error.statusCode as any,
    )
  }
  console.error('Unhandled error:', error)
  return c.json(
    { error: { code: 'INTERNAL_SERVER_ERROR', message: 'An unexpected error occurred.' } },
    500,
  )
})

// --- Core Routes ---

app.get('/', (c) => {
  return c.json({ hello: 'world' })
})

app.get('/health', async (c) => {
  try {
    const prisma = c.var.prisma
    await prisma.$queryRaw`SELECT 1`
    return c.json({ status: 'OK', database: 'connected' })
  } catch (error) {
    console.error('[Database] Health check failed:', error)
    return c.json(
      {
        status: 'ERROR',
        database: 'disconnected',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      503,
    )
  }
})

app.route('/api', buildAdminReviewModule())

export { app }
