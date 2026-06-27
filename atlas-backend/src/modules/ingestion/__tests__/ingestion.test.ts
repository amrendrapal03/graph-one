import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ZodError } from 'zod';

const {
  mockSource,
  mockIngestionRun,
  mockSourceClaim,
  mockAdminReviewItem,
  mockStartup,
  mockProduct,
  mockPrisma,
} = vi.hoisted(() => {
  const mockSource = {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    count: vi.fn(),
    groupBy: vi.fn(),
  };

  const mockIngestionRun = {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    count: vi.fn(),
    groupBy: vi.fn(),
  };

  const mockSourceClaim = {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
    createMany: vi.fn(),
    groupBy: vi.fn(),
    count: vi.fn(),
    aggregate: vi.fn(),
  };

  const mockAdminReviewItem = {
    create: vi.fn(),
    createMany: vi.fn(),
  };

  const mockStartup = {
    findFirst: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    upsert: vi.fn(),
  };

  const mockProduct = {
    findFirst: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  };

  const mockPrisma = {
    source: mockSource,
    ingestionRun: mockIngestionRun,
    sourceClaim: mockSourceClaim,
    adminReviewItem: mockAdminReviewItem,
    startup: mockStartup,
    product: mockProduct,
    investor: {
      findFirst: vi.fn(),
      create: vi.fn(),
    },
    fundingRound: {
      create: vi.fn(),
    },
    fundingParticipant: {
      create: vi.fn(),
    },
    $transaction: vi.fn(),
  };

  return {
    mockSource,
    mockIngestionRun,
    mockSourceClaim,
    mockAdminReviewItem,
    mockStartup,
    mockProduct,
    mockPrisma,
  };
});

vi.mock('#src/config/db.js', () => ({ prisma: mockPrisma }));

import {
  checkValuesConflict,
  submitClaims,
  getClaims,
} from '../ingestion.claims.service.js';
import {
  createSource,
  updateSource,
  getSources,
  getSourceById,
  createRun,
  completeRun,
  getRuns,
  getRunById,
} from '../ingestion.service.js';
import { getPipelineStats } from '../ingestion.stats.service.js';
import {
  submitCrawlerRecordHandler,
  resolveEntityId,
} from '../ingestion.controller.js';
import {
  RegisterSourceSchema,
  SubmitClaimsSchema,
  InvestorEnvelopeSchema,
} from '../ingestion.schema.js';
import * as investorService from '../../investor/investor.service.js';

describe('Ingestion Schemas - score contracts', () => {
  it('accepts decimal scores between zero and one', () => {
    expect(() =>
      RegisterSourceSchema.parse({
        name: 'Source 1',
        source_type: 'api',
        credibility_score: 0.9,
        robots_policy: 'allowed',
        refresh_frequency: 'daily',
      })
    ).not.toThrow();

    expect(() =>
      SubmitClaimsSchema.parse({
        run_id: '11111111-1111-4111-8111-111111111111',
        claims: [
          {
            source_id: '22222222-2222-4222-8222-222222222222',
            entity_type: 'STARTUP',
            entity_id: '33333333-3333-4333-8333-333333333333',
            field_name: 'funding',
            raw_value: '100',
            confidence_score: 0.95,
          },
        ],
      })
    ).not.toThrow();
  });

  it('rejects legacy percentage scores above one', () => {
    expect(() =>
      RegisterSourceSchema.parse({
        name: 'Source 1',
        source_type: 'api',
        credibility_score: 90,
        robots_policy: 'allowed',
        refresh_frequency: 'daily',
      })
    ).toThrow(ZodError);

    expect(() =>
      SubmitClaimsSchema.parse({
        run_id: '11111111-1111-4111-8111-111111111111',
        claims: [
          {
            source_id: '22222222-2222-4222-8222-222222222222',
            entity_type: 'STARTUP',
            entity_id: '33333333-3333-4333-8333-333333333333',
            field_name: 'funding',
            raw_value: '100',
            confidence_score: 95,
          },
        ],
      })
    ).toThrow(ZodError);
  });
});

