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

export { searchRouter }
