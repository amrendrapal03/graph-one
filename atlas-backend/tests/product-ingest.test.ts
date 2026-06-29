import { describe, expect, it, vi, beforeEach } from 'vitest';
import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import { productIngestRouter } from '../src/modules/ingestion/product/product.ingest.router.js';
import {
  normalizeName,
  normalizeSlug,
  normalizeLaunchDate,
  normalizePricingModel,
  normalizeUrl,
} from '../src/modules/ingestion/product/product.ingest.normalize.js';
import { ProductIngestPayloadSchema } from '../src/modules/ingestion/product/product.ingest.schema.js';
import {
  resolveProductRelations,
  checkProductDuplicate,
  ResolutionError,
} from '../src/modules/ingestion/product/product.ingest.service.js';

const mockPrismaClient = {
  source: {
    findUnique: vi.fn(),
  },
  ingestionRun: {
    findUnique: vi.fn(),
    update: vi.fn(),
  },
  startup: {
    findUnique: vi.fn(),
  },
  category: {
    findUnique: vi.fn(),
  },
  product: {
    findUnique: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  },
  duplicateCandidate: {
    findFirst: vi.fn(),
    create: vi.fn(),
  },
  sourceClaim: {
    findFirst: vi.fn(),
    create: vi.fn(),
    createMany: vi.fn(),
  },
  adminReviewItem: {
    create: vi.fn(),
    createMany: vi.fn(),
  },
  entityChangeOutbox: {
    create: vi.fn(),
  },
  $transaction: vi.fn((cb) => cb(mockPrismaClient)),
};

function buildTestApp() {
  const app = new Hono<{
    Bindings: { INGESTION_TOKEN: string };
    Variables: { prisma: PrismaClient };
  }>();

  app.use('*', async (c, next) => {
    c.set('prisma', mockPrismaClient as any);
    await next();
  });

  app.route('/api/v1/ingestion', productIngestRouter);
  return app;
}

describe('Product Ingestion Normalization', () => {
  it('normalizes launch dates correctly', () => {
    expect(normalizeLaunchDate('2022-11-30').normalized_value).toBe('2022-11-30');
    expect(normalizeLaunchDate('Nov 2022')).toEqual({
      normalized_value: '2022-11-01',
      confidence_adjustment: -10,
      needs_review: false,
    });
    expect(normalizeLaunchDate('invalid-date').normalized_value).toBeNull();
    expect(normalizeLaunchDate('invalid-date').needs_review).toBe(true);
  });

  it('normalizes pricing models correctly', () => {
    expect(normalizePricingModel('FREE').normalized_value).toBe('free');
    expect(normalizePricingModel('freemium ').normalized_value).toBe('freemium');
    expect(normalizePricingModel('Free + $20/mo').normalized_value).toBe('freemium');
    expect(normalizePricingModel('Open Source').normalized_value).toBe('open_source');
    expect(normalizePricingModel('Enterprise only').normalized_value).toBe('enterprise');
    expect(normalizePricingModel('invalid').normalized_value).toBeNull();
    expect(normalizePricingModel('invalid').needs_review).toBe(true);
  });

  it('normalizes urls correctly', () => {
    expect(normalizeUrl('https://chat.openai.com/').normalized_value).toBe('https://chat.openai.com');
    expect(normalizeUrl('chat.openai.com').normalized_value).toBe('https://chat.openai.com');
    expect(normalizeUrl('http://').normalized_value).toBeNull();
    expect(normalizeUrl('http://').needs_review).toBe(true);
  });

  it('normalizes names and slugs correctly', () => {
    expect(normalizeName('  ChatGPT  ')).toBe('ChatGPT');
    expect(normalizeSlug('Claude 3.5 Opus')).toBe('claude-3-5-opus');
  });
});

describe('Product Relations Resolution', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('resolves valid startup and category', async () => {
    mockPrismaClient.startup.findUnique.mockResolvedValue({ id: 'start-123' });
    mockPrismaClient.category.findUnique.mockResolvedValue({ id: 'cat-123' });

    const res = await resolveProductRelations(
      { slug: 'p-1', startup_slug: 'openai', primary_category_slug: 'ai' },
      mockPrismaClient
    );
    expect(res).toEqual({ startup_id: 'start-123', primary_category_id: 'cat-123' });
  });

  it('throws ResolutionError if startup not found', async () => {
    mockPrismaClient.startup.findUnique.mockResolvedValue(null);

    await expect(
      resolveProductRelations(
        { slug: 'p-1', startup_slug: 'openai', primary_category_slug: 'ai' },
        mockPrismaClient
      )
    ).rejects.toThrow(ResolutionError);
  });

  it('throws ResolutionError if category not found', async () => {
    mockPrismaClient.startup.findUnique.mockResolvedValue({ id: 'start-123' });
    mockPrismaClient.category.findUnique.mockResolvedValue(null);

    await expect(
      resolveProductRelations(
        { slug: 'p-1', startup_slug: 'openai', primary_category_slug: 'ai' },
        mockPrismaClient
      )
    ).rejects.toThrow(ResolutionError);
  });
});

