import { Hono } from 'hono'
import { prismaMiddleware, type Env } from './config/db.js'
import type { PrismaClient } from '@prisma/client'
import { startupRoutes } from './modules/startups/startup.routes.js' // 1. IMPORT YOUR ROUTES

type Variables = {
  prisma: PrismaClient
}

if (!('toJSON' in BigInt.prototype)) {
  Object.defineProperty(BigInt.prototype, 'toJSON', {
    value: function () { return this.toString(); },
    configurable: true,
    writable: true
  });
}

const app = new Hono<{ Bindings: Env; Variables: Variables }>()

// Attach prisma client to every request
app.use('*', prismaMiddleware)

app.route('/', startupRoutes)  //startup routes

// Routes
app.get('/', (c) => {
  return c.json({ hello: 'world' })
})

// app.get('/health', (c) => {
//   return c.json({ status: 'OK' })
// })

app.get('/health', async (c) => {
  try {
    const prisma = c.var.prisma
    // Lightweight query to verify DB connectivity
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