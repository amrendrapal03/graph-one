import { z } from 'zod';

export const NEWS_ARTICLE_STATUSES = [
  'INGESTED',
  'DUPLICATE',
  'REVIEW_REQUIRED',
  'PUBLISHED',
  'REJECTED',
  'ARCHIVED',
] as const;

export const NEWS_ENTITY_TYPES = [
  'STARTUP',
  'FOUNDER',
  'INVESTOR',
  'PRODUCT',
  'FUNDING_ROUND',
  'JOB',
  'RESEARCH_REPORT',
] as const;

export type NewsArticleStatusType = (typeof NEWS_ARTICLE_STATUSES)[number];
export type NewsEntityTypeType = (typeof NEWS_ENTITY_TYPES)[number];

const newsEntityLinkInputSchema = z.object({
  entityType: z.enum(NEWS_ENTITY_TYPES),
  entityId: z.string().optional(),
  entityName: z.string().min(1),
});

export const newsUpsertInputSchema = z.object({
  title: z.string().min(1).max(500),
  summary: z.string().max(5000).optional(),
  canonicalUrl: z.string().url(),
  imageUrl: z.string().url().optional(),
  sourceId: z.string().optional(),
  sourceName: z.string().min(1),
  sourceUrl: z.string().url(),
  author: z.string().optional(),
  publishedAt: z.string().datetime().optional(),
  collectedAt: z.string().datetime(),
  language: z.string().max(10).optional(),
  tags: z.array(z.string()).optional(),
  relevanceScore: z.number().min(0).max(1).optional(),
  confidenceScore: z.number().min(0).max(1).optional(),
  relatedEntities: z.array(newsEntityLinkInputSchema).optional(),
});

export type NewsUpsertInput = z.infer<typeof newsUpsertInputSchema>;

export const newsListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  source: z.string().optional(),
  tag: z.string().optional(),
  entityType: z.enum(NEWS_ENTITY_TYPES).optional(),
  entityId: z.string().optional(),
  publishedFrom: z.string().datetime().optional(),
  publishedTo: z.string().datetime().optional(),
  sort: z.enum(['latest', 'trending']).default('latest'),
});

export type NewsListQuery = z.infer<typeof newsListQuerySchema>;

export const newsSlugParamsSchema = z.object({
  slug: z.string().min(1),
});
