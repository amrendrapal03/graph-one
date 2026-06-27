import { afterEach, describe, expect, it, vi } from 'vitest'
import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import { ModuleError } from '../src/modules/admin-review/errors.js'
import { investorRoutes } from '../src/modules/investor/investor.routes.js'
import {
  addPortfolioEntrySchema,
  createInvestorSchema,
  listInvestorsQuerySchema,
  parseBody,
  parseQuery,
} from '../src/modules/investor/investor.schema.js'
import type { Env } from '../src/config/db.js'

const now = new Date('2026-06-14T00:00:00.000Z')
const ADMIN_TOKEN = 'test-admin-token'

const sampleInvestor = {
  id: 'inv-1',
  slug: 'sequoia',
  name: 'Sequoia Capital',
  investorType: 'VENTURE_CAPITAL' as const,
  websiteUrl: 'https://sequoiacap.com',
  description: 'Global venture capital firm',
  hqLocationId: 'loc-1',
  focusStagesJson: ['series-a', 'series-b'],
  focusCategoriesJson: ['generative-ai'],
  portfolioCount: 2,
  dataQualityScore: 0.96,
  lastVerifiedAt: now,
  status: 'ACTIVE',
  publishedAt: now,
  createdAt: now,
  updatedAt: now,
  hqLocation: {
    id: 'loc-1',
    slug: 'san-francisco',
    city: 'San Francisco',
    region: 'California',
    country: 'US',
    createdAt: now,
    updatedAt: now,
  },
}

const sampleStartup = {
  id: 'startup-1',
  slug: 'anthropic',
  name: 'Anthropic',
}

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

function mockPrisma(): PrismaClient {
  return {
    investor: {
      findMany: vi.fn(async () => [sampleInvestor]),
      count: vi.fn(async () => 1),
      findUnique: vi.fn(async ({ where }: { where: { slug?: string; id?: string } }) => {
        if (where.slug === 'sequoia' || where.id === 'inv-1') {
          return sampleInvestor
        }
        return null
      }),
      create: vi.fn(async ({ data }: { data: { slug: string } }) => ({
        ...sampleInvestor,
        ...data,
        id: 'inv-new',
      })),
      update: vi.fn(async () => sampleInvestor),
      delete: vi.fn(async () => sampleInvestor),
    },
    investorPortfolio: {
      findMany: vi.fn(async () => []),
      count: vi.fn(async () => 1),
      upsert: vi.fn(async () => ({
        id: 'portfolio-1',
        investorId: 'inv-1',
        startupId: 'startup-1',
        firstInvestedAt: now,
        isActive: true,
        startup: sampleStartup,
      })),
    },
    fundingParticipant: {
      findMany: vi.fn(async () => []),
      count: vi.fn(async () => 0),
      upsert: vi.fn(async () => ({
        id: 'fp-1',
        role: 'LEAD',
        fundingRound: {
          id: 'round-1',
          roundType: 'SERIES_B',
          amountUsd: 60000000n,
          announcedAt: now,
          startup: sampleStartup,
        },
      })),
    },
    fundingRound: {
      findFirst: vi.fn(async () => null),
      create: vi.fn(async () => ({
        id: 'round-1',
        roundType: 'SERIES_B',
        amountUsd: 60000000n,
        announcedAt: now,
        startup: sampleStartup,
      })),
    },
    startup: {
      findUnique: vi.fn(async ({ where }: { where: { slug?: string; id?: string } }) => {
        if (where.slug === 'anthropic' || where.id === 'startup-1') {
          return sampleStartup
        }
        return null
      }),
      findFirst: vi.fn(async () => sampleStartup),
      upsert: vi.fn(async () => sampleStartup),
    },
    searchDocument: {
      findFirst: vi.fn(async () => null),
      create: vi.fn(async () => ({ id: 'search-1' })),
      update: vi.fn(async () => ({ id: 'search-1' })),
      deleteMany: vi.fn(async () => ({ count: 1 })),
    },
    location: {
      findFirst: vi.fn(async () => null),
      create: vi.fn(async () => ({ id: 'loc-new' })),
    },
  } as unknown as PrismaClient
}

