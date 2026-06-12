import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockNewsArticle, mockNewsEntityLink, mockPrisma } = vi.hoisted(() => {
  const mockNewsArticle = {
    findFirst: vi.fn(),
    findUnique: vi.fn(),
    findMany: vi.fn(),
    upsert: vi.fn(),
    count: vi.fn(),
  };

  const mockNewsEntityLink = {
    deleteMany: vi.fn(),
    createMany: vi.fn(),
  };

  const mockPrisma = {
    newsArticle: mockNewsArticle,
    newsEntityLink: mockNewsEntityLink,
    $transaction: vi.fn(),
  };

  return { mockNewsArticle, mockNewsEntityLink, mockPrisma };
});

vi.mock('#src/config/db.js', () => ({ prisma: mockPrisma }));

import {
  upsertNewsArticle,
  listPublishedArticles,
  getPublishedArticleBySlug,
  generateSlug,
  generateContentHash,
  normalizeUrl,
  determineStatus,
  getReviewReasons,
  CONFIDENCE_THRESHOLD,
  RELEVANCE_THRESHOLD,
} from '../news.service.js';

import type { NewsUpsertInput } from '../news.schemas.js';

function validInput(overrides: Partial<NewsUpsertInput> = {}): NewsUpsertInput {
  return {
    title: 'OpenAI releases GPT-5',
    canonicalUrl: 'https://example.com/gpt5',
    sourceName: 'TechCrunch',
    sourceUrl: 'https://techcrunch.com',
    collectedAt: '2025-01-15T10:00:00Z',
    relevanceScore: 0.9,
    confidenceScore: 0.85,
    ...overrides,
  };
}

const FAKE_ARTICLE = {
  id: 'clx_abc123',
  title: 'OpenAI releases GPT-5',
  slug: 'openai-releases-gpt-5-abc12345',
  status: 'PUBLISHED',
  canonicalUrl: 'https://example.com/gpt5',
  contentHash: 'fakehash',
};

describe('generateSlug', () => {
  it('produces a stable slug from title + url', () => {
    const a = generateSlug('Hello World', 'https://example.com/1');
    const b = generateSlug('Hello World', 'https://example.com/1');
    expect(a).toBe(b);
  });

  it('produces different slugs for different URLs', () => {
    const a = generateSlug('Hello World', 'https://example.com/1');
    const b = generateSlug('Hello World', 'https://example.com/2');
    expect(a).not.toBe(b);
  });

  it('lowercases and strips special characters', () => {
    const slug = generateSlug('AI & ML: The Future!', 'https://x.com/1');
    expect(slug).toMatch(/^ai-ml-the-future-[a-f0-9]{8}$/);
  });

  it('truncates long titles to 80 chars before the hash', () => {
    const longTitle = 'A'.repeat(200);
    const slug = generateSlug(longTitle, 'https://x.com/1');
    const [base] = slug.split(/-(?=[a-f0-9]{8}$)/);
    expect(base!.length).toBeLessThanOrEqual(80);
  });
});

describe('generateContentHash', () => {
  it('produces consistent hashes', () => {
    const a = generateContentHash('Title', 'Summary');
    const b = generateContentHash('Title', 'Summary');
    expect(a).toBe(b);
  });

  it('is case-insensitive', () => {
    const a = generateContentHash('TITLE', 'SUMMARY');
    const b = generateContentHash('title', 'summary');
    expect(a).toBe(b);
  });

  it('handles missing summary', () => {
    const a = generateContentHash('Title', undefined);
    const b = generateContentHash('Title', null);
    expect(a).toBe(b);
  });
});

describe('normalizeUrl', () => {
  it('strips trailing slashes', () => {
    expect(normalizeUrl('https://example.com/article/')).toBe(
      'https://example.com/article',
    );
  });

  it('strips fragments', () => {
    expect(normalizeUrl('https://example.com/article#section')).toBe(
      'https://example.com/article',
    );
  });

  it('produces same result for equivalent URLs', () => {
    const a = normalizeUrl('https://example.com/article/');
    const b = normalizeUrl('https://example.com/article');
    expect(a).toBe(b);
  });
});

