import type { PrismaClient, NewsArticle, Prisma } from '@prisma/client';
import type { NewsUpsertInput, NewsListQuery } from './news.validation.js';
import { generateSlug, normalizeUrl, computeContentHash } from './news.utils.js';
import { CONFIDENCE_THRESHOLD, RELEVANCE_THRESHOLD, PAGINATION_DEFAULT_PAGE, PAGINATION_DEFAULT_LIMIT } from './news.constants.js';
import { noopReviewAdapter, type NewsReviewPort } from './news.review-port.js';

function toNullable<T>(value: T | undefined): T | null {
  return value === undefined ? null : value;
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function determineStatus(input: NewsUpsertInput): 'PUBLISHED' | 'REVIEW_REQUIRED' {
  const { confidenceScore, relevanceScore, sourceUrl } = input;

  if (
    confidenceScore !== undefined &&
    relevanceScore !== undefined &&
    confidenceScore >= CONFIDENCE_THRESHOLD &&
    relevanceScore >= RELEVANCE_THRESHOLD &&
    isValidUrl(sourceUrl)
  ) {
    return 'PUBLISHED';
  }

  return 'REVIEW_REQUIRED';
}

export async function upsertNewsArticle(
  prisma: PrismaClient,
  input: NewsUpsertInput,
  reviewPort: NewsReviewPort = noopReviewAdapter,
): Promise<NewsArticle> {
  const normalizedUrl = normalizeUrl(input.canonicalUrl);
  const contentHash = computeContentHash(input.title, input.sourceName, input.canonicalUrl);

  const existingByUrl = await prisma.newsArticle.findUnique({
    where: { canonicalUrl: normalizedUrl },
  });

  if (existingByUrl) {
    const updated = await prisma.newsArticle.update({
      where: { id: existingByUrl.id },
      data: {
        title: input.title,
        summary: input.summary ?? existingByUrl.summary,
        imageUrl: input.imageUrl ?? existingByUrl.imageUrl,
        author: input.author ?? existingByUrl.author,
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : existingByUrl.publishedAt,
        language: input.language ?? existingByUrl.language,
        tags: input.tags ?? existingByUrl.tags,
        relevanceScore: input.relevanceScore ?? existingByUrl.relevanceScore,
        confidenceScore: input.confidenceScore ?? existingByUrl.confidenceScore,
        contentHash,
      },
    });

    if (input.relatedEntities?.length) {
      for (const entity of input.relatedEntities) {
        const existingLink = await prisma.newsEntityLink.findFirst({
          where: {
            articleId: updated.id,
            entityType: entity.entityType,
            entityName: entity.entityName,
          },
        });

        if (existingLink) {
          await prisma.newsEntityLink.update({
            where: { id: existingLink.id },
            data: {
              entityId: toNullable(entity.entityId),
            },
          });
        } else {
          await prisma.newsEntityLink.create({
            data: {
              articleId: updated.id,
              entityType: entity.entityType,
              entityId: toNullable(entity.entityId),
              entityName: entity.entityName,
            },
          });
        }
      }
    }

    return updated;
  }

  const existingByHash = await prisma.newsArticle.findFirst({
    where: { contentHash },
  });

  if (existingByHash) {
    const duplicate = await prisma.newsArticle.create({
      data: {
        title: input.title,
        slug: generateSlug(input.title),
        summary: toNullable(input.summary),
        canonicalUrl: normalizedUrl,
        imageUrl: toNullable(input.imageUrl),
        sourceName: input.sourceName,
        sourceUrl: input.sourceUrl,
        author: toNullable(input.author),
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
        collectedAt: new Date(input.collectedAt),
        language: input.language ?? 'en',
        tags: input.tags ?? [],
        status: 'DUPLICATE',
        relevanceScore: toNullable(input.relevanceScore),
        confidenceScore: toNullable(input.confidenceScore),
        contentHash,
        duplicateOfId: existingByHash.id,
      },
    });
    return duplicate;
  }

  const status = determineStatus(input);
  const slug = generateSlug(input.title);

  const article = await prisma.newsArticle.create({
    data: {
      title: input.title,
      slug,
      summary: toNullable(input.summary),
      canonicalUrl: normalizedUrl,
      imageUrl: toNullable(input.imageUrl),
      sourceName: input.sourceName,
      sourceUrl: input.sourceUrl,
      author: toNullable(input.author),
      publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      collectedAt: new Date(input.collectedAt),
      language: input.language ?? 'en',
      tags: input.tags ?? [],
      status,
      relevanceScore: toNullable(input.relevanceScore),
      confidenceScore: toNullable(input.confidenceScore),
      contentHash,
    },
  });

  if (input.relatedEntities?.length) {
    await prisma.newsEntityLink.createMany({
      data: input.relatedEntities.map((entity) => ({
        articleId: article.id,
        entityType: entity.entityType,
        entityId: toNullable(entity.entityId),
        entityName: entity.entityName,
      })),
    });
  }

  if (status === 'REVIEW_REQUIRED') {
    const reasons: string[] = [];
    if (input.confidenceScore === undefined || input.confidenceScore < CONFIDENCE_THRESHOLD) {
      reasons.push(`Confidence score ${input.confidenceScore ?? 'missing'} below threshold ${CONFIDENCE_THRESHOLD}`);
    }
    if (input.relevanceScore === undefined || input.relevanceScore < RELEVANCE_THRESHOLD) {
      reasons.push(`Relevance score ${input.relevanceScore ?? 'missing'} below threshold ${RELEVANCE_THRESHOLD}`);
    }
    if (!isValidUrl(input.sourceUrl)) {
      reasons.push('Invalid source URL');
    }
    await reviewPort.flagArticle({ articleId: article.id, reasons });
  }

  return article;
}

export async function listPublishedArticles(
  prisma: PrismaClient,
  query: NewsListQuery,
) {
  const page = query.page ?? PAGINATION_DEFAULT_PAGE;
  const limit = query.limit ?? PAGINATION_DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const where: Prisma.NewsArticleWhereInput = {
    status: 'PUBLISHED',
  };

  if (query.source) {
    where.sourceName = { equals: query.source, mode: 'insensitive' };
  }

  if (query.tag) {
    where.tags = { has: query.tag };
  }

  if (query.entityType || query.entityId) {
    where.entityLinks = {
      some: {
        ...(query.entityType ? { entityType: query.entityType } : {}),
        ...(query.entityId ? { entityId: query.entityId } : {}),
      },
    };
  }

  if (query.publishedFrom || query.publishedTo) {
    where.publishedAt = {};
    if (query.publishedFrom) {
      where.publishedAt.gte = new Date(query.publishedFrom);
    }
    if (query.publishedTo) {
      where.publishedAt.lte = new Date(query.publishedTo);
    }
  }

  let orderBy: Prisma.NewsArticleOrderByWithRelationInput;
  if (query.sort === 'trending') {
    orderBy = { relevanceScore: 'desc' };
  } else {
    orderBy = { publishedAt: 'desc' };
  }

  const [articles, total] = await Promise.all([
    prisma.newsArticle.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        entityLinks: {
          select: {
            entityType: true,
            entityId: true,
            entityName: true,
          },
        },
      },
    }),
    prisma.newsArticle.count({ where }),
  ]);

  return {
    data: articles,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getArticleBySlug(prisma: PrismaClient, slug: string) {
  return prisma.newsArticle.findFirst({
    where: { slug, status: 'PUBLISHED' },
    include: {
      entityLinks: {
        select: {
          entityType: true,
          entityId: true,
          entityName: true,
        },
      },
    },
  });
}
