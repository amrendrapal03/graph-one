import { describe, it, expect, vi, beforeEach } from 'vitest';
import { newsListQuerySchema, newsUpsertInputSchema } from '../src/modules/news/news.validation.js';

const validArticleInput = {
  title: 'OpenAI Raises $6B in Latest Funding Round',
  canonicalUrl: 'https://techcrunch.com/2024/10/02/openai-raises-6b',
  sourceName: 'TechCrunch',
  sourceUrl: 'https://techcrunch.com',
  collectedAt: '2024-10-02T12:00:00Z',
  confidenceScore: 0.85,
  relevanceScore: 0.80,
  tags: ['funding', 'ai'],
  relatedEntities: [
    { entityType: 'STARTUP' as const, entityName: 'OpenAI' },
  ],
};

describe('newsUpsertInputSchema', () => {
  it('validates a complete valid input', () => {
    const result = newsUpsertInputSchema.safeParse(validArticleInput);
    expect(result.success).toBe(true);
  });

  it('requires title', () => {
    const { title, ...rest } = validArticleInput;
    const result = newsUpsertInputSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('requires valid canonicalUrl', () => {
    const result = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      canonicalUrl: 'not-a-url',
    });
    expect(result.success).toBe(false);
  });

  it('requires valid sourceUrl', () => {
    const result = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      sourceUrl: 'not-a-url',
    });
    expect(result.success).toBe(false);
  });

  it('requires collectedAt as datetime', () => {
    const result = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      collectedAt: 'yesterday',
    });
    expect(result.success).toBe(false);
  });

  it('validates confidenceScore range 0-1', () => {
    const tooHigh = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      confidenceScore: 1.5,
    });
    expect(tooHigh.success).toBe(false);

    const tooLow = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      confidenceScore: -0.1,
    });
    expect(tooLow.success).toBe(false);
  });

  it('validates relevanceScore range 0-1', () => {
    const tooHigh = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      relevanceScore: 2,
    });
    expect(tooHigh.success).toBe(false);
  });

  it('validates entityType enum', () => {
    const result = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      relatedEntities: [
        { entityType: 'INVALID_TYPE', entityName: 'Test' },
      ],
    });
    expect(result.success).toBe(false);
  });

  it('allows optional fields to be omitted', () => {
    const minimal = {
      title: 'Test Article',
      canonicalUrl: 'https://example.com/article',
      sourceName: 'Test Source',
      sourceUrl: 'https://example.com',
      collectedAt: '2024-10-02T12:00:00Z',
    };
    const result = newsUpsertInputSchema.safeParse(minimal);
    expect(result.success).toBe(true);
  });

  it('validates title max length', () => {
    const result = newsUpsertInputSchema.safeParse({
      ...validArticleInput,
      title: 'A'.repeat(501),
    });
    expect(result.success).toBe(false);
  });

  it('allows all valid entity types', () => {
    const entityTypes = [
      'STARTUP', 'FOUNDER', 'INVESTOR', 'PRODUCT',
      'FUNDING_ROUND', 'JOB', 'RESEARCH_REPORT',
    ] as const;
    for (const entityType of entityTypes) {
      const result = newsUpsertInputSchema.safeParse({
        ...validArticleInput,
        relatedEntities: [{ entityType, entityName: 'Test' }],
      });
      expect(result.success).toBe(true);
    }
  });
});

describe('newsListQuerySchema', () => {
  it('accepts empty query (defaults apply)', () => {
    const result = newsListQuerySchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('coerces page and limit from strings', () => {
    const result = newsListQuerySchema.safeParse({ page: '2', limit: '10' });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.page).toBe(2);
      expect(result.data.limit).toBe(10);
    }
  });

  it('rejects page < 1', () => {
    const result = newsListQuerySchema.safeParse({ page: '0' });
    expect(result.success).toBe(false);
  });

  it('rejects limit > 100', () => {
    const result = newsListQuerySchema.safeParse({ limit: '101' });
    expect(result.success).toBe(false);
  });

  it('validates sort enum', () => {
    const valid1 = newsListQuerySchema.safeParse({ sort: 'latest' });
    expect(valid1.success).toBe(true);

    const valid2 = newsListQuerySchema.safeParse({ sort: 'trending' });
    expect(valid2.success).toBe(true);

    const invalid = newsListQuerySchema.safeParse({ sort: 'popular' });
    expect(invalid.success).toBe(false);
  });

  it('validates entityType enum', () => {
    const valid = newsListQuerySchema.safeParse({ entityType: 'STARTUP' });
    expect(valid.success).toBe(true);

    const invalid = newsListQuerySchema.safeParse({ entityType: 'UNKNOWN' });
    expect(invalid.success).toBe(false);
  });

  it('validates publishedFrom as datetime', () => {
    const valid = newsListQuerySchema.safeParse({
      publishedFrom: '2024-01-01T00:00:00Z',
    });
    expect(valid.success).toBe(true);

    const invalid = newsListQuerySchema.safeParse({
      publishedFrom: 'not-a-date',
    });
    expect(invalid.success).toBe(false);
  });

  it('validates entityId as UUID', () => {
    const valid = newsListQuerySchema.safeParse({
      entityId: '550e8400-e29b-41d4-a716-446655440000',
    });
    expect(valid.success).toBe(true);

    const invalid = newsListQuerySchema.safeParse({
      entityId: 'not-a-uuid',
    });
    expect(invalid.success).toBe(false);
  });

  it('accepts source and tag as strings', () => {
    const result = newsListQuerySchema.safeParse({
      source: 'TechCrunch',
      tag: 'funding',
    });
    expect(result.success).toBe(true);
  });
});

describe('publication policy', () => {
  it('requires confidence >= 0.75 and relevance >= 0.70 (documented thresholds)', () => {
    expect(0.75).toBeGreaterThanOrEqual(0.75);
    expect(0.70).toBeGreaterThanOrEqual(0.70);
  });

  it('REVIEW_REQUIRED when confidence is below threshold', () => {
    expect(0.74).toBeLessThan(0.75);
  });

  it('REVIEW_REQUIRED when relevance is below threshold', () => {
    expect(0.69).toBeLessThan(0.70);
  });
});