describe('Ingestion Claims Service - checkValuesConflict', () => {
  it('identifies conflicts in numeric values when difference is > 5%', () => {
    // 100 vs 106 is 6% diff
    expect(checkValuesConflict({ raw_value: '106' }, { rawValue: '100' })).toBe(true);
    // 100 vs 104 is 4% diff
    expect(checkValuesConflict({ raw_value: '104' }, { rawValue: '100' })).toBe(false);
  });

  it('identifies conflicts in text values on string mismatch', () => {
    expect(checkValuesConflict({ raw_value: 'OpenAI' }, { rawValue: 'Anthropic' })).toBe(true);
    expect(checkValuesConflict({ raw_value: 'OpenAI' }, { rawValue: 'OpenAI' })).toBe(false);
  });

  it('ignores conflict checks if either value is missing', () => {
    expect(checkValuesConflict({ raw_value: null }, { rawValue: 'Value' })).toBe(false);
    expect(checkValuesConflict({ raw_value: 'Value' }, { rawValue: null })).toBe(false);
  });
});

describe('Ingestion Service - sources and runs CRUD', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createSource', () => {
    it('successfully creates a source if name is unique', async () => {
      mockSource.findUnique.mockResolvedValue(null);
      mockSource.create.mockResolvedValue({ id: 's-1', name: 'Source 1' });

      const res = await createSource(mockPrisma as any, {
        name: 'Source 1',
        source_type: 'api',
        credibility_score: 0.9,
        robots_policy: 'allowed',
        refresh_frequency: 'daily',
      });

      expect(res.name).toBe('Source 1');
      expect(mockSource.create).toHaveBeenCalledOnce();
      expect(mockSource.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          credibilityScore: 0.9,
          robotsPolicy: 'allowed',
          refreshFrequency: 'daily',
        }),
      });
    });

    it('throws error if source name is already taken', async () => {
      mockSource.findUnique.mockResolvedValue({ id: 's-1', name: 'Source 1' });

      await expect(
        createSource(mockPrisma as any, {
          name: 'Source 1',
          source_type: 'api',
          credibility_score: 0.9,
          robots_policy: 'allowed',
          refresh_frequency: 'daily',
        })
      ).rejects.toThrow('Source with name "Source 1" already exists');
    });
  });

  describe('completeRun State Machine', () => {
    it('allows transition from pending to running', async () => {
      mockIngestionRun.findUnique.mockResolvedValue({
        id: 'run-1',
        status: 'pending',
      });
      mockIngestionRun.update.mockResolvedValue({
        id: 'run-1',
        status: 'running',
      });

      const res = await completeRun(mockPrisma as any, 'run-1', { status: 'running' });
      expect(res.status).toBe('running');
    });

    it('allows transition from running to completed', async () => {
      mockIngestionRun.findUnique.mockResolvedValue({
        id: 'run-1',
        status: 'running',
      });
      mockIngestionRun.update.mockResolvedValue({
        id: 'run-1',
        status: 'completed',
      });

      const res = await completeRun(mockPrisma as any, 'run-1', { status: 'completed' });
      expect(res.status).toBe('completed');
    });

    it('denies illegal transition from pending to completed', async () => {
      mockIngestionRun.findUnique.mockResolvedValue({
        id: 'run-1',
        status: 'pending',
      });

      await expect(completeRun(mockPrisma as any, 'run-1', { status: 'completed' })).rejects.toThrow(
        'Cannot transition ingestion run from "pending" to "completed"'
      );
    });
  });
});

describe('Ingestion Service - score filters', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('passes source credibility filters using the shared decimal scale', async () => {
    mockSource.findMany.mockResolvedValue([]);

    await getSources(mockPrisma as any, { credibility_min: 0.8 });

    expect(mockSource.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          credibilityScore: { gte: 0.8 },
        }),
      }),
    );
  });

  it('passes claim confidence filters using the shared decimal scale', async () => {
    mockSourceClaim.findMany.mockResolvedValue([]);

    await getClaims(mockPrisma as any, {
      confidence_min: 0.8,
      confidence_max: 0.95,
    });

    expect(mockSourceClaim.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          confidenceScore: { gte: 0.8, lte: 0.95 },
        }),
      }),
    );
  });
});

