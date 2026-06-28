import { Hono } from 'hono'
import { SearchService } from './search.service.js'
import type { Env } from '../../config/db.js'
import type { PrismaClient } from '@prisma/client'
import type { SearchQueryDto } from './search.dto.js'

type Variables = {
  prisma: PrismaClient
}

const searchRouter = new Hono<{ Bindings: Env; Variables: Variables }>()

/**
 * GET /api/search
 *
 * Query params:
 *   q         — search term
 *   type      — comma-separated: startup,founder,investor,product,job
 *   category  — e.g. generative-ai, ai-coding, ai-agents
 *   location  — country code or city slug (US, IN, UK, san-francisco)
 *   stage     — funding stage (seed, series-a, series-b ...)
 *   limit     — page size (default 20)
 *   cursor    — pagination cursor (last id from previous response)
 */
searchRouter.get('/', async (c) => {
  const prisma = c.var.prisma
  const q = c.req.query('q') || ''

  if (q.trim().length < 2) {
    return c.json({
      news: [],
      jobs: [],
      startups: [],
      founders: [],
      investors: [],
      products: []
    })
  }

  const [news, jobs, startups, founders, investors, products] = await Promise.all([
    prisma.$queryRaw`
      SELECT id, title, slug, summary
      FROM news_articles
      WHERE search_vector @@ plainto_tsquery('english', ${q})
        AND status = 'PUBLISHED'
      ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
      LIMIT 5;
    `,
    prisma.$queryRaw`
      SELECT id, title, slug, "roleFamily"
      FROM "Job"
      WHERE search_vector @@ plainto_tsquery('english', ${q})
        AND status = 'ACTIVE'
      ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
      LIMIT 5;
    `,
    prisma.$queryRaw`
      SELECT id, name, slug, "shortDescription"
      FROM "Startup"
      WHERE search_vector @@ plainto_tsquery('english', ${q})
        AND "publishedAt" IS NOT NULL
      ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
      LIMIT 5;
    `,
    prisma.$queryRaw`
      SELECT id, "fullName" as name, slug, "currentRole", bio
      FROM "founders"
      WHERE search_vector @@ plainto_tsquery('english', ${q})
        AND "publishedAt" IS NOT NULL
      ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
      LIMIT 5;
    `,
    prisma.$queryRaw`
      SELECT id, name, slug, description, "investorType"
      FROM "investors"
      WHERE search_vector @@ plainto_tsquery('english', ${q})
        AND "publishedAt" IS NOT NULL
      ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
      LIMIT 5;
    `,
    prisma.$queryRaw`
      SELECT id, name, slug, description, category
      FROM "products"
      WHERE search_vector @@ plainto_tsquery('english', ${q})
        AND "deletedAt" IS NULL
      ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
      LIMIT 5;
    `
  ])

  return c.json({
    news,
    jobs,
    startups,
    founders,
    investors,
    products
  })
})

/**
 * GET /api/search/autocomplete?q=ant
 * Prefix-based autocomplete. Returns max 8 results.
 */
searchRouter.get('/autocomplete', async (c) => {
  const q = c.req.query('q') ?? ''
  const prisma = c.var.prisma

  const searchService = new SearchService(prisma)
  const result = await searchService.autocomplete(q)

  c.header('Cache-Control', 'public, s-maxage=30')
  return c.json(result)
})

/**
 * GET /api/v1/search/suggestions?q={term}&context=jobs|companies
 */
searchRouter.get('/suggestions', async (c) => {
  const q = c.req.query('q')
  const context = c.req.query('context')
  const prisma = c.var.prisma

  if (q === undefined || q === null) {
    return c.json({ error: 'QUERY_REQUIRED' }, 400)
  }

  if (typeof q !== 'string') {
    return c.json({ suggestions: [], query: String(q), total: 0 })
  }

  const trimmedQ = q.trim()

  if (trimmedQ.length === 0) {
    return c.json({ suggestions: [], query: String(q), total: 0 })
  }

  if (trimmedQ.length > 100) {
    return c.json({ error: 'QUERY_TOO_LONG' }, 400)
  }

  const ctx = (context === 'companies') ? 'companies' : 'jobs'

  const searchService = new SearchService(prisma)
  const result = await searchService.getSuggestions(trimmedQ, ctx)

  c.header('Cache-Control', 'public, max-age=60')
  return c.json(result)
})

export { searchRouter }
