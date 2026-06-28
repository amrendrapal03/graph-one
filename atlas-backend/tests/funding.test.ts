import { afterEach, describe, expect, it, vi } from 'vitest'
import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../src/config/db.js'
import { fundingRouter } from '../src/modules/funding-events/funding.routes.js'

const now = new Date('2026-06-14T00:00:00.000Z')

const sampleStartup = {
  id: 'startup-1',
  name: 'Apple',
  slug: 'apple',
  logoUrl: null,
}

const sampleRounds = [
  {
    id: 'round-cuid-1',
    roundType: 'SERIES_A',
    amountUsd: 1000000,
    announcedAt: now,
    createdAt: now,
    startup: sampleStartup,
    participants: [
      {
        investorId: 'investor-1',
        role: 'LEAD',
        investor: { id: 'investor-1', name: 'Sequoia' },
      },
    ],
  },
  {
    id: 'round-cuid-2',
    roundType: 'SEED',
    amountUsd: 500000,
    announcedAt: now,
    createdAt: now,
    startup: sampleStartup,
    participants: [],
  },
]

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

function mockPrisma(overrides?: Partial<{ startupExists: boolean; rounds: typeof sampleRounds }>): PrismaClient {
  const startupExists = overrides?.startupExists ?? true
  const rounds = overrides?.rounds ?? sampleRounds

  return {
    startup: {
      findUnique: vi.fn(async ({ where }: { where: { slug: string } }) => {
        if (where.slug === 'apple' && startupExists) return { id: 'startup-1' }
        return null
      }),
    },
    fundingRound: {
      findMany: vi.fn(async () => rounds),
    },
  } as unknown as PrismaClient
}

function buildTestApp(prisma: PrismaClient) {
  const app = new Hono<AppEnv>()

  app.use('*', async (c, next) => {
    c.set('prisma', prisma)
    await next()
  })

  app.route('/api/v1/funding', fundingRouter)
  return app
}

async function request(app: ReturnType<typeof buildTestApp>, path: string) {
  return app.fetch(new Request(`http://localhost${path}`))
}

describe('GET /api/v1/funding/:slug Pagination Edge-Cases', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should fetch the first page of results successfully', async () => {
    const app = buildTestApp(mockPrisma())
    const res = await request(app, '/api/v1/funding/apple?limit=2')
    expect(res.status).toBe(200)
    const body = await res.json() as any
    expect(Array.isArray(body.data)).toBe(true)
    expect(body.data.length).toBeLessThanOrEqual(2)
    expect(body).toHaveProperty('nextCursor')
    expect(body.data[0].startup.slug).toBe('apple')
  })

  it('should fetch the next page using a valid cursor', async () => {
    const app = buildTestApp(mockPrisma({ rounds: [sampleRounds[1]!] }))
    const res = await request(app, '/api/v1/funding/apple?limit=2&cursor=cjld2cjxh0000qzrmn831i7rn')
    expect(res.status).toBe(200)
    const body = await res.json() as any
    expect(Array.isArray(body.data)).toBe(true)
    expect(body.nextCursor).toBeNull()
  })

  it('should return empty data array and null nextCursor at end of pagination', async () => {
    const app = buildTestApp(mockPrisma({ rounds: [] }))
    const res = await request(app, '/api/v1/funding/apple?limit=2&cursor=cjld2cjxh0000qzrmn831i7rk')
    expect(res.status).toBe(200)
    const body = await res.json() as any
    expect(body).toEqual({ data: [], nextCursor: null })
  })

  it('should return 400 for invalid limit parameter', async () => {
    const app = buildTestApp(mockPrisma())
    const res = await request(app, '/api/v1/funding/apple?limit=not-a-number')
    expect(res.status).toBe(400)
    const body = await res.json() as any
    expect(body.error).toBe('VALIDATION_ERROR')
  })

  it('should return 400 for limit exceeding maximum', async () => {
    const app = buildTestApp(mockPrisma())
    const res = await request(app, '/api/v1/funding/apple?limit=999')
    expect(res.status).toBe(400)
    const body = await res.json() as any
    expect(body.error).toBe('VALIDATION_ERROR')
  })

  it('should return 404 for an unknown startup slug', async () => {
    const app = buildTestApp(mockPrisma({ startupExists: false }))
    const res = await request(app, '/api/v1/funding/non-existent-startup')
    expect(res.status).toBe(404)
    const body = await res.json() as any
    expect(body.error).toBe('NOT_FOUND')
  })
})