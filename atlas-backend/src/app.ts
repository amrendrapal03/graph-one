import { Hono } from 'hono'
import { prismaMiddleware, type Env } from './config/db.js'
import { startupRoutes } from './modules/startups/startup.routes.js'
import type { PrismaClient } from '@prisma/client'

type Variables = {
  prisma: PrismaClient
}

// Global patch to handle serialization of BigInt data types from Prisma
if (!('toJSON' in BigInt.prototype)) {
  Object.defineProperty(BigInt.prototype, 'toJSON', {
    value: function () { return this.toString(); },
    configurable: true,
    writable: true
  });
}

const app = new Hono<{ Bindings: Env; Variables: Variables }>()

// Attach prisma client context middleware to every request
app.use('*', prismaMiddleware)

// Mount Startup Feature Routes
app.route('/', startupRoutes)  

// Base Root Route
app.get('/', (c) => {
  return c.json({ hello: 'world' })
})

// Database-backed Health Check Route
app.get('/health', async (c) => {
  try {
    const prisma = c.var.prisma
    // Lightweight query to verify active DB connectivity
    await prisma.$queryRaw`SELECT 1`

    return c.json({
      status: 'OK',
      database: 'connected',
    })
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

export { app }