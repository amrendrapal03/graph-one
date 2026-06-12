import { createHash } from 'node:crypto';
import { prisma } from '#src/config/db.js';
import {
  newsUpsertInputSchema,
  type NewsUpsertInput,
  type NewsListQuery,
  type NewsArticleStatusType,
} from './news.schemas.js';
import { noopReviewAdapter, type NewsReviewPort } from './news.review-port.js';

export const CONFIDENCE_THRESHOLD = 0.75;
export const RELEVANCE_THRESHOLD = 0.70;

let reviewPort: NewsReviewPort = noopReviewAdapter;

export function setReviewPort(port: NewsReviewPort): void {
  reviewPort = port;
}

export function normalizeUrl(raw: string): string {
  const url = new URL(raw);
  url.hash = '';
  url.search = [...url.searchParams].sort(([a], [b]) => a.localeCompare(b))
    .reduce((u, [k, v]) => { u.searchParams.set(k, v); return u; }, new URL(url.origin + url.pathname)).search;
  return (url.origin + url.pathname).replace(/\/+$/, '') + url.search;
}

export function generateSlug(title: string, canonicalUrl: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  const urlHash = createHash('sha256')
    .update(normalizeUrl(canonicalUrl))
    .digest('hex')
    .slice(0, 8);
  return `${base}-${urlHash}`;
}

export function generateContentHash(
  title: string,
  summary: string | null | undefined,
): string {
  const normalised = `${title.toLowerCase().trim()}::${(summary ?? '').toLowerCase().trim()}`;
  return createHash('sha256').update(normalised).digest('hex');
}

export function determineStatus(input: NewsUpsertInput): NewsArticleStatusType {
  const reasons = getReviewReasons(input);
  return reasons.length > 0 ? 'REVIEW_REQUIRED' : 'PUBLISHED';
}

export function getReviewReasons(input: NewsUpsertInput): string[] {
  const reasons: string[] = [];

  if (input.confidenceScore === undefined) {
    reasons.push('confidenceScore missing');
  } else if (input.confidenceScore < CONFIDENCE_THRESHOLD) {
    reasons.push(
      `confidence ${input.confidenceScore} below threshold ${CONFIDENCE_THRESHOLD}`,
    );
  }

  if (input.relevanceScore === undefined) {
    reasons.push('relevanceScore missing');
  } else if (input.relevanceScore < RELEVANCE_THRESHOLD) {
    reasons.push(
      `relevance ${input.relevanceScore} below threshold ${RELEVANCE_THRESHOLD}`,
    );
  }

  try {
    new URL(input.sourceUrl);
  } catch {
    reasons.push('sourceUrl is not a valid URL');
  }

  return reasons;
}

export interface UpsertResult {
  article: {
    id: string;
    slug: string;
    status: string;
    [key: string]: unknown;
  };
  outcome: 'created' | 'updated' | 'duplicate';
  duplicateOfId?: string;
}

export async function upsertNewsArticle(
  rawInput: NewsUpsertInput,
): Promise<UpsertResult> {
  const parsed = newsUpsertInputSchema.parse(rawInput);
  const input = { ...parsed, canonicalUrl: normalizeUrl(parsed.canonicalUrl) };

  const slug = generateSlug(input.title, input.canonicalUrl);
  const contentHash = generateContentHash(input.title, input.summary);

  const hashDuplicate = await (prisma as any).newsArticle.findFirst({
    where: {
      contentHash,
      NOT: { canonicalUrl: input.canonicalUrl },
    },
  });

  if (hashDuplicate) {
    const dup = await (prisma as any).newsArticle.upsert({
      where: { canonicalUrl: input.canonicalUrl },
      create: {
        ...buildCreateData(input, slug, contentHash, 'DUPLICATE'),
        duplicateOfId: hashDuplicate.id,
      },
      update: { status: 'DUPLICATE', duplicateOfId: hashDuplicate.id },
    });
    return { article: dup, outcome: 'duplicate', duplicateOfId: hashDuplicate.id };
  }

  const status = determineStatus(input);
  const reasons = getReviewReasons(input);

  const existing = await (prisma as any).newsArticle.findUnique({
    where: { canonicalUrl: input.canonicalUrl },
  });

  const article = await (prisma as any).$transaction(async (tx: any) => {
    const upserted = await tx.newsArticle.upsert({
      where: { canonicalUrl: input.canonicalUrl },
      create: buildCreateData(input, slug, contentHash, status),
      update: buildUpdateData(input, contentHash),
    });

    if (input.relatedEntities) {
      await tx.newsEntityLink.deleteMany({
        where: { articleId: upserted.id },
      });
      if (input.relatedEntities.length > 0) {
        await tx.newsEntityLink.createMany({
          data: input.relatedEntities.map((e) => ({
            articleId: upserted.id,
            entityType: e.entityType,
            entityId: e.entityId ?? null,
            entityName: e.entityName,
          })),
        });
      }
    }

    return upserted;
  });

  if (status === 'REVIEW_REQUIRED' && reasons.length > 0) {
    await reviewPort.flagArticle({ articleId: article.id, reasons });
  }

  return {
    article,
    outcome: existing ? 'updated' : 'created',
  };
}

