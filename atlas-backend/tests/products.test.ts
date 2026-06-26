import type { PrismaClient } from '@prisma/client'
import { Hono } from 'hono'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Env } from '../src/config/db.js'
import { ModuleError } from '../src/modules/admin-review/errors.js'
import { adminProductApp } from '../src/modules/products/product.routes.js'
import {
  createProduct,
  formatProductForResponse,
  getAllProducts,
  softDeleteProduct,
  upsertProductFromIngestion,
} from '../src/modules/products/product.service.js'

const product = {
  findMany: vi.fn(),
  findFirst: vi.fn(),
  findUnique: vi.fn(),
  count: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
}

const startup = {
  findUnique: vi.fn(),
}

const prisma = { product, startup } as unknown as PrismaClient

const env: Env = {
  DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
  ADMIN_TOKEN: 'test-admin-token',
  INGESTION_TOKEN: 'test-ingestion-token',
}

function buildAdminApp() {
  const app = new Hono<{
    Bindings: Env
    Variables: { prisma: PrismaClient }
  }>()

  app.use('*', async (c, next) => {
    c.set('prisma', prisma)
    await next()
  })
  app.onError((error, c) => {
    if (error instanceof ModuleError) {
      return c.json({ error: { code: error.code, message: error.message } }, error.statusCode as any)
    }
    throw error
  })
  app.route('/api/v1/admin/products', adminProductApp)
  return app
}

