import { describe, expect, it, vi } from 'vitest'
import { Hono } from 'hono'
import { StartupRankingType, type PrismaClient } from '@prisma/client'
import { startupRoutes } from '../src/modules/startups/startup.routes.js'
import type { Env } from '../src/config/db.js'

const computedAt = new Date('2026-06-28T06:00:00.000Z')

const sampleStartup = {
  id: 'startup-1',
  slug: 'perplexity',
  name: 'Perplexity',
  websiteUrl: 'https://perplexity.ai',
  logoUrl: null,
  shortDescription: 'AI-powered answer engine',
  longDescription: null,
  description: null,
  foundedYear: 2022,
  companyStage: 'Series B',
  employeeRange: '100-250',
  totalFundingUsd: 165_000_000,
  stage: null,
  pageViewCount7d: 12_300,
  hqLocation: { id: 'loc-1', city: 'San Francisco', country: 'US', region: 'CA' },
  primaryCategory: { id: 'cat-1', name: 'AI Search', slug: 'ai-search' },
}

function makeRanking(
  rankingType: StartupRankingType,
  rank: number,
  overrides: Record<string, unknown> = {},
) {
  return {
    id: `rank-${rankingType}-${rank}`,
    startupId: sampleStartup.id,
    rankingType,
    score: 90 - rank,
    rank,
    displayGrowthPct: rank === 1 ? 418 : 200,
    sparklineJson: [18, 22, 28, 35, 42, 50, 58, 65, 72, 80],
    scoreBreakdownJson: {},
    computationRunId: 'run-1',
    computedAt,
    startup: sampleStartup,
    ...overrides,
  }
}

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } }

function mockPrisma() {
  const trendingRows = [makeRanking(StartupRankingType.TRENDING, 1)]
  const growthRows = [makeRanking(StartupRankingType.FASTEST_GROWING, 1)]
  const emergingRows = [makeRanking(StartupRankingType.EMERGING, 1)]

  return {
    startupRanking: {
      count: vi.fn(async ({ where }: { where: { rankingType: StartupRankingType } }) => {
        if (where.rankingType === StartupRankingType.TRENDING) return trendingRows.length
        if (where.rankingType === StartupRankingType.FASTEST_GROWING) return growthRows.length
        return emergingRows.length
      }),
      findFirst: vi.fn(async ({ where }: { where: { rankingType: StartupRankingType } }) => ({
        computedAt,
        rankingType: where.rankingType,
      })),
      findMany: vi.fn(async ({ where }: { where: { rankingType: StartupRankingType } }) => {
        if (where.rankingType === StartupRankingType.TRENDING) return trendingRows
        if (where.rankingType === StartupRankingType.FASTEST_GROWING) return growthRows
        return emergingRows
      }),
    },
  } as unknown as PrismaClient
}

function buildApp(prisma: PrismaClient) {
  const app = new Hono<AppEnv>()
  app.use('*', async (c, next) => {
    c.set('prisma', prisma)
    await next()
  })
  app.route('/api/v1/startups', startupRoutes)
  return app
}

async function request(app: ReturnType<typeof buildApp>, path: string) {
  const response = await app.request(`http://localhost${path}`)
  const body = (await response.json()) as any
  return { response, body }
}

describe('startup discovery routes', () => {
  it('GET /trending returns mock-compatible trending shape with lastUpdated', async () => {
    const app = buildApp(mockPrisma())
    const { response, body } = await request(app, '/api/v1/startups/trending')

    expect(response.status).toBe(200)
    expect(body.success).toBe(true)
    expect(body.lastUpdated).toBe(computedAt.toISOString())
    expect(body.page).toBe(1)
    expect(body.limit).toBe(5)
    expect(body.data).toHaveLength(1)
    expect(body.data[0]).toMatchObject({
      id: 'perplexity',
      slug: 'perplexity',
      name: 'Perplexity',
      category: 'AI Search',
      shortDesc: 'AI-powered answer engine',
      trendingRank: 1,
      trendingViews: '12.3K views (7d)',
      isTrending: true,
    })
  })

  it('GET /fastest-growing returns growth entry shape', async () => {
    const app = buildApp(mockPrisma())
    const { response, body } = await request(app, '/api/v1/startups/fastest-growing')

    expect(response.status).toBe(200)
    expect(body.data[0]).toMatchObject({
      id: 'perplexity',
      name: 'Perplexity',
      growth: 418,
      label: 'AI Search',
      sparkline: [18, 22, 28, 35, 42, 50, 58, 65, 72, 80],
    })
  })

  it('GET /emerging returns startup card shape with isEmerging', async () => {
    const app = buildApp(mockPrisma())
    const { response, body } = await request(app, '/api/v1/startups/emerging')

    expect(response.status).toBe(200)
    expect(body.data[0]).toMatchObject({
      id: 'perplexity',
      slug: 'perplexity',
      name: 'Perplexity',
      category: 'AI Search',
      shortDesc: 'AI-powered answer engine',
      isEmerging: true,
      employees: '100-250',
    })
  })

  it('supports pagination query params', async () => {
    const prisma = mockPrisma()
    const app = buildApp(prisma)
    const { response, body } = await request(app, '/api/v1/startups/trending?page=2&limit=3')

    expect(response.status).toBe(200)
    expect(body.page).toBe(2)
    expect(body.limit).toBe(3)
    expect(prisma.startupRanking.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ skip: 3, take: 3 }),
    )
  })
})