export interface PaginatedArticles {
  data: unknown[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function listPublishedArticles(
  query: NewsListQuery,
): Promise<PaginatedArticles> {
  const where: Record<string, unknown> = { status: 'PUBLISHED' };

  if (query.source) {
    where['sourceName'] = { contains: query.source, mode: 'insensitive' };
  }

  if (query.tag) {
    where['tags'] = { has: query.tag };
  }

  if (query.publishedFrom || query.publishedTo) {
    const range: Record<string, Date> = {};
    if (query.publishedFrom) range['gte'] = new Date(query.publishedFrom);
    if (query.publishedTo) range['lte'] = new Date(query.publishedTo);
    where['publishedAt'] = range;
  }

  if (query.entityType || query.entityId) {
    const entityFilter: Record<string, unknown> = {};
    if (query.entityType) entityFilter['entityType'] = query.entityType;
    if (query.entityId) entityFilter['entityId'] = query.entityId;
    where['entityLinks'] = { some: entityFilter };
  }

  const orderBy =
    query.sort === 'trending'
      ? [{ relevanceScore: 'desc' }, { publishedAt: 'desc' }]
      : [{ publishedAt: 'desc' }];

  const skip = (query.page - 1) * query.limit;

  const [data, total] = await Promise.all([
    (prisma as any).newsArticle.findMany({
      where,
      orderBy,
      skip,
      take: query.limit,
      include: { entityLinks: true },
    }),
    (prisma as any).newsArticle.count({ where }),
  ]);

  return {
    data,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  };
}

export async function getPublishedArticleBySlug(
  slug: string,
): Promise<unknown | null> {
  return (prisma as any).newsArticle.findFirst({
    where: { slug, status: 'PUBLISHED' },
    include: { entityLinks: true },
  });
}

function buildCreateData(
  input: NewsUpsertInput,
  slug: string,
  contentHash: string,
  status: NewsArticleStatusType,
) {
  return {
    title: input.title,
    slug,
    summary: input.summary ?? null,
    canonicalUrl: input.canonicalUrl,
    contentHash,
    imageUrl: input.imageUrl ?? null,
    sourceId: input.sourceId ?? null,
    sourceName: input.sourceName,
    sourceUrl: input.sourceUrl,
    author: input.author ?? null,
    publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    collectedAt: new Date(input.collectedAt),
    language: input.language ?? 'en',
    tags: input.tags ?? [],
    status,
    relevanceScore: input.relevanceScore ?? null,
    confidenceScore: input.confidenceScore ?? null,
  };
}

function buildUpdateData(input: NewsUpsertInput, contentHash: string) {
  return {
    title: input.title,
    summary: input.summary ?? null,
    contentHash,
    imageUrl: input.imageUrl ?? null,
    sourceId: input.sourceId ?? null,
    author: input.author ?? null,
    publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    tags: input.tags ?? [],
    relevanceScore: input.relevanceScore ?? null,
    confidenceScore: input.confidenceScore ?? null,
  };
}