describe('determineStatus', () => {
  it('returns PUBLISHED for valid high-confidence input', () => {
    expect(determineStatus(validInput())).toBe('PUBLISHED');
  });

  it('returns PUBLISHED at exact threshold boundary', () => {
    expect(
      determineStatus(
        validInput({
          confidenceScore: CONFIDENCE_THRESHOLD,
          relevanceScore: RELEVANCE_THRESHOLD,
        }),
      ),
    ).toBe('PUBLISHED');
  });

  it('returns REVIEW_REQUIRED when scores are omitted', () => {
    expect(
      determineStatus(
        validInput({ relevanceScore: undefined, confidenceScore: undefined }),
      ),
    ).toBe('REVIEW_REQUIRED');
  });

  it('returns REVIEW_REQUIRED for low confidence', () => {
    expect(determineStatus(validInput({ confidenceScore: 0.3 }))).toBe(
      'REVIEW_REQUIRED',
    );
  });

  it('returns REVIEW_REQUIRED for low relevance', () => {
    expect(determineStatus(validInput({ relevanceScore: 0.2 }))).toBe(
      'REVIEW_REQUIRED',
    );
  });

  it('returns REVIEW_REQUIRED for invalid sourceUrl', () => {
    expect(determineStatus(validInput({ sourceUrl: 'not-a-url' }))).toBe(
      'REVIEW_REQUIRED',
    );
  });
});

describe('getReviewReasons', () => {
  it('returns empty array for passing input', () => {
    expect(getReviewReasons(validInput())).toEqual([]);
  });

  it('flags missing confidenceScore', () => {
    const reasons = getReviewReasons(
      validInput({ confidenceScore: undefined }),
    );
    expect(reasons).toContainEqual('confidenceScore missing');
  });

  it('flags missing relevanceScore', () => {
    const reasons = getReviewReasons(
      validInput({ relevanceScore: undefined }),
    );
    expect(reasons).toContainEqual('relevanceScore missing');
  });

  it('flags invalid sourceUrl', () => {
    const reasons = getReviewReasons(validInput({ sourceUrl: 'bad' }));
    expect(reasons).toContainEqual('sourceUrl is not a valid URL');
  });

  it('lists all reasons when both scores are low', () => {
    const reasons = getReviewReasons(
      validInput({ confidenceScore: 0.1, relevanceScore: 0.1 }),
    );
    expect(reasons).toHaveLength(2);
    expect(reasons[0]).toMatch(/confidence/);
    expect(reasons[1]).toMatch(/relevance/);
  });
});

describe('upsertNewsArticle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPrisma.$transaction.mockImplementation(async (cb: any) =>
      cb(mockPrisma),
    );
  });

  it('creates a PUBLISHED article when input is valid', async () => {
    mockNewsArticle.findFirst.mockResolvedValue(null);
    mockNewsArticle.findUnique.mockResolvedValue(null);
    mockNewsArticle.upsert.mockResolvedValue(FAKE_ARTICLE);

    const result = await upsertNewsArticle(validInput());

    expect(result.outcome).toBe('created');
    expect(result.article.status).toBe('PUBLISHED');
    expect(mockNewsArticle.findFirst).toHaveBeenCalledOnce();
  });

  it('returns duplicate when content hash matches a different URL', async () => {
    mockNewsArticle.findFirst.mockResolvedValue({
      id: 'existing_123',
      canonicalUrl: 'https://other-site.com/same-article',
    });
    mockNewsArticle.upsert.mockResolvedValue({
      ...FAKE_ARTICLE,
      status: 'DUPLICATE',
      duplicateOfId: 'existing_123',
    });

    const result = await upsertNewsArticle(validInput());

    expect(result.outcome).toBe('duplicate');
    expect(result.duplicateOfId).toBe('existing_123');

    const createArg = mockNewsArticle.upsert.mock.calls[0]?.[0]?.create;
    expect(createArg?.duplicateOfId).toBe('existing_123');
  });

  it('updates an existing article on re-ingestion', async () => {
    mockNewsArticle.findFirst.mockResolvedValue(null);
    mockNewsArticle.findUnique.mockResolvedValue(FAKE_ARTICLE);
    mockNewsArticle.upsert.mockResolvedValue(FAKE_ARTICLE);

    const result = await upsertNewsArticle(validInput());

    expect(result.outcome).toBe('updated');
  });

  it('replaces entity links in a transaction', async () => {
    mockNewsArticle.findFirst.mockResolvedValue(null);
    mockNewsArticle.findUnique.mockResolvedValue(null);
    mockNewsArticle.upsert.mockResolvedValue(FAKE_ARTICLE);
    mockNewsEntityLink.deleteMany.mockResolvedValue({ count: 0 });
    mockNewsEntityLink.createMany.mockResolvedValue({ count: 1 });

    await upsertNewsArticle(
      validInput({
        relatedEntities: [
          { entityType: 'STARTUP', entityName: 'OpenAI', entityId: 's_1' },
        ],
      }),
    );

    expect(mockNewsEntityLink.deleteMany).toHaveBeenCalledWith({
      where: { articleId: FAKE_ARTICLE.id },
    });
    expect(mockNewsEntityLink.createMany).toHaveBeenCalledOnce();
  });

  it('rejects invalid input', async () => {
    await expect(
      upsertNewsArticle({ title: '' } as any),
    ).rejects.toThrow();
  });
});