describe('Ingestion Claims Service - submitClaims', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPrisma.$transaction.mockImplementation(async (cb: any) => cb(mockPrisma));
  });

  it('performs batch claims insert and registers conflict when approved value differs', async () => {
    mockIngestionRun.findUnique.mockResolvedValue({ id: 'run-1' });
    mockSourceClaim.findMany.mockResolvedValue([
      {
        id: 'claim-approved',
        entityId: 'e-1',
        fieldName: 'funding',
        rawValue: '100',
        normalizedValue: '100',
        reviewStatus: 'approved',
      },
    ]);

    mockSourceClaim.createMany.mockResolvedValue({ count: 1 });
    mockAdminReviewItem.createMany.mockResolvedValue({ count: 1 });

    const res = await submitClaims(mockPrisma as any, 'run-1', [
      {
        source_id: 's-1',
        entity_type: 'STARTUP',
        entity_id: 'e-1',
        field_name: 'funding',
        raw_value: '120',
        normalized_value: '120',
        confidence_score: 0.95,
      },
    ]);

    expect(res.inserted).toBe(1);
    expect(res.conflicts_flagged).toBe(1);
    expect(mockAdminReviewItem.createMany).toHaveBeenCalledOnce();
  });
});

describe('Ingestion Stats Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('aggregates correctly and calculates overdue sources and oldest run age', async () => {
    mockSource.count.mockImplementation(async (opts: any) => {
      if (opts?.where?.isActive) return 3;
      return 4;
    });

    mockSource.groupBy.mockResolvedValue([
      { sourceType: 'website', _count: { id: 2 } },
      { sourceType: 'api', _count: { id: 2 } },
    ]);

    mockIngestionRun.count.mockResolvedValue(5);
    mockIngestionRun.groupBy.mockResolvedValue([
      { status: 'completed', _count: { id: 4 } },
      { status: 'failed', _count: { id: 1 } },
    ]);

    mockSourceClaim.count.mockResolvedValue(10);
    mockSourceClaim.groupBy.mockResolvedValue([
      { reviewStatus: 'APPROVED', _count: { id: 8 } },
      { reviewStatus: 'PENDING', _count: { id: 2 } },
    ]);
    mockSourceClaim.aggregate.mockResolvedValue({ _avg: { confidenceScore: 0.855 } });

    const now = new Date();
    const tenHoursAgo = new Date(now.getTime() - 10 * 60 * 60 * 1000);
    const thirtyHoursAgo = new Date(now.getTime() - 30 * 60 * 60 * 1000);
    const nineDaysAgo = new Date(now.getTime() - 9 * 24 * 60 * 60 * 1000);

    mockSource.findMany.mockResolvedValue([
      { id: '1', refreshFrequency: 'daily', runs: [{ finishedAt: tenHoursAgo }] },
      { id: '2', refreshFrequency: 'daily', runs: [{ finishedAt: thirtyHoursAgo }] },
      { id: '3', refreshFrequency: 'weekly', runs: [{ finishedAt: nineDaysAgo }] },
    ]);

    const stats = await getPipelineStats(mockPrisma as any);

    expect(stats.sources.total).toBe(4);
    expect(stats.sources.active).toBe(3);
    expect(stats.claims.approved).toBe(8);
    expect(stats.claims.pending_review).toBe(2);
    expect(stats.claims.avg_confidence).toBe(0.855);
    expect(stats.freshness.sources_overdue).toBe(2);
    expect(stats.freshness.oldest_run_hours).toBe(9 * 24); // oldest finished is nineDaysAgo
  });
});

