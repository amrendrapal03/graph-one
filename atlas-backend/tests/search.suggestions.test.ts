import { describe, expect, it, vi } from 'vitest'
import { Hono } from 'hono'
import { searchRouter } from '../src/modules/search/search.router.js'
import type { AppEnv } from '../src/app.js'

describe('Search Suggestions Router', () => {
  const app = new Hono<AppEnv>()

  app.use('*', async (c, next) => {
    // Mock Prisma Client
    c.set('prisma', {
      $queryRaw: vi.fn().mockResolvedValue([]),
    } as any)
    await next()
  })

  app.route('/api/v1/search', searchRouter)

  it('returns 400 for missing q', async () => {
    const res = await app.request('/api/v1/search/suggestions')
    expect(res.status).toBe(400)
    const json = await res.json() as any
    expect(json.error).toBe('QUERY_REQUIRED')
  })

  it('returns empty suggestions for empty q', async () => {
    const res = await app.request('/api/v1/search/suggestions?q=')
    expect(res.status).toBe(200)
    const json = await res.json() as any
    expect(json.suggestions).toEqual([])
  })

  it('returns empty suggestions for whitespace-only q', async () => {
    const res = await app.request('/api/v1/search/suggestions?q=%20%20%20%20')
    expect(res.status).toBe(200)
    const json = await res.json() as any
    expect(json.suggestions).toEqual([])
  })

  it('returns 400 for query longer than 100 chars', async () => {
    const longQ = 'a'.repeat(101)
    const res = await app.request(`/api/v1/search/suggestions?q=${longQ}`)
    expect(res.status).toBe(400)
    const json = await res.json() as any
    expect(json.error).toBe('QUERY_TOO_LONG')
  })

  it('passes valid query and context=jobs', async () => {
    const res = await app.request('/api/v1/search/suggestions?q=test&context=jobs')
    expect(res.status).toBe(200)
    const json = await res.json() as any
    expect(Array.isArray(json.suggestions)).toBe(true)
  })

  it('passes valid query and context=companies', async () => {
    const res = await app.request('/api/v1/search/suggestions?q=test&context=companies')
    expect(res.status).toBe(200)
    const json = await res.json() as any
    expect(Array.isArray(json.suggestions)).toBe(true)
  })
})