describe('Product Duplicate Checking', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not flag slug match as duplicate and allows update', async () => {
    mockPrismaClient.product.findUnique.mockResolvedValue({ id: 'prod-existing' });

    const res = await checkProductDuplicate('chatgpt', 'https://chat.openai.com', mockPrismaClient);
    expect(res.is_duplicate).toBe(false);
    expect(mockPrismaClient.duplicateCandidate.create).not.toHaveBeenCalled();
  });

  it('detects url duplicate and creates candidate', async () => {
    mockPrismaClient.product.findUnique.mockResolvedValue(null);
    mockPrismaClient.product.findFirst.mockResolvedValue({ id: 'prod-existing-url' });
    mockPrismaClient.duplicateCandidate.create.mockResolvedValue({ id: 'dup-2' });

    const res = await checkProductDuplicate('chatgpt-new', 'https://chat.openai.com', mockPrismaClient);
    expect(res.is_duplicate).toBe(true);
    expect(res.match_score).toBe(85.0);
    expect(mockPrismaClient.duplicateCandidate.create).toHaveBeenCalledOnce();
  });

  it('returns false if no duplicate found', async () => {
    mockPrismaClient.product.findUnique.mockResolvedValue(null);
    mockPrismaClient.product.findFirst.mockResolvedValue(null);

    const res = await checkProductDuplicate('chatgpt-new', 'https://chat.openai.com', mockPrismaClient);
    expect(res.is_duplicate).toBe(false);
  });

  it('allows update when slug exists and website belongs to same product, but flags duplicate when website is used by different product', async () => {
    vi.clearAllMocks();

    mockPrismaClient.product.findUnique.mockResolvedValue({ id: 'prod-1', slug: 'chatgpt' });

    // Case: website belongs to same product -> allowed
    mockPrismaClient.product.findFirst.mockResolvedValue({ id: 'prod-1', slug: 'chatgpt' });
    let res = await checkProductDuplicate('chatgpt', 'https://chat.openai.com', mockPrismaClient as any);
    expect(res.is_duplicate).toBe(false);

    // Case: website belongs to different product -> duplicate flagged
    mockPrismaClient.product.findFirst.mockResolvedValue({ id: 'prod-2', slug: 'other' });
    mockPrismaClient.duplicateCandidate.create.mockResolvedValue({ id: 'dup-xyz' });
    res = await checkProductDuplicate('chatgpt', 'https://chat.openai.com', mockPrismaClient as any);
    expect(res.is_duplicate).toBe(true);
    expect(res.existing_product_id).toBe('prod-2');
  });
});

describe('Product Ingestion Payload Validation', () => {
  it('validates a correct payload', () => {
    const payload = {
      source_id: 'a1234567-b123-c123-d123-e1234567890f',
      run_id: 'b1234567-c123-d123-e123-f1234567890f',
      products: [
        {
          name: 'ChatGPT',
          slug: 'chatgpt',
          description: 'Conversational assistant',
          startup_slug: 'openai',
          primary_category_slug: 'conversational-ai',
          pricing_model: 'freemium',
          launch_date: '2022-11-30',
          website_url: 'https://chat.openai.com',
          confidence_score: 95,
          source_url: 'https://openai.com/chatgpt',
          raw_values: {
            name: 'ChatGPT',
          },
        },
      ],
    };
    const result = ProductIngestPayloadSchema.safeParse(payload);
    expect(result.success).toBe(true);
  });

  it('rejects payload with invalid pricing model', () => {
    const payload = {
      source_id: 'a1234567-b123-c123-d123-e1234567890f',
      run_id: 'b1234567-c123-d123-e123-f1234567890f',
      products: [
        {
          name: 'ChatGPT',
          slug: 'chatgpt',
          startup_slug: 'openai',
          primary_category_slug: 'conversational-ai',
          pricing_model: 'invalid_model',
          confidence_score: 95,
          source_url: 'https://openai.com/chatgpt',
          raw_values: {},
        },
      ],
    };
    const result = ProductIngestPayloadSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });
});