describe('Product service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('always excludes soft-deleted products from public listings', async () => {
    product.findMany.mockResolvedValue([])
    product.count.mockResolvedValue(0)

    await getAllProducts(prisma, {
      category: 'AI Coding',
      page: 1,
      limit: 20,
    })

    expect(product.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { deletedAt: null, category: 'AI Coding' },
      }),
    )
  })

  it('creates a product only when its startup exists', async () => {
    startup.findUnique.mockResolvedValue({ id: 'startup-1' })
    product.findUnique.mockResolvedValue(null)
    product.create.mockResolvedValue({ id: 'product-1', slug: 'chatgpt' })

    const created = await createProduct(prisma, {
      startupId: 'startup-1',
      name: 'ChatGPT',
      slug: 'chatgpt',
      screenshotUrls: [],
      features: [],
      isVerified: false,
      isFeatured: false,
    })

    expect(created.id).toBe('product-1')
    expect(startup.findUnique).toHaveBeenCalledWith({
      where: { id: 'startup-1' },
      select: { id: true },
    })
  })

  it('rejects a product when its startup cannot be resolved', async () => {
    startup.findUnique.mockResolvedValue(null)

    await expect(
      createProduct(prisma, {
        startupId: 'missing-startup',
        name: 'Unknown Product',
        screenshotUrls: [],
        features: [],
        isVerified: false,
        isFeatured: false,
      }),
    ).rejects.toMatchObject({ code: 'STARTUP_NOT_FOUND', statusCode: 422 })
  })

  it('soft-deletes a product instead of leaving it publicly visible', async () => {
    product.findUnique.mockResolvedValue({ id: 'product-1', deletedAt: null })
    product.update.mockResolvedValue({ id: 'product-1', deletedAt: new Date() })

    await softDeleteProduct(prisma, 'product-1')

    expect(product.update).toHaveBeenCalledWith({
      where: { id: 'product-1' },
      data: {
        deletedAt: expect.any(Date),
        isVerified: false,
        isFeatured: false,
      },
    })
  })

  it('updates and revives a matching product during repeated ingestion', async () => {
    startup.findUnique.mockResolvedValue({ id: 'startup-1' })
    product.findUnique.mockResolvedValue({ id: 'product-1', slug: 'chatgpt', deletedAt: new Date() })
    product.update.mockResolvedValue({ id: 'product-1', slug: 'chatgpt' })

    const result = await upsertProductFromIngestion(prisma, {
      startupId: 'startup-1',
      sourceId: 'source-1',
      name: 'ChatGPT',
      slug: 'chatgpt',
      screenshotUrls: [],
      features: ['Chat'],
      confidenceScore: 0.96,
    })

    expect(result.action).toBe('updated')
    expect(product.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'product-1' },
        data: expect.objectContaining({ deletedAt: null, confidenceScore: 0.96 }),
      }),
    )
  })

  it('formats product responses with frontend-friendly metadata and safe defaults', () => {
    const formatted = formatProductForResponse({
      id: 'product-1',
      startupId: 'startup-1',
      name: 'Cursor',
      slug: 'cursor',
      description: 'AI-first code editor.',
      about: null,
      website: 'https://cursor.com/',
      logoUrl: null,
      category: 'AI code editor',
      displayCategory: 'Code',
      launchDate: new Date('1970-01-01T00:00:00.000Z'),
      features: ['Code completion'],
      useCases: ['Software development', 'Debugging'],
      savesCount: 8300,
      likesCount: 1200,
      commentsCount: 173,
      trendingRank: 1,
      collectionsCount: 34,
      twitterUrl: 'https://twitter.com/cursor_ai',
      linkedinUrl: 'https://linkedin.com/company/anysphere',
      rawValues: {
        use_cases: ['Fallback use case'],
        twitter: '@fallback',
        linkedin: 'Fallback',
      },
      startup: {
        id: 'startup-1',
        name: 'Anysphere',
        slug: 'anysphere',
        foundedYear: 2022,
        status: 'Active',
        hqLocation: { country: 'United States' },
      },
      alternativesFrom: [
        {
          productTo: {
            id: 'product-2',
            slug: 'github-copilot',
            name: 'GitHub Copilot',
            website: 'https://github.com/features/copilot',
            logoUrl: null,
            startup: { name: 'GitHub' },
          },
        },
      ],
      alternativesTo: [],
    })

    expect(formatted.launchDate).toBeNull()
    expect(formatted.logoUrl).toBe('https://www.google.com/s2/favicons?sz=128&domain=cursor.com')
    expect(formatted.category).toBe('Code')
    expect(formatted.categoryRaw).toBe('AI code editor')
    expect(formatted.categories).toEqual(['Code', 'AI code editor'])
    expect(formatted.company).toBe('Anysphere')
    expect(formatted.foundedYear).toBe(2022)
    expect(formatted.country).toBe('United States')
    expect(formatted.useCases).toEqual(['Software development', 'Debugging'])
    expect(formatted.twitter).toBe('https://twitter.com/cursor_ai')
    expect(formatted.linkedin).toBe('https://linkedin.com/company/anysphere')
    expect(formatted.alternatives).toEqual([
      expect.objectContaining({
        slug: 'github-copilot',
        name: 'GitHub Copilot',
        maker: 'GitHub',
        domain: 'github.com',
      }),
    ])
    expect(formatted.savesCount).toBe(8300)
    expect(formatted.likesCount).toBe(1200)
    expect(formatted.commentsCount).toBe(173)
    expect(formatted.collectionsCount).toBe(34)
    expect(formatted.trendingRank).toBe(1)
    expect(formatted.saves).toBe('8.3K')
    expect(formatted.likes).toBe('1.2K')
    expect(formatted.comments).toBe('173')
    expect(formatted.collections).toBe(34)
    expect(formatted.trending).toBe('#1')
  })
})

describe('Product admin route security', () => {
  it('rejects requests without ADMIN_TOKEN', async () => {
    const response = await buildAdminApp().request(
      '/api/v1/admin/products',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ startupId: 'startup-1', name: 'ChatGPT' }),
      },
      env,
    )

    expect(response.status).toBe(401)
  })

  it('rejects requests with an invalid ADMIN_TOKEN', async () => {
    const response = await buildAdminApp().request(
      '/api/v1/admin/products',
      {
        method: 'POST',
        headers: {
          Authorization: 'Bearer wrong-token',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ startupId: 'startup-1', name: 'ChatGPT' }),
      },
      env,
    )

    expect(response.status).toBe(403)
  })
})
