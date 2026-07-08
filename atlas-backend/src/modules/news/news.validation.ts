import { z } from 'zod';

const entityTypeEnum = z.enum([
  'STARTUP', 'FOUNDER', 'INVESTOR', 'PRODUCT',
  'FUNDING_ROUND', 'JOB', 'RESEARCH_REPORT',
]);

export const newsListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  source: z.string().optional(),
  tag: z.string().optional(),
  entityType: entityTypeEnum.optional(),
  entityId: z.string().min(1).optional(),
  publishedFrom: z.string().datetime({ offset: true }).optional(),
  publishedTo: z.string().datetime({ offset: true }).optional(),
  sort: z.enum(['latest', 'trending']).optional(),
});

export type NewsListQuery = z.infer<typeof newsListQuerySchema>;

export const newsUpsertInputSchema = z.object({
  title: z.string().min(1).max(500),
  summary: z.string().max(2000).optional(),
  canonicalUrl: z.string().url(),
  imageUrl: z.string().url().optional(),
  sourceName: z.string().min(1),
  sourceUrl: z.string().url(),
  author: z.string().max(200).optional(),
  publishedAt: z.string().datetime({ offset: true }).optional(),
  collectedAt: z.string().datetime({ offset: true }),
  language: z.string().max(10).optional(),
  tags: z.array(z.string()).optional(),
  relevanceScore: z.number().min(0).max(1).optional(),
  confidenceScore: z.number().min(0).max(1).optional(),
  relatedEntities: z.array(z.object({
    entityType: entityTypeEnum,
    entityId: z.string().min(1).optional(),
    entityName: z.string().min(1),
  })).optional(),
});

export type NewsUpsertInput = z.infer<typeof newsUpsertInputSchema>;

export const newsSubmitSchema = z.object({
  title: z.string().min(1).max(500),
  canonicalUrl: z.string().url(),
  summary: z.string().max(2000).optional(),
  category: z.string().optional(),
  startupSlug: z.string().min(1).optional(),
});

export type NewsSubmitInput = z.infer<typeof newsSubmitSchema>;