function buildTestApp(prisma: PrismaClient) {
  const app = new Hono<AppEnv>()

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
    throw error
  })

  app.use('*', async (c, next) => {
    c.env = { ADMIN_TOKEN } as Env
    c.set('prisma', prisma)
    await next()
  })

  app.route('/api/investors', investorRoutes)
  return app
}

function adminHeaders() {
  return {
    Authorization: `Bearer ${ADMIN_TOKEN}`,
    'Content-Type': 'application/json',
  }
}

async function request(
  app: ReturnType<typeof buildTestApp>,
  path: string,
  init?: RequestInit,
) {
  return app.fetch(new Request(`http://localhost${path}`, init))
}

describe('investor.schema', () => {
  it('accepts valid create payload', () => {
    const result = createInvestorSchema.safeParse({
      slug: 'peak-xv',
      name: 'Peak XV Partners',
      investorType: 'VENTURE_CAPITAL',
      focusStages: ['seed'],
    })
    expect(result.success).toBe(true)
  })

  it('rejects invalid slug format', () => {
    expect(() =>
      parseBody(createInvestorSchema, {
        slug: 'Invalid Slug',
        name: 'Test',
        investorType: 'ANGEL',
      }),
    ).toThrow(ModuleError)
  })

  it('parses list query filters', () => {
    const query = parseQuery(listInvestorsQuerySchema, {
      q: 'sequoia',
      investorType: 'VENTURE_CAPITAL',
      limit: '10',
      sort: 'name',
    })
    expect(query).toMatchObject({
      q: 'sequoia',
      investorType: 'VENTURE_CAPITAL',
      limit: 10,
      sort: 'name',
    })
  })

  it('accepts portfolio entry payload with startup slug', () => {
    const result = addPortfolioEntrySchema.safeParse({
      startupSlug: 'anthropic',
      firstInvestedAt: '2023-05-23T00:00:00.000Z',
    })
    expect(result.success).toBe(true)
  })
})

describe('investor routes', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('lists investors', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors')
    expect(response.status).toBe(200)
    const body = (await response.json()) as any
    expect(body.success).toBe(true)
    expect(body.data).toHaveLength(1)
    expect(body.data[0].slug).toBe('sequoia')
    expect(body.data[0].entityType).toBe('INVESTOR')
  })

  it('returns investor detail by slug', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors/sequoia')
    expect(response.status).toBe(200)
    const body = (await response.json()) as any
    expect(body.data.name).toBe('Sequoia Capital')
    expect(body.data.focusStages).toEqual(['series-a', 'series-b'])
  })

  it('returns 404 for missing investor', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors/unknown')
    expect(response.status).toBe(404)
    const body = (await response.json()) as any
    expect(body.error.code).toBe('INVESTOR_NOT_FOUND')
  })

  it('rejects create without admin token', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: 'peak-xv',
        name: 'Peak XV Partners',
        investorType: 'VENTURE_CAPITAL',
      }),
    })
    expect(response.status).toBe(401)
  })

  it('returns 400 for invalid create body', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({ slug: 'bad slug', name: 'X', investorType: 'ANGEL' }),
    })
    expect(response.status).toBe(400)
    const body = (await response.json()) as any
    expect(body.error.code).toBe('VALIDATION_ERROR')
  })

  it('creates investor with valid body', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({
        slug: 'peak-xv',
        name: 'Peak XV Partners',
        investorType: 'VENTURE_CAPITAL',
      }),
    })
    expect(response.status).toBe(201)
    const body = (await response.json()) as any
    expect(body.success).toBe(true)
    expect(body.data.slug).toBe('peak-xv')
  })

  it('adds a portfolio entry for an investor', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors/sequoia/portfolio', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({
        startupSlug: 'anthropic',
        firstInvestedAt: '2023-05-23T00:00:00.000Z',
      }),
    })
    expect(response.status).toBe(201)
    const body = (await response.json()) as any
    expect(body.success).toBe(true)
    expect(body.data.startup.slug).toBe('anthropic')
  })

  it('adds a funding participation for an investor', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/investors/sequoia/funding-rounds', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({
        startupSlug: 'anthropic',
        roundType: 'SERIES_B',
        amountUsd: 60000000,
        role: 'LEAD',
      }),
    })
    expect(response.status).toBe(201)
    const body = (await response.json()) as any
    expect(body.success).toBe(true)
    expect(body.data.role).toBe('LEAD')
  })
})