describe('Product Ingestion Router', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns 401 if INGESTION_TOKEN is missing or unauthorized', async () => {
    const app = buildTestApp();
    const res = await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });
    expect(res.status).toBe(401);
  });

  it('processes valid product ingestion successfully', async () => {
    mockPrismaClient.source.findUnique.mockResolvedValue({
      id: 'a1234567-b123-c123-d123-e1234567890f',
      name: 'Web',
      sourceType: 'website',
      credibilityScore: 0.9,
      isActive: true,
    });
    mockPrismaClient.ingestionRun.findUnique.mockResolvedValue({
      id: 'b1234567-c123-d123-e123-f1234567890f',
      sourceId: 'a1234567-b123-c123-d123-e1234567890f',
      status: 'pending',
    });
    mockPrismaClient.startup.findUnique.mockResolvedValue({
      id: 'startup-1',
      name: 'OpenAI',
      slug: 'openai',
    });
    mockPrismaClient.category.findUnique.mockResolvedValue({
      id: 'cat-1',
      name: 'AI Models',
      slug: 'conversational-ai',
    });
    mockPrismaClient.product.findUnique.mockResolvedValue(null); // new product
    mockPrismaClient.product.findFirst.mockResolvedValue(null); // duplicate by website_url check
    mockPrismaClient.product.create.mockResolvedValue({
      id: 'prod-1',
      name: 'ChatGPT',
      slug: 'chatgpt',
    });
    mockPrismaClient.duplicateCandidate.findFirst.mockResolvedValue(null);
    mockPrismaClient.sourceClaim.create.mockResolvedValue({
      id: 'claim-1',
      sourceId: 'src-1',
      entityType: 'PRODUCT',
      entityId: 'prod-1',
      entityName: 'ChatGPT',
      fieldName: 'name',
      rawValue: 'ChatGPT',
      normalizedValue: 'ChatGPT',
      confidenceScore: 0.95,
      sourceUrl: 'https://openai.com/chatgpt',
      extractedAt: new Date(),
      reviewStatus: 'APPROVED',
      createdAt: new Date(),
      updatedAt: new Date(),
      source: {
        id: 'src-1',
        name: 'Web',
        sourceType: 'website',
        credibilityScore: 0.9,
      },
    });
    mockPrismaClient.entityChangeOutbox.create.mockResolvedValue({
      id: 'outbox-1',
    });

    const app = buildTestApp();
    const res = await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer super-secret-token',
      },
      body: JSON.stringify({
        source_id: 'a1234567-b123-c123-d123-e1234567890f',
        run_id: 'b1234567-c123-d123-e123-f1234567890f',
        products: [
          {
            name: 'ChatGPT',
            slug: 'chatgpt',
            description: 'Conversational assistant',
            about: 'ChatGPT helps teams write, research, and code.',
            startup_slug: 'openai',
            primary_category_slug: 'conversational-ai',
            display_category: 'Chat',
            pricing_model: 'freemium',
            launch_date: '2022-11-30',
            website_url: 'https://chat.openai.com',
            logo_url: 'https://logo.clearbit.com/openai.com',
            features: ['Chat', 'Reasoning'],
            use_cases: ['Writing assistance', 'Coding help'],
            saves_count: 1200,
            likes_count: 900,
            comments_count: 88,
            trending_rank: 2,
            collections_count: 14,
            twitter_url: 'https://twitter.com/OpenAI',
            linkedin_url: 'https://linkedin.com/company/openai',
            confidence_score: 95,
            source_url: 'https://openai.com/chatgpt',
            raw_values: {
              name: 'ChatGPT',
              use_cases: ['Writing assistance', 'Coding help'],
            },
          },
        ],
      }),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });

    expect(res.status).toBe(200);
    const body = await res.json() as any;
    expect(body.run_id).toBe('b1234567-c123-d123-e123-f1234567890f');
    expect(body.created).toBe(1);
    expect(body.claims_written).toBe(6);
    expect(mockPrismaClient.product.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({
        about: 'ChatGPT helps teams write, research, and code.',
        logoUrl: 'https://logo.clearbit.com/openai.com',
        displayCategory: 'Chat',
        features: ['Chat', 'Reasoning'],
        useCases: ['Writing assistance', 'Coding help'],
        savesCount: 1200,
        likesCount: 900,
        commentsCount: 88,
        trendingRank: 2,
        collectionsCount: 14,
        twitterUrl: 'https://twitter.com/OpenAI',
        linkedinUrl: 'https://linkedin.com/company/openai',
      }),
    }));
  });

  it('returns 422 with formatted validation errors if payload is invalid', async () => {
    const app = buildTestApp();
    const res = await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer super-secret-token',
      },
      body: JSON.stringify({
        source_id: 'invalid-uuid',
        run_id: 'b1234567-c123-d123-e123-f1234567890f',
        products: [
          {
            name: 'C', // too short, min 2
            slug: 'Invalid-Slug!', // regex mismatch
            startup_slug: '',
            primary_category_slug: '',
            pricing_model: 'invalid_model',
            confidence_score: 150, // max 100
            source_url: 'not-a-url',
            raw_values: {},
          },
        ],
      }),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });

    expect(res.status).toBe(422);
    const body = await res.json() as any;
    expect(body.error).toBe('VALIDATION_FAILED');
    expect(body.issues).toBeDefined();
    expect(body.issues.length).toBeGreaterThan(0);

    // Verify format of paths
    const sourceIdIssue = body.issues.find((i: any) => i.field === 'source_id');
    expect(sourceIdIssue).toBeDefined();

    const slugIssue = body.issues.find((i: any) => i.field === 'products[0].slug');
    expect(slugIssue).toBeDefined();
  });

  it('updates an existing product when slug matches (refreshes data)', async () => {
    mockPrismaClient.source.findUnique.mockResolvedValue({
      id: 'a1234567-b123-c123-d123-e1234567890f',
      name: 'Web',
      isActive: true,
    });
    mockPrismaClient.ingestionRun.findUnique.mockResolvedValue({
      id: 'b1234567-c123-d123-e123-f1234567890f',
      sourceId: 'a1234567-b123-c123-d123-e1234567890f',
      status: 'running',
    });
    mockPrismaClient.startup.findUnique.mockResolvedValue({ id: 'startup-1' });
    mockPrismaClient.category.findUnique.mockResolvedValue({ id: 'cat-1' });

    // Simulating existing product with same slug
    mockPrismaClient.product.findUnique.mockResolvedValue({ id: 'prod-1', name: 'Old ChatGPT', slug: 'chatgpt' });
    mockPrismaClient.product.findFirst.mockResolvedValue(null);
    mockPrismaClient.product.update.mockResolvedValue({ id: 'prod-1', name: 'ChatGPT', slug: 'chatgpt' });
    mockPrismaClient.duplicateCandidate.findFirst.mockResolvedValue(null);
    mockPrismaClient.sourceClaim.create.mockResolvedValue({});
    mockPrismaClient.entityChangeOutbox.create.mockResolvedValue({});

    const app = buildTestApp();
    const res = await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer super-secret-token',
      },
      body: JSON.stringify({
        source_id: 'a1234567-b123-c123-d123-e1234567890f',
        run_id: 'b1234567-c123-d123-e123-f1234567890f',
        products: [
          {
            name: 'ChatGPT',
            slug: 'chatgpt',
            description: null,
            about: null,
            startup_slug: 'openai',
            primary_category_slug: 'conversational-ai',
            display_category: null,
            pricing_model: 'freemium',
            launch_date: null,
            website_url: null,
            logo_url: null,
            twitter_url: null,
            linkedin_url: null,
            confidence_score: 95,
            source_url: 'https://openai.com/chatgpt',
            raw_values: {},
          },
        ],
      }),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.created).toBe(0);
    expect(body.updated).toBe(1);
    expect(mockPrismaClient.product.update).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({
        description: null,
        about: null,
        displayCategory: null,
        launchDate: null,
        website: null,
        logoUrl: null,
        twitterUrl: null,
        linkedinUrl: null,
      }),
    }));
  });

  it('returns 422 if run sourceId does not match payload source_id', async () => {
    mockPrismaClient.source.findUnique.mockResolvedValue({
      id: 'a1234567-b123-c123-d123-e1234567890f',
      name: 'Web',
      isActive: true,
    });
    mockPrismaClient.ingestionRun.findUnique.mockResolvedValue({
      id: 'b1234567-c123-d123-e123-f1234567890f',
      sourceId: 'different-source-id',
      status: 'pending',
    });

    const app = buildTestApp();
    const res = await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer super-secret-token',
      },
      body: JSON.stringify({
        source_id: 'a1234567-b123-c123-d123-e1234567890f',
        run_id: 'b1234567-c123-d123-e123-f1234567890f',
        products: [
          {
            name: 'ChatGPT',
            slug: 'chatgpt',
            startup_slug: 'openai',
            primary_category_slug: 'conversational-ai',
            pricing_model: 'freemium',
            confidence_score: 95,
            source_url: 'https://openai.com/chatgpt',
            raw_values: {},
          },
        ],
      }),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });

    expect(res.status).toBe(422);
    const body = (await res.json()) as any;
    expect(body.error).toBe('RUN_SOURCE_MISMATCH');
  });

  it('returns 409 if run is not in pending or running state', async () => {
    mockPrismaClient.source.findUnique.mockResolvedValue({
      id: 'a1234567-b123-c123-d123-e1234567890f',
      name: 'Web',
      isActive: true,
    });
    mockPrismaClient.ingestionRun.findUnique.mockResolvedValue({
      id: 'b1234567-c123-d123-e123-f1234567890f',
      sourceId: 'a1234567-b123-c123-d123-e1234567890f',
      status: 'completed',
    });

    const app = buildTestApp();
    const res = await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer super-secret-token',
      },
      body: JSON.stringify({
        source_id: 'a1234567-b123-c123-d123-e1234567890f',
        run_id: 'b1234567-c123-d123-e123-f1234567890f',
        products: [
          {
            name: 'ChatGPT',
            slug: 'chatgpt',
            startup_slug: 'openai',
            primary_category_slug: 'conversational-ai',
            pricing_model: 'freemium',
            confidence_score: 95,
            source_url: 'https://openai.com/chatgpt',
            raw_values: {},
          },
        ],
      }),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });

    expect(res.status).toBe(409);
    const body = (await res.json()) as any;
    expect(body.error).toBe('INVALID_RUN_STATE');
  });

  it('correctly maps auto-approvals for high confidence claims vs pending reviews for low confidence/conflicts', async () => {
    mockPrismaClient.source.findUnique.mockResolvedValue({
      id: 'a1234567-b123-c123-d123-e1234567890f',
      isActive: true,
    });
    mockPrismaClient.ingestionRun.findUnique.mockResolvedValue({
      id: 'b1234567-c123-d123-e123-f1234567890f',
      sourceId: 'a1234567-b123-c123-d123-e1234567890f',
      status: 'pending',
    });
    mockPrismaClient.startup.findUnique.mockResolvedValue({ id: 'startup-1' });
    mockPrismaClient.category.findUnique.mockResolvedValue({ id: 'cat-1' });
    mockPrismaClient.product.findUnique.mockResolvedValue(null);
    mockPrismaClient.product.findFirst.mockResolvedValue(null);
    mockPrismaClient.product.create.mockResolvedValue({ id: 'prod-1', name: 'ChatGPT', slug: 'chatgpt' });
    mockPrismaClient.duplicateCandidate.findFirst.mockResolvedValue(null);
    mockPrismaClient.sourceClaim.create.mockResolvedValue({});
    mockPrismaClient.entityChangeOutbox.create.mockResolvedValue({});

    const app = buildTestApp();
    await app.request('/api/v1/ingestion/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer super-secret-token',
      },
      body: JSON.stringify({
        source_id: 'a1234567-b123-c123-d123-e1234567890f',
        run_id: 'b1234567-c123-d123-e123-f1234567890f',
        products: [
          {
            name: 'ChatGPT',
            slug: 'chatgpt',
            startup_slug: 'openai',
            primary_category_slug: 'conversational-ai',
            pricing_model: 'freemium',
            confidence_score: 50, // low confidence (50 < 80)
            source_url: 'https://openai.com/chatgpt',
            raw_values: {},
          },
        ],
      }),
    }, {
      INGESTION_TOKEN: 'super-secret-token',
    });

    const calls = mockPrismaClient.sourceClaim.createMany.mock.calls;
    expect(calls.length).toBeGreaterThan(0);
    const insertedClaims = calls[0]![0]!.data;

    const nameClaim = insertedClaims.find((c: any) => c.fieldName === 'name');
    expect(nameClaim?.reviewStatus).toBe('PENDING');

    expect(mockPrismaClient.adminReviewItem.createMany).toHaveBeenCalled();
  });
});