describe('Ingestion Controller - submitCrawlerRecordHandler', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('validates a NEWS_ARTICLE payload and routes to News and Claim ports', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'NEWS_ARTICLE',
      source: {
        name: 'TechCrunch',
        url: 'https://techcrunch.com',
        credibilityScore: 0.85,
      },
      content: {
        title: 'OpenAI releases new search engine',
        url: 'https://techcrunch.com/openai-search',
        summary: 'Search engine summary',
        publishedAt: '2026-06-12T10:00:00Z',
      },
      relatedEntities: [
        {
          entityType: 'STARTUP',
          entityName: 'OpenAI',
        },
      ],
      extractedClaims: [
        {
          entityType: 'PRODUCT',
          entityName: 'SearchGPT',
          fieldName: 'releaseDate',
          rawValue: 'June 12, 2026',
          normalizedValue: '2026-06-12',
          confidenceScore: 0.9,
        },
      ],
      collectedAt: '2026-06-12T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue({
      id: 'tc-source-id',
      name: 'TechCrunch',
      rootUrl: 'https://techcrunch.com',
    });

    const mockNewsPort = {
      upsertNewsArticle: vi.fn().mockResolvedValue({ id: 'a-1' }),
    };

    const mockClaimsPort = {
      createSourceClaim: vi.fn().mockResolvedValue({ id: 'c-1' }),
    };

    const mockRequest = {
      json: vi.fn().mockResolvedValue(payload),
    };

    const mockReply = {
      json: vi.fn().mockImplementation((data, status) => {
        mockReply.statusCode = status;
        mockReply.body = data;
        return { data, status };
      }),
      statusCode: 200,
      body: null as any,
    };

    const mockContext = {
      req: mockRequest,
      var: { prisma: mockPrisma },
      json: mockReply.json,
    } as any;

    await submitCrawlerRecordHandler(mockContext, mockNewsPort as any, mockClaimsPort as any);

    expect(mockNewsPort.upsertNewsArticle).toHaveBeenCalledOnce();
    expect(mockClaimsPort.createSourceClaim).toHaveBeenCalledOnce();
    expect(mockReply.statusCode).toBe(200);
    expect(mockReply.body).toEqual(
      expect.objectContaining({
        success: true,
        record_type: 'NEWS_ARTICLE',
        claims_count: 1,
      })
    );
  });

  it('returns 400 validation error on invalid crawler envelope schema', async () => {
    const invalidPayload = {
      schemaVersion: '1.0',
      recordType: 'NEWS_ARTICLE',
      source: {
        name: '', // should fail validation (min length 1)
        url: 'bad-url',
      },
      collectedAt: 'not-a-date',
    };

    const mockRequest = {
      json: vi.fn().mockResolvedValue(invalidPayload),
    };

    const mockReply = {
      json: vi.fn().mockImplementation((data, status) => {
        mockReply.statusCode = status;
        mockReply.body = data;
        return { data, status };
      }),
      statusCode: 200,
      body: null as any,
    };

    const mockContext = {
      req: mockRequest,
      var: { prisma: mockPrisma },
      json: mockReply.json,
    } as any;

    await submitCrawlerRecordHandler(mockContext);

    expect(mockReply.statusCode).toBe(400);
    expect(mockReply.body.error).toBe('VALIDATION_ERROR');
    expect(mockReply.body.details).toBeInstanceOf(Array);
  });

  it('resolves a startup slug and routes PRODUCT records through the Product port', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'PRODUCT',
      source: {
        name: 'OpenAI Product Page',
        url: 'https://openai.com/chatgpt',
        isOfficial: true,
        credibilityScore: 0.98,
      },
      content: {
        startupSlug: 'openai',
        name: 'ChatGPT',
        slug: 'chatgpt',
        description: 'A conversational AI assistant.',
        website: 'https://chatgpt.com',
        pricingModel: 'FREEMIUM',
        sourceUrl: 'https://openai.com/chatgpt',
        confidenceScore: 0.96,
        rawValues: { pricing: 'Free and paid plans' },
      },
      collectedAt: '2026-06-20T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue({
      id: 'source-1',
      name: 'OpenAI Product Page',
      rootUrl: 'https://openai.com/chatgpt',
    });
    mockStartup.findUnique.mockResolvedValue({ id: 'startup-1', slug: 'openai' });

    const mockProductPort = {
      upsertProduct: vi.fn().mockResolvedValue({
        product: { id: 'product-1', slug: 'chatgpt' },
        action: 'created',
      }),
    };
    const mockContext = {
      req: { json: vi.fn().mockResolvedValue(payload) },
      var: { prisma: mockPrisma },
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    } as any;

    const response = await submitCrawlerRecordHandler(
      mockContext,
      { upsertNewsArticle: vi.fn() } as any,
      { createSourceClaim: vi.fn() } as any,
      mockProductPort as any,
    ) as any;

    expect(mockProductPort.upsertProduct).toHaveBeenCalledWith(
      expect.objectContaining({
        startupId: 'startup-1',
        sourceId: 'source-1',
        name: 'ChatGPT',
        slug: 'chatgpt',
        confidenceScore: 0.96,
      }),
    );
    expect(response.data).toEqual(
      expect.objectContaining({
        success: true,
        record_type: 'PRODUCT',
        action: 'product_created',
        product_id: 'product-1',
      }),
    );
  });

  it('auto-creates an unpublished STUB startup when a PRODUCT startup is missing', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'PRODUCT',
      source: { name: 'Acme Product Page', url: 'https://acme.example/product' },
      content: {
        startupId: 'missing-startup-id',
        startupName: 'Acme AI',
        name: 'Acme Assistant',
      },
      collectedAt: '2026-06-20T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue({
      id: 'source-1',
      name: 'Acme Product Page',
      rootUrl: 'https://acme.example/product',
    });
    mockStartup.findUnique.mockResolvedValue(null);
    mockStartup.findFirst.mockResolvedValue(null);
    mockStartup.upsert.mockResolvedValue({
      id: 'stub-startup-1',
      name: 'Acme AI',
      slug: 'acme-ai',
      status: 'STUB',
    });

    const mockProductPort = {
      upsertProduct: vi.fn().mockResolvedValue({
        product: { id: 'product-1', slug: 'acme-assistant' },
        action: 'created',
      }),
    };
    const mockContext = {
      req: { json: vi.fn().mockResolvedValue(payload) },
      var: { prisma: mockPrisma },
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    } as any;

    const response = await submitCrawlerRecordHandler(
      mockContext,
      { upsertNewsArticle: vi.fn() } as any,
      { createSourceClaim: vi.fn() } as any,
      mockProductPort as any,
    ) as any;

    expect(mockStartup.upsert).toHaveBeenCalledWith({
      where: { slug: 'acme-ai' },
      update: {},
      create: expect.objectContaining({
        name: 'Acme AI',
        slug: 'acme-ai',
        status: 'STUB',
        publishedAt: null,
      }),
    });
    expect(mockProductPort.upsertProduct).toHaveBeenCalledWith(
      expect.objectContaining({ startupId: 'stub-startup-1' }),
    );
    expect(response.data).toEqual(
      expect.objectContaining({ success: true, action: 'product_created' }),
    );
  });

  it('uses an atomic startup upsert for concurrent PRODUCT ingestion', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'PRODUCT',
      source: { name: 'Concurrent Source', url: 'https://concurrent.example/product' },
      content: { startupName: 'Concurrent AI', name: 'Concurrent Product' },
      collectedAt: '2026-06-20T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue({
      id: 'source-1',
      name: 'Concurrent Source',
      rootUrl: 'https://concurrent.example/product',
    });
    mockStartup.findFirst.mockResolvedValue(null);
    mockStartup.upsert.mockResolvedValue({
      id: 'shared-stub-id',
      name: 'Concurrent AI',
      slug: 'concurrent-ai',
      status: 'STUB',
    });
    const mockProductPort = {
      upsertProduct: vi.fn().mockResolvedValue({
        product: { id: 'product-1', slug: 'concurrent-product' },
        action: 'created',
      }),
    };
    const makeContext = () => ({
      req: { json: vi.fn().mockResolvedValue(payload) },
      var: { prisma: mockPrisma },
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    } as any);

    await Promise.all([
      submitCrawlerRecordHandler(
        makeContext(),
        { upsertNewsArticle: vi.fn() } as any,
        { createSourceClaim: vi.fn() } as any,
        mockProductPort as any,
      ),
      submitCrawlerRecordHandler(
        makeContext(),
        { upsertNewsArticle: vi.fn() } as any,
        { createSourceClaim: vi.fn() } as any,
        mockProductPort as any,
      ),
    ]);

    expect(mockStartup.upsert).toHaveBeenCalledTimes(2);
    expect(mockStartup.create).not.toHaveBeenCalled();
    expect(mockProductPort.upsertProduct).toHaveBeenCalledTimes(2);
    expect(mockProductPort.upsertProduct).toHaveBeenCalledWith(
      expect.objectContaining({ startupId: 'shared-stub-id' }),
    );
  });

  it('rejects PRODUCT records when a missing startup has no name for a STUB', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'PRODUCT',
      source: { name: 'Example', url: 'https://example.com' },
      content: { startupSlug: 'missing', name: 'Missing Product' },
      collectedAt: '2026-06-20T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue({
      id: 'source-1',
      name: 'Example',
      rootUrl: 'https://example.com',
    });
    mockStartup.findUnique.mockResolvedValue(null);

    const mockContext = {
      req: { json: vi.fn().mockResolvedValue(payload) },
      var: { prisma: mockPrisma },
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    } as any;

    const response = await submitCrawlerRecordHandler(mockContext) as any;

    expect(response.status).toBe(422);
    expect(response.data.error).toBe('PRODUCT_STARTUP_NOT_FOUND');
  });

  it('stores crawler credibility scores using the database decimal scale', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'ENTITY_PROFILE',
      source: {
        name: 'Official Registry',
        url: 'https://registry.example.com',
        credibilityScore: 0.85,
      },
      content: {
        entityName: 'Example AI',
        entityType: 'STARTUP',
      },
      collectedAt: '2026-06-12T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue(null);
    mockSource.create.mockResolvedValue({
      id: 'registry-source-id',
      name: 'Official Registry',
      rootUrl: 'https://registry.example.com',
    });

    const mockRequest = {
      json: vi.fn().mockResolvedValue(payload),
    };
    const mockReply = {
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    };
    const mockContext = {
      req: mockRequest,
      var: { prisma: mockPrisma },
      json: mockReply.json,
    } as any;

    await submitCrawlerRecordHandler(
      mockContext,
      { upsertNewsArticle: vi.fn() } as any,
      { createSourceClaim: vi.fn() } as any,
    );

    expect(mockSource.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        credibilityScore: 0.85,
      }),
    });
  });

  it('successfully ingests a FUNDING_ROUND record and links startup and investors', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'FUNDING_ROUND',
      source: {
        name: 'Venture Source',
        url: 'https://venturesource.com',
      },
      content: {
        startupSlug: 'openai',
        roundType: 'SERIES_A',
        amountUsd: 10000000,
        announcedAt: '2026-06-12T10:00:00Z',
        investors: [
          { name: 'Sequoia Capital', role: 'LEAD' },
          { name: 'Andreessen Horowitz', role: 'PARTICIPANT' }
        ]
      },
      collectedAt: '2026-06-12T10:05:00Z',
    };

    mockSource.findUnique.mockResolvedValue({
      id: 'source-id',
      name: 'Venture Source',
      rootUrl: 'https://venturesource.com',
    });

    mockStartup.findUnique.mockResolvedValue({ id: 'startup-1', slug: 'openai' });

    mockPrisma.fundingRound.create.mockResolvedValue({ id: 'round-1' });
    mockPrisma.investor.findFirst
      .mockResolvedValueOnce({ id: 'inv-seq' })
      .mockResolvedValueOnce(null);
    mockPrisma.investor.create.mockResolvedValue({ id: 'inv-a16z' });

    mockPrisma.$transaction.mockImplementation(async (cb: any) => cb(mockPrisma));

    const mockRequest = {
      json: vi.fn().mockResolvedValue(payload),
    };
    const mockReply = {
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    };
    const mockContext = {
      req: mockRequest,
      var: { prisma: mockPrisma },
      json: mockReply.json,
    } as any;

    const response = await submitCrawlerRecordHandler(mockContext) as any;

    expect(mockStartup.findUnique).toHaveBeenCalledWith({ where: { slug: 'openai' } });
    expect(mockPrisma.fundingRound.create).toHaveBeenCalledWith({
      data: {
        startupId: 'startup-1',
        roundType: 'SERIES_A',
        amountUsd: 10000000n,
        announcedAt: new Date('2026-06-12T10:00:00Z'),
      }
    });

    expect(mockPrisma.investor.findFirst).toHaveBeenCalledTimes(2);
    expect(mockPrisma.investor.create).toHaveBeenCalledOnce();
    expect(mockPrisma.fundingParticipant.create).toHaveBeenCalledTimes(2);

    expect(response.status).toBe(200);
    expect(response.data).toEqual({
      success: true,
      record_type: 'FUNDING_ROUND',
      action: 'created',
      funding_round_id: 'round-1',
      startup_id: 'startup-1',
    });
  });
  it('validates an INVESTOR payload and routes to investor upsert', async () => {
    const payload = {
      schemaVersion: '1.0',
      recordType: 'INVESTOR',
      source: {
        name: 'Crunchbase Export',
        url: 'https://crunchbase.com/organization/sequoia-capital',
        credibilityScore: 0.85,
      },
      content: {
        name: 'Sequoia Capital',
        slug: 'sequoia-capital',
        investorType: 'VENTURE_CAPITAL',
        websiteUrl: 'https://sequoiacap.com',
        description: 'Global venture capital firm.',
        hqLocation: {
          city: 'Menlo Park',
          country: 'US',
        },
        focusStages: ['seed', 'series-a'],
        focusCategories: ['generative-ai'],
        portfolioCompanies: [
          {
            startupSlug: 'anthropic',
            firstInvestedAt: '2023-05-23T00:00:00.000Z',
          },
        ],
      },
      collectedAt: '2026-06-25T10:00:00.000Z',
    };

    expect(() => InvestorEnvelopeSchema.parse(payload)).not.toThrow();

    mockSource.findUnique.mockResolvedValue({
      id: 'source-1',
      name: 'Crunchbase Export',
      rootUrl: 'https://crunchbase.com/organization/sequoia-capital',
    });

    const upsertSpy = vi.spyOn(investorService, 'upsertInvestorFromIngestion').mockResolvedValue({
      investor: {
        id: 'inv-1',
        slug: 'sequoia-capital',
        name: 'Sequoia Capital',
        investorType: 'VENTURE_CAPITAL',
        websiteUrl: 'https://sequoiacap.com',
        description: 'Global venture capital firm.',
        hqLocation: null,
        focusStages: ['seed', 'series-a'],
        focusCategories: ['generative-ai'],
        portfolioCount: 1,
        dataQualityScore: 0.96,
        lastVerifiedAt: '2026-06-25T10:00:00.000Z',
        status: 'ACTIVE',
        publishedAt: '2026-06-25T10:00:00.000Z',
        entityType: 'INVESTOR',
        createdAt: '2026-06-25T10:00:00.000Z',
        updatedAt: '2026-06-25T10:00:00.000Z',
      },
      action: 'created',
      portfolioLinked: 1,
      fundingLinked: 0,
    });

    const mockContext = {
      req: { json: vi.fn().mockResolvedValue(payload) },
      var: { prisma: mockPrisma },
      json: vi.fn().mockImplementation((data, status) => ({ data, status })),
    } as any;

    const response = await submitCrawlerRecordHandler(
      mockContext,
      { upsertNewsArticle: vi.fn() } as any,
      { createSourceClaim: vi.fn() } as any,
    ) as any;

    expect(upsertSpy).toHaveBeenCalledWith(
      mockPrisma,
      expect.objectContaining({
        name: 'Sequoia Capital',
        slug: 'sequoia-capital',
        investorType: 'VENTURE_CAPITAL',
      }),
    );
    expect(response.data).toEqual(
      expect.objectContaining({
        success: true,
        record_type: 'INVESTOR',
        action: 'created',
        investor_slug: 'sequoia-capital',
        portfolio_linked: 1,
      }),
    );

    upsertSpy.mockRestore();
  });
});

