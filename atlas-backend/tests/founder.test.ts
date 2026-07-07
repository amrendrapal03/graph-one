import { afterEach, describe, expect, it, vi } from 'vitest'
import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import { ModuleError } from '../src/modules/admin-review/errors.js'
import { founderRoutes } from '../src/modules/founder/founder.routes.js'
import {
  createFounderSchema,
  listFoundersQuerySchema,
  parseBody,
  parseQuery,
} from '../src/modules/founder/founder.schema.js'
import { computeDataQualityScore } from '../src/modules/founder/founder.utils.js'
import type { Env } from '../src/config/db.js'

const now = new Date('2026-06-14T00:00:00.000Z')

const sampleFounder = {
  id: 'founder-1',
  slug: 'sam-altman',
  fullName: 'Sam Altman',
  bio: 'Sam Altman is the CEO of OpenAI. Previously president of Y Combinator.',
  linkedinUrl: 'https://www.linkedin.com/in/samaltman',
  twitterUrl: 'https://twitter.com/sama',
  personalWebsite: 'https://samaltman.com',
  currentRole: 'CEO @ OpenAI',
  locationId: 'loc-1',
  educationJson: [{ school: 'Stanford University' }],
  careerHistoryJson: [{ company: 'OpenAI', role: 'CEO' }],
  dataQualityScore: 90,
  lastVerifiedAt: now,
  status: 'PUBLISHED',
  publishedAt: now,
  createdAt: now,
  updatedAt: now,
  location: {
    id: 'loc-1',
    slug: 'san-francisco',
    city: 'San Francisco',
    region: 'California',
    country: 'US',
    createdAt: now,
    updatedAt: now,
  },
  startupLinks: [
    {
      startupId: 'startup-1',
      founderId: 'founder-1',
      roleTitle: 'CEO',
      startDate: new Date('2019-03-11'),
      endDate: null,
      isCurrent: true,
      sourceClaimId: null,
      createdAt: now,
      updatedAt: now,
      startup: {
        id: 'startup-1',
        slug: 'openai',
        name: 'OpenAI',
        logoUrl: null,
        companyStage: 'Growth',
        totalFundingUsd: 17000000000,
      },
      sourceClaim: null,
    },
  ],
}

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

function mockPrisma(): PrismaClient {
  let createdFounder = sampleFounder

  return {
    founder: {
      findMany: vi.fn(async () => [sampleFounder]),
      count: vi.fn(async () => 1),
      findUnique: vi.fn(async ({ where }: { where: { slug?: string; id?: string } }) => {
        if (where.slug === 'sam-altman' || where.id === 'founder-1') {
          return sampleFounder
        }
        if (where.slug === createdFounder.slug || where.id === createdFounder.id) {
          return createdFounder
        }
        return null
      }),
      findUniqueOrThrow: vi.fn(async ({ where }: { where: { id?: string } }) => {
        if (where.id === createdFounder.id) {
          return createdFounder
        }
        return sampleFounder
      }),
      create: vi.fn(async ({ data }: { data: { slug: string; fullName?: string } }) => {
        createdFounder = {
          ...sampleFounder,
          ...data,
          id: 'founder-new',
          startupLinks: [],
        }
        return createdFounder
      }),
      update: vi.fn(async () => createdFounder),
      delete: vi.fn(async () => createdFounder),
    },
    startupFounder: {
      findMany: vi.fn(async () => sampleFounder.startupLinks),
      count: vi.fn(async () => 1),
    },
    searchDocument: {
      findFirst: vi.fn(async () => null),
      create: vi.fn(async () => ({})),
      update: vi.fn(async () => ({})),
      deleteMany: vi.fn(async () => ({ count: 0 })),
    },
    entityChangeOutbox: {
      create: vi.fn(async () => ({})),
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
    c.set('prisma', prisma)
    await next()
  })

  app.route('/api/founders', founderRoutes)
  return app
}

async function request(
  app: ReturnType<typeof buildTestApp>,
  path: string,
  init?: RequestInit,
  env?: Partial<Env>,
) {
  return app.fetch(new Request(`http://localhost${path}`, init), env as Env)
}

describe('founder.schema', () => {
  it('accepts valid create payload', () => {
    const result = createFounderSchema.safeParse({
      slug: 'sam-altman',
      fullName: 'Sam Altman',
      currentRole: 'CEO @ OpenAI',
    })
    expect(result.success).toBe(true)
  })

  it('rejects invalid slug format', () => {
    expect(() =>
      parseBody(createFounderSchema, {
        slug: 'Invalid Slug',
        fullName: 'Test Founder',
      }),
    ).toThrow(ModuleError)
  })

  it('parses list query filters', () => {
    const query = parseQuery(listFoundersQuerySchema, {
      q: 'sam',
      location: 'san-francisco',
      limit: '10',
      sort: 'fullName',
    })
    expect(query).toMatchObject({
      q: 'sam',
      location: 'san-francisco',
      limit: 10,
      sort: 'fullName',
    })
  })
})

describe('founder.utils', () => {
  it('computes data quality score from profile completeness', () => {
    const score = computeDataQualityScore({
      fullName: 'Sam Altman',
      bio: 'A'.repeat(120),
      linkedinUrl: 'https://linkedin.com/in/sam',
      twitterUrl: 'https://twitter.com/sama',
      personalWebsite: 'https://samaltman.com',
      currentRole: 'CEO',
      locationId: 'loc-1',
      educationJson: [{ school: 'Stanford' }],
      verifiedStartupCount: +2,
    })

    expect(score).toBeGreaterThanOrEqual(70)
    expect(score).toBeLessThanOrEqual(100)
  })
})

describe('founder routes', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('lists founders', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/founders')
    expect(response.status).toBe(200)
    const body = (await response.json()) as any
    expect(body.success).toBe(true)
    expect(body.data).toHaveLength(1)
    expect(body.data[0].slug).toBe('sam-altman')
    expect(body.data[0].entityType).toBe('FOUNDER')
  })

  it('returns founder detail with startup graph', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/founders/sam-altman')
    expect(response.status).toBe(200)
    const body = (await response.json()) as any
    expect(body.data.fullName).toBe('Sam Altman')
    expect(body.data.startups).toHaveLength(1)
    expect(body.data.startups[0].slug).toBe('openai')
    expect(body.data.verification.dataQualityScore).toBe(90)
  })

  it('returns 404 for missing founder', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/founders/unknown')
    expect(response.status).toBe(404)
    const body = (await response.json()) as any
    expect(body.error.code).toBe('FOUNDER_NOT_FOUND')
  })

  it('returns founder startups sub-route', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/founders/sam-altman/startups')
    expect(response.status).toBe(200)
    const body = (await response.json()) as any
    expect(body.data[0].name).toBe('OpenAI')
  })

  it('creates founder with valid body', async () => {
    const app = buildTestApp(mockPrisma())
    const response = await request(app, '/api/founders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test-admin-token',
      },
      body: JSON.stringify({
        slug: 'new-founder',
        fullName: 'New Founder',
        currentRole: 'CEO',
      }),
    }, { ADMIN_TOKEN: 'test-admin-token' })
    expect(response.status).toBe(201)
    const body = (await response.json()) as any
    expect(body.success).toBe(true)
    expect(body.data.slug).toBe('new-founder')
  })
})