describe('listPublishedArticles', () => {
  beforeEach(() => vi.clearAllMocks());

  it('queries only PUBLISHED articles', async () => {
    mockNewsArticle.findMany.mockResolvedValue([]);
    mockNewsArticle.count.mockResolvedValue(0);

    const result = await listPublishedArticles({
      page: 1,
      limit: 20,
      sort: 'latest',
    });

    expect(result.pagination.total).toBe(0);

    const whereArg = mockNewsArticle.findMany.mock.calls[0]?.[0]?.where;
    expect(whereArg?.status).toBe('PUBLISHED');
  });

  it('applies source filter', async () => {
    mockNewsArticle.findMany.mockResolvedValue([]);
    mockNewsArticle.count.mockResolvedValue(0);

    await listPublishedArticles({
      page: 1,
      limit: 20,
      sort: 'latest',
      source: 'TechCrunch',
    });

    const whereArg = mockNewsArticle.findMany.mock.calls[0]?.[0]?.where;
    expect(whereArg?.sourceName).toEqual({
      contains: 'TechCrunch',
      mode: 'insensitive',
    });
  });

  it('applies tag filter', async () => {
    mockNewsArticle.findMany.mockResolvedValue([]);
    mockNewsArticle.count.mockResolvedValue(0);

    await listPublishedArticles({
      page: 1,
      limit: 20,
      sort: 'latest',
      tag: 'ai',
    });

    const whereArg = mockNewsArticle.findMany.mock.calls[0]?.[0]?.where;
    expect(whereArg?.tags).toEqual({ has: 'ai' });
  });

  it('applies entity type/id filter', async () => {
    mockNewsArticle.findMany.mockResolvedValue([]);
    mockNewsArticle.count.mockResolvedValue(0);

    await listPublishedArticles({
      page: 1,
      limit: 20,
      sort: 'latest',
      entityType: 'STARTUP',
      entityId: 's_1',
    });

    const whereArg = mockNewsArticle.findMany.mock.calls[0]?.[0]?.where;
    expect(whereArg?.entityLinks).toEqual({
      some: { entityType: 'STARTUP', entityId: 's_1' },
    });
  });

  it('applies date range filter', async () => {
    mockNewsArticle.findMany.mockResolvedValue([]);
    mockNewsArticle.count.mockResolvedValue(0);

    await listPublishedArticles({
      page: 1,
      limit: 20,
      sort: 'latest',
      publishedFrom: '2025-01-01T00:00:00Z',
      publishedTo: '2025-06-01T00:00:00Z',
    });

    const whereArg = mockNewsArticle.findMany.mock.calls[0]?.[0]?.where;
    expect(whereArg?.publishedAt?.gte).toEqual(new Date('2025-01-01T00:00:00Z'));
    expect(whereArg?.publishedAt?.lte).toEqual(new Date('2025-06-01T00:00:00Z'));
  });

  it('uses relevanceScore for trending sort', async () => {
    mockNewsArticle.findMany.mockResolvedValue([]);
    mockNewsArticle.count.mockResolvedValue(0);

    await listPublishedArticles({
      page: 1,
      limit: 20,
      sort: 'trending',
    });

    const orderByArg = mockNewsArticle.findMany.mock.calls[0]?.[0]?.orderBy;
    expect(orderByArg[0]).toEqual({ relevanceScore: 'desc' });
  });

  it('paginates correctly', async () => {
    mockNewsArticle.findMany.mockResolvedValue([FAKE_ARTICLE]);
    mockNewsArticle.count.mockResolvedValue(50);

    const result = await listPublishedArticles({
      page: 3,
      limit: 10,
      sort: 'latest',
    });

    expect(result.pagination).toEqual({
      page: 3,
      limit: 10,
      total: 50,
      totalPages: 5,
    });

    const callArgs = mockNewsArticle.findMany.mock.calls[0]?.[0];
    expect(callArgs?.skip).toBe(20);
    expect(callArgs?.take).toBe(10);
  });
});

describe('getPublishedArticleBySlug', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns article when found', async () => {
    mockNewsArticle.findFirst.mockResolvedValue(FAKE_ARTICLE);

    const result = await getPublishedArticleBySlug('some-slug');

    expect(result).toBe(FAKE_ARTICLE);
    expect(mockNewsArticle.findFirst).toHaveBeenCalledWith({
      where: { slug: 'some-slug', status: 'PUBLISHED' },
      include: { entityLinks: true },
    });
  });

  it('returns null when not found', async () => {
    mockNewsArticle.findFirst.mockResolvedValue(null);

    const result = await getPublishedArticleBySlug('nonexistent');

    expect(result).toBeNull();
  });
});
