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

  const q        = c.req.query('q')
  const type     = c.req.query('type')
  const category = c.req.query('category')
  const location = c.req.query('location')
  const stage    = c.req.query('stage')
  const limit    = c.req.query('limit')
  const cursor   = c.req.query('cursor')

  const searchService = new SearchService(prisma)

  const searchParams: SearchQueryDto = {}
  if (q !== undefined) searchParams.q = q
  if (type !== undefined) searchParams.type = type
  if (category !== undefined) searchParams.category = category
  if (location !== undefined) searchParams.location = location
  if (stage !== undefined) searchParams.stage = stage
  if (limit !== undefined) searchParams.limit = Number(limit)
  if (cursor !== undefined) searchParams.cursor = cursor

  const result = await searchService.search(searchParams)

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json(result)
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
