import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'

// Type for the env bindings Hono passes from wrangler.toml / Cloudflare dashboard
export type Env = {
  DATABASE_URL: string
  NODE_ENV?: string
  ADMIN_TOKEN?: string
  INGESTION_TOKEN?: string
}

/**
 * Creates a new Prisma Client instance bound to the request's environment.
 *
 * NOTE: Unlike Node, Workers don't allow long-lived global state to be shared
 * safely across requests/isolates, so we can't use the globalForPrisma
 * singleton pattern. Instead, we create a lightweight client per-request.
 * The Neon serverless driver uses HTTP/WebSocket under the hood, so this
 * is cheap compared to a traditional TCP connection.
 */
export const getPrisma = (env: Env): PrismaClient => {
  const adapter = new PrismaNeon({ connectionString: env.DATABASE_URL })

  const prisma = new PrismaClient({
    adapter,
    log:
      env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error', 'warn'],
  })

  return prisma
}

/**
 * Optional: Hono middleware to attach `prisma` to context (c.var.prisma)
 * so you don't have to call getPrisma(c.env) in every route.
 */
import { createMiddleware } from 'hono/factory'

export const prismaMiddleware = createMiddleware<{
  Bindings: Env
  Variables: { prisma: PrismaClient }
}>(async (c, next) => {
  const prisma = getPrisma(c.env)
  c.set('prisma', prisma)

  await next()

  // Clean up the connection after the request completes
  await prisma.$disconnect()
})
