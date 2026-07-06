import { ZodError } from 'zod';
import { createHash } from 'node:crypto';
import type { PrismaClient } from '@prisma/client';
import * as ingestionService from './ingestion.service.js';
import * as claimsService from './ingestion.claims.service.js';
import * as statsService from './ingestion.stats.service.js';
import {
  RegisterSourceSchema,
  UpdateSourceSchema,
  CreateRunSchema,
  CompleteRunSchema,   
  SubmitClaimsSchema,
  CrawlerEnvelopeSchema,
} from './ingestion.schema.js';
import type {
  NewsIngestionPort,
  NewsUpsertInput,
  ProductIngestionPort,
  ProductUpsertInput,
  ResolvedSourceClaimInput,
  SourceClaimPort,
} from './ingestion.types.js';
import type { Context } from 'hono';
import type { Env } from '../../config/db.js';
import { AdminReviewService, PrismaAdminReviewRepository } from '../admin-review/index.js';
import { upsertProductFromIngestion } from '../products/product.service.js';
import { upsertInvestorFromIngestion } from '../investor/investor.service.js';
import { investorIngestionInputSchema } from '../investor/investor.schema.js';
import {
  handleTimelineMilestone, upsertTimelineMilestone,
  handleOwnershipEntry, upsertOwnershipEntries,
  handleLeadership, upsertLeadership,
  handleAcquisition, upsertAcquisition,
  handleInvestment, upsertInvestment,
  handleCompetitor, upsertCompetitor,
  handleNewsItem, upsertNewsItem,
  handleResearchPaper, upsertResearchPaper,
  handlePatent, upsertPatent,
  handleAlumni, upsertAlumni,
} from './company-profile.handlers.js';

type HonoContext = Context<{
  Bindings: Env;
  Variables: { prisma: PrismaClient };
}>;

// Dynamic port implementation helper functions

function normalizeUrl(raw: string): string {
  try {
    const url = new URL(raw);
    url.hash = '';
    url.search = [...url.searchParams].sort(([a], [b]) => a.localeCompare(b))
      .reduce((u, [k, v]) => { u.searchParams.set(k, v); return u; }, new URL(url.origin + url.pathname)).search;
    return (url.origin + url.pathname).replace(/\/+$/, '') + url.search;
  } catch {
    return raw;
  }
}

function generateSlug(title: string, canonicalUrl: string): string {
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

function generateContentHash(title: string, summary: string | null | undefined): string {
  const normalised = `${title.toLowerCase().trim()}::${(summary ?? '').toLowerCase().trim()}`;
  return createHash('sha256').update(normalised).digest('hex');
}

export async function upsertNewsArticleLocal(prisma: PrismaClient, rawInput: NewsUpsertInput) {
  const canonicalUrl = normalizeUrl(rawInput.canonicalUrl);
  const slug = generateSlug(rawInput.title, canonicalUrl);
  const contentHash = generateContentHash(rawInput.title, rawInput.summary);

  // Check duplicate by content hash
  const hashDuplicate = await prisma.newsArticle.findFirst({
    where: {
      contentHash,
      NOT: { canonicalUrl },
    },
  });

  if (hashDuplicate) {
    const dup = await prisma.newsArticle.upsert({
      where: { canonicalUrl },
      create: {
        title: rawInput.title,
        slug,
        summary: rawInput.summary ?? null,
        canonicalUrl,
        contentHash,
        imageUrl: rawInput.imageUrl ?? null,
        sourceId: rawInput.sourceId ?? null,
        sourceName: rawInput.sourceName,
        sourceUrl: rawInput.sourceUrl,
        author: rawInput.author ?? null,
        publishedAt: rawInput.publishedAt ? new Date(rawInput.publishedAt) : null,
        collectedAt: new Date(rawInput.collectedAt),
        language: rawInput.language ?? 'en',
        tags: rawInput.tags ?? [],
        status: 'DUPLICATE',
        relevanceScore: rawInput.relevanceScore ?? null,
        confidenceScore: rawInput.confidenceScore ?? null,
        duplicateOfId: hashDuplicate.id,
      },
      update: {
        status: 'DUPLICATE',
        duplicateOfId: hashDuplicate.id,
      },
    });
    return { article: dup, outcome: 'duplicate', duplicateOfId: hashDuplicate.id };
  }

  // Determine status
  const isConfidenceLow = rawInput.confidenceScore !== undefined && rawInput.confidenceScore < 0.75;
  const isRelevanceLow = rawInput.relevanceScore !== undefined && rawInput.relevanceScore < 0.70;
  let isUrlInvalid = false;
  try {
    new URL(rawInput.sourceUrl);
  } catch {
    isUrlInvalid = true;
  }
  const status = (isConfidenceLow || isRelevanceLow || isUrlInvalid) ? 'REVIEW_REQUIRED' : 'PUBLISHED';

  const existing = await prisma.newsArticle.findUnique({
    where: { canonicalUrl },
  });

  const article = await prisma.$transaction(async (tx) => {
    const upserted = await tx.newsArticle.upsert({
      where: { canonicalUrl },
      create: {
        title: rawInput.title,
        slug,
        summary: rawInput.summary ?? null,
        canonicalUrl,
        contentHash,
        imageUrl: rawInput.imageUrl ?? null,
        sourceId: rawInput.sourceId ?? null,
        sourceName: rawInput.sourceName,
        sourceUrl: rawInput.sourceUrl,
        author: rawInput.author ?? null,
        publishedAt: rawInput.publishedAt ? new Date(rawInput.publishedAt) : null,
        collectedAt: new Date(rawInput.collectedAt),
        language: rawInput.language ?? 'en',
        tags: rawInput.tags ?? [],
        status,
        relevanceScore: rawInput.relevanceScore ?? null,
        confidenceScore: rawInput.confidenceScore ?? null,
      },
      update: {
        title: rawInput.title,
        summary: rawInput.summary ?? null,
        contentHash,
        imageUrl: rawInput.imageUrl ?? null,
        sourceId: rawInput.sourceId ?? null,
        author: rawInput.author ?? null,
        publishedAt: rawInput.publishedAt ? new Date(rawInput.publishedAt) : null,
        tags: rawInput.tags ?? [],
        relevanceScore: rawInput.relevanceScore ?? null,
        confidenceScore: rawInput.confidenceScore ?? null,
      },
    });

    if (rawInput.relatedEntities) {
      await tx.newsEntityLink.deleteMany({
        where: { articleId: upserted.id },
      });
      if (rawInput.relatedEntities.length > 0) {
        await tx.newsEntityLink.createMany({
          data: rawInput.relatedEntities.map((e) => ({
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

  return {
    article,
    outcome: existing ? 'updated' : 'created',
  };
}

/**
 * Resolves an entity name and type to a database UUID.
 */
export async function resolveEntityId(
  prisma: PrismaClient,
  entityName: string,
  entityType: string
): Promise<string | null> {
  const normalizedType = entityType.toUpperCase();
  const prismaAny = prisma as any;

  const typeToModelMap: Record<string, string> = {
    STARTUP: 'startup',
    FOUNDER: 'founder',
    INVESTOR: 'investor',
    PRODUCT: 'product',
    FUNDING_ROUND: 'fundingRound',
    JOB: 'job',
    RESEARCH_REPORT: 'researchReport',
  };

  const modelName = typeToModelMap[normalizedType];
  if (modelName && prismaAny[modelName]) {
    try {
      const record = await prismaAny[modelName].findFirst({
        where: {
          name: { equals: entityName, mode: 'insensitive' },
        },
      });
      if (record) return record.id;
    } catch {
      // Ignore dynamic query failure
    }
  }

  // Fallback to NewsEntityLink lookup
  try {
    const link = await prismaAny.newsEntityLink.findFirst({
      where: {
        entityName: { equals: entityName, mode: 'insensitive' },
        entityType: normalizedType,
        entityId: { not: null },
      },
    });
    if (link) return link.entityId;
  } catch {
    // Ignore fallback failure
  }

  return null;
}

/**
 * Resolves an incoming source name to a database record.
 */
async function resolveOrCreateSource(
  prisma: PrismaClient,
  sourcePayload: { name: string; url: string; credibilityScore?: number },
  sourceType: 'news' | 'website',
) {
  let dbSource = await prisma.source.findUnique({
    where: { name: sourcePayload.name },
  });

  if (!dbSource) {
    dbSource = await prisma.source.create({
      data: {
        name: sourcePayload.name,
        sourceType,
        rootUrl: sourcePayload.url,
        credibilityScore: sourcePayload.credibilityScore ?? 0.8,
        robotsPolicy: 'allowed',
        refreshFrequency: 'daily',
        isActive: true,
      },
    });
  }
  return dbSource;
}

async function resolveProductStartup(
  prisma: PrismaClient,
  identity: {
    startupId?: string | undefined;
    startupSlug?: string | undefined;
    startupName?: string | undefined;
  },
) {
  if (identity.startupId) {
    const startup = await prisma.startup.findUnique({ where: { id: identity.startupId } });
    if (startup) return startup;
  }
  if (identity.startupSlug) {
    const startup = await prisma.startup.findUnique({ where: { slug: identity.startupSlug } });
    if (startup) return startup;
  }
  if (identity.startupName) {
    const startup = await prisma.startup.findFirst({
      where: { name: { equals: identity.startupName, mode: 'insensitive' } },
    });
    if (startup) return startup;
  }

  const startupName = identity.startupName?.trim();
  if (!startupName) return null;

  const slugSource = identity.startupSlug?.trim() || startupName;
  const normalizedSlug = slugSource
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const startupSlug = normalizedSlug
    || `startup-${createHash('sha256').update(startupName).digest('hex').slice(0, 10)}`;

  return prisma.startup.upsert({
    where: { slug: startupSlug },
    update: {},
    create: {
      name: startupName,
      slug: startupSlug,
      status: 'STUB',
      dataQualityScore: 0,
      profileCompleteness: 0,
      publishedAt: null,
    },
  });
}

// Controller Hono Handlers

export async function getSourcesHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const query = c.req.query();
  const filters: any = {};
  if (query.source_type !== undefined) filters.source_type = query.source_type;
  if (query.is_active !== undefined) filters.is_active = query.is_active === 'true';
  if (query.refresh_frequency !== undefined) filters.refresh_frequency = query.refresh_frequency;
  if (query.credibility_min !== undefined) filters.credibility_min = parseFloat(query.credibility_min);
  if (query.cursor !== undefined) filters.cursor = query.cursor;
  if (query.limit !== undefined) filters.limit = parseInt(query.limit, 10);

  const result = await ingestionService.getSources(prisma, filters);
  return c.json(result, 200);
}

export async function getSourceByIdHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const id = c.req.param('id') as string;
  try {
    const result = await ingestionService.getSourceById(prisma, id);
    return c.json(result, 200);
  } catch (err: any) {
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function createSourceHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  try {
    const body = await c.req.json();
    const parsed = RegisterSourceSchema.parse(body);
    const result = await ingestionService.createSource(prisma, parsed);
    return c.json(result, 201);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({ error: 'VALIDATION_ERROR', details: err.issues }, 400);
    }
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function updateSourceHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const id = c.req.param('id') as string;
  try {
    const body = await c.req.json();
    const parsed = UpdateSourceSchema.parse(body);
    const result = await ingestionService.updateSource(prisma, id, parsed);
    return c.json(result, 200);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({ error: 'VALIDATION_ERROR', details: err.issues }, 400);
    }
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function getRunsHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const query = c.req.query();
  const filters: any = {};
  if (query.source_id !== undefined) filters.source_id = query.source_id;
  if (query.status !== undefined) filters.status = query.status;
  if (query.run_type !== undefined) filters.run_type = query.run_type;
  if (query.from_date !== undefined) filters.from_date = query.from_date;
  if (query.to_date !== undefined) filters.to_date = query.to_date;
  if (query.cursor !== undefined) filters.cursor = query.cursor;
  if (query.limit !== undefined) filters.limit = parseInt(query.limit, 10);

  const result = await ingestionService.getRuns(prisma, filters);
  return c.json(result, 200);
}

export async function getRunByIdHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const id = c.req.param('id') as string;
  try {
    const result = await ingestionService.getRunById(prisma, id);
    return c.json(result, 200);
  } catch (err: any) {
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function createRunHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  try {
    const body = await c.req.json();
    const parsed = CreateRunSchema.parse(body);
    const result = await ingestionService.createRun(prisma, parsed);
    return c.json(result, 201);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({ error: 'VALIDATION_ERROR', details: err.issues }, 400);
    }
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function completeRunHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const id = c.req.param('id') as string;
  try {
    const body = await c.req.json();
    const parsed = CompleteRunSchema.parse(body);
    const result = await ingestionService.completeRun(prisma, id, parsed);
    return c.json(result, 200);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({ error: 'VALIDATION_ERROR', details: err.issues }, 400);
    }
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function submitClaimsHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  try {
    const body = await c.req.json();
    const parsed = SubmitClaimsSchema.parse(body);
    const result = await claimsService.submitClaims(prisma, parsed.run_id, parsed.claims);
    return c.json(result, 200);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({ error: 'VALIDATION_ERROR', details: err.issues }, 400);
    }
    if (err instanceof ingestionService.IngestionError) {
      return c.json({ error: err.code, message: err.message }, err.statusCode as any);
    }
    throw err;
  }
}

export async function getClaimsHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const query = c.req.query();
  const filters: any = {};
  if (query.entity_type !== undefined) filters.entity_type = query.entity_type;
  if (query.entity_id !== undefined) filters.entity_id = query.entity_id;
  if (query.field_name !== undefined) filters.field_name = query.field_name;
  if (query.source_id !== undefined) filters.source_id = query.source_id;
  if (query.review_status !== undefined) filters.review_status = query.review_status;
  if (query.confidence_min !== undefined) filters.confidence_min = parseFloat(query.confidence_min);
  if (query.confidence_max !== undefined) filters.confidence_max = parseFloat(query.confidence_max);
  if (query.cursor !== undefined) filters.cursor = query.cursor;
  if (query.limit !== undefined) filters.limit = parseInt(query.limit, 10);

  const result = await claimsService.getClaims(prisma, filters);
  return c.json(result, 200);
}

export async function getPipelineStatsHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const result = await statsService.getPipelineStats(prisma);
  return c.json(result, 200);
}

export async function submitCrawlerRecordHandler(
  c: HonoContext,
  newsPort?: NewsIngestionPort,
  claimsPort?: SourceClaimPort,
  productPort?: ProductIngestionPort,
) {
  const prisma = c.var.prisma;
  try {
    const body = await c.req.json();
    const envelope = CrawlerEnvelopeSchema.parse(body);
    const { recordType, source, relatedEntities = [], extractedClaims = [], collectedAt } = envelope;

    // 1. Resolve or register source
    const sourceParam: { name: string; url: string; credibilityScore?: number } = {
      name: source.name,
      url: source.url,
    };
    if (source.credibilityScore !== undefined) {
      sourceParam.credibilityScore = source.credibilityScore;
    }
    const dbSource = await resolveOrCreateSource(
      prisma,
      sourceParam,
      recordType === 'NEWS_ARTICLE' ? 'news' : 'website',
    );

    // 2. Resolve related entity names to database IDs
    const resolvedEntities: Array<{ entityType: any; entityName: string; entityId?: string }> = [];
    for (const entity of relatedEntities) {
      const resolvedId = await resolveEntityId(prisma, entity.entityName, entity.entityType);
      const resItem: { entityType: any; entityName: string; entityId?: string } = {
        entityType: entity.entityType,
        entityName: entity.entityName,
      };
      if (resolvedId !== null) {
        resItem.entityId = resolvedId;
      }
      resolvedEntities.push(resItem);
    }

    // Default implementations bound to the request's Prisma client
    const activeNewsPort = newsPort || {
      upsertNewsArticle: async (input: NewsUpsertInput) => {
        return upsertNewsArticleLocal(prisma, input);
      },
    };

    const activeClaimsPort = claimsPort || {
      createSourceClaim: async (input: ResolvedSourceClaimInput) => {
        const adminReviewService = new AdminReviewService(new PrismaAdminReviewRepository(prisma));

        const createClaimInput: any = {
          sourceId: input.sourceId,
          entityType: input.entityType,
          entityName: input.entityName,
          fieldName: input.fieldName,
          rawValue: input.rawValue,
          confidenceScore: input.confidenceScore,
          extractedAt: input.extractedAt,
        };

        if (input.entityId) {
          createClaimInput.entityId = input.entityId;
        }
        if (input.normalizedValue !== undefined) {
          createClaimInput.normalizedValue = input.normalizedValue;
        }
        if (input.sourceUrl) {
          createClaimInput.sourceUrl = input.sourceUrl;
        }
        if (input.forceReview !== undefined) {
          createClaimInput.forceReview = input.forceReview;
        }

        if (input.entityId) {
          const existingApproved = await prisma.sourceClaim.findFirst({
            where: {
              entityId: input.entityId,
              fieldName: input.fieldName,
              reviewStatus: 'APPROVED',
            },
          });
          if (existingApproved) {
            createClaimInput.currentValue = existingApproved.normalizedValue ?? existingApproved.rawValue;
          }
        }

        const result = await adminReviewService.createSourceClaim(createClaimInput, "system");
        return result.claim;
      },
    };

    const activeProductPort: ProductIngestionPort = productPort || {
      upsertProduct: async (input) => upsertProductFromIngestion(prisma, input),
    };

    let productResult: Awaited<ReturnType<ProductIngestionPort['upsertProduct']>> | undefined;

    // 3. Handle routing by Record Type
    if (recordType === 'NEWS_ARTICLE') {
      const { content } = envelope;

      const newsInput: NewsUpsertInput = {
        title: content.title,
        canonicalUrl: content.url,
        sourceName: dbSource.name,
        sourceUrl: dbSource.rootUrl || source.url,
        collectedAt: collectedAt,
      };

      if (dbSource.id !== undefined) newsInput.sourceId = dbSource.id;
      if (content.summary !== undefined) newsInput.summary = content.summary;
      if (content.publishedAt !== undefined) newsInput.publishedAt = content.publishedAt;
      if (resolvedEntities.length > 0) {
        newsInput.relatedEntities = resolvedEntities;
      } else {
        newsInput.relatedEntities = relatedEntities.map((e: any) => {
          const item: { entityType: any; entityName: string; entityId?: string } = {
            entityType: e.entityType,
            entityName: e.entityName,
          };
          return item;
        });
      }

      await activeNewsPort.upsertNewsArticle(newsInput);
    }
    
    if (recordType === 'JOB') {
      const { content } = envelope

      // Find startup by name
      let startup = await prisma.startup.findFirst({
        where: { name: { equals: content.company, mode: 'insensitive' } }
      })

      if (!startup) {
        const slug = content.company
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')

        startup = await prisma.startup.create({
          data: {
            name: content.company,
            slug: slug,
            status: 'STUB',  // marks it as auto-created, not verified
          }
        })
        console.log(`[Ingestion] Auto-created stub startup: ${content.company}`)
      }

      // Check for existing job by sourceUrl
      const existingJob = await prisma.job.findFirst({
        where: { sourceUrl: content.source_url }
      })

      if (existingJob) {
        // Update the existing job with fresh data
        const updatedJob = await prisma.job.update({
          where: { id: existingJob.id },
          data: {
            title: content.title,
            roleFamily: content.role_family ?? null,
            seniority: content.seniority ?? null,
            isRemote: content.is_remote ?? false,
            salaryMinUsd: content.salary_min_usd ?? null,
            salaryMaxUsd: content.salary_max_usd ?? null,
            startupId: startup.id,
            postedAt: content.date ? new Date(content.date) : existingJob.postedAt,
            status: 'ACTIVE',
            description: content.description ?? existingJob.description,
          }
        })

        return c.json({
          success: true,
          record_type: 'JOB',
          action: 'job_updated',
          job_id: updatedJob.id,
          source_id: dbSource.id,
          claims_count: 0,
        })
      }

      // Generate slug for new job
      const jobSlug = `${content.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 60)}-${startup.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .slice(0, 20)}-${Date.now()}`

      // Store new job
      const job = await prisma.job.create({
        data: {
          slug: jobSlug,
          title: content.title,
          roleFamily: content.role_family ?? null,
          seniority: content.seniority ?? null,
          sourceUrl: content.source_url,
          isRemote: content.is_remote ?? false,
          salaryMinUsd: content.salary_min_usd ?? null,
          salaryMaxUsd: content.salary_max_usd ?? null,
          startupId: startup.id,
          postedAt: content.date ? new Date(content.date) : new Date(),
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
          status: 'ACTIVE',
          description: content.description ?? null,
        }
      })

      return c.json({
        success: true,
        record_type: 'JOB',
        action: 'job_created',
        job_id: job.id,
        source_id: dbSource.id,
        claims_count: 0,
      })
    }

    if (recordType === 'INVESTOR') {
      const { content } = envelope;
      const parsedContent = investorIngestionInputSchema.parse({
        ...content,
        publishedAt: content.publishedAt,
        portfolioCompanies: content.portfolioCompanies,
        fundingParticipations: content.fundingParticipations,
      });

      const result = await upsertInvestorFromIngestion(prisma, parsedContent);

      return c.json({
        success: true,
        record_type: 'INVESTOR',
        action: result.action,
        investor_id: result.investor.id,
        investor_slug: result.investor.slug,
        portfolio_linked: result.portfolioLinked,
        funding_linked: result.fundingLinked,
        source_id: dbSource.id,
        claims_count: 0,
      }, 200);
    }

    if (recordType === 'STARTUP') {
      const { content } = envelope;

      const existing = await prisma.startup.findFirst({
        where: { name: { equals: content.name, mode: 'insensitive' } }
      });

      const slug = (content.slug ?? content.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      // Build the data object safely
      const startupData: Record<string, any> = {
        name: content.name,
        status: 'ACTIVE',
      };

      if (content.hqLocation) {
        const locationId = await resolveOrCreateLocation(prisma, content.hqLocation);
        if (locationId) startupData.hqLocationId = locationId;
      } else if (content.hqLocationId !== undefined) {
        startupData.hqLocationId = content.hqLocationId;
      }

      // Resolve categories (array of names) for the many-to-many relation
      let categoryConnect: { id: string }[] = [];
      if (content.categories && Array.isArray(content.categories)) {
        for (const catName of content.categories) {
          const catId = await resolveOrCreateCategory(prisma, catName);
          if (catId) categoryConnect.push({ id: catId });
        }
      }

      // Resolve single primary category
      if (content.primaryCategory) {
        const primaryCatId = await resolveOrCreateCategory(prisma, content.primaryCategory);
        if (primaryCatId) startupData.primaryCategoryId = primaryCatId;
      } else if (content.primaryCategoryId !== undefined) {
        startupData.primaryCategoryId = content.primaryCategoryId;
      }

      if (content.legalName !== undefined) startupData.legalName = content.legalName;
      if (content.websiteUrl !== undefined) startupData.websiteUrl = content.websiteUrl;
      if (content.logoUrl !== undefined) startupData.logoUrl = content.logoUrl;
      if (content.shortDescription !== undefined) startupData.shortDescription = content.shortDescription;
      if (content.longDescription !== undefined) startupData.longDescription = content.longDescription;
      if (content.foundedYear !== undefined) startupData.foundedYear = content.foundedYear;
      if (content.companyStage !== undefined) startupData.companyStage = content.companyStage;
      if (content.employeeRange !== undefined) startupData.employeeRange = content.employeeRange;
      if (content.totalFundingUsd !== undefined) startupData.totalFundingUsd = content.totalFundingUsd;
      if (content.latestValuationUsd !== undefined) startupData.latestValuationUsd = content.latestValuationUsd;

      startupData.lastVerifiedAt = new Date();

      let startup;
      let action: string;

      if (existing) {
        if (existing.status === 'STUB') {
          // Promote STUB → ACTIVE, fill in real data
          startup = await prisma.startup.update({
            where: { id: existing.id },
            data: {
              ...startupData,
              ...(categoryConnect.length > 0 && {
                categories: { connect: categoryConnect }
              }),
            },
          });
          action = 'stub_promoted';
          console.log(`[Ingestion] Promoted STUB startup to ACTIVE: ${content.name}`);
        } else {
          // Already a real profile — just refresh fields without overriding the active status
          const { status, ...updateData } = startupData;
          startup = await prisma.startup.update({
            where: { id: existing.id },
            data: {
              ...updateData,
              ...(categoryConnect.length > 0 && {
                categories: { connect: categoryConnect }
              }),
            },
          });
          action = 'updated';
        }
      } else {
        startup = await prisma.startup.create({
          data: {
            name: content.name,
            slug,
            publishedAt: new Date(),
            ...startupData,
            ...(categoryConnect.length > 0 && {
              categories: { connect: categoryConnect }
            }),
          },
        });
        action = 'created';
      }

      return c.json({
        success: true,
        record_type: 'STARTUP',
        action,
        startup_id: startup.id,
        startup_slug: startup.slug,
        source_id: dbSource.id,
        claims_count: 0,
      }, 200);
    }

    if (recordType === 'STARTUP_FULL') {
      const { content } = envelope;

      // 1. Upsert Startup (same core logic as STARTUP)
      const existing = await prisma.startup.findFirst({
        where: { name: { equals: content.name, mode: 'insensitive' } }
      });

      const slug = (content.slug ?? content.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      const startupData: Record<string, any> = { name: content.name, status: 'ACTIVE' };
      if (content.hqLocation) {
        const locationId = await resolveOrCreateLocation(prisma, content.hqLocation);
        if (locationId) startupData.hqLocationId = locationId;
      } else if (content.hqLocationId !== undefined) {
        startupData.hqLocationId = content.hqLocationId;
      }
      let categoryConnect: { id: string }[] = [];
      if (content.categories && Array.isArray(content.categories)) {
        for (const catName of content.categories) {
          const catId = await resolveOrCreateCategory(prisma, catName);
          if (catId) categoryConnect.push({ id: catId });
        }
      }
      if (content.primaryCategory) {
        const primaryCatId = await resolveOrCreateCategory(prisma, content.primaryCategory);
        if (primaryCatId) startupData.primaryCategoryId = primaryCatId;
      } else if (content.primaryCategoryId !== undefined) {
        startupData.primaryCategoryId = content.primaryCategoryId;
      }
      if (content.legalName !== undefined) startupData.legalName = content.legalName;
      if (content.websiteUrl !== undefined) startupData.websiteUrl = content.websiteUrl;
      if (content.logoUrl !== undefined) startupData.logoUrl = content.logoUrl;
      if (content.shortDescription !== undefined) startupData.shortDescription = content.shortDescription;
      if (content.longDescription !== undefined) startupData.longDescription = content.longDescription;
      if (content.foundedYear !== undefined) startupData.foundedYear = content.foundedYear;
      if (content.companyStage !== undefined) startupData.companyStage = content.companyStage;
      if (content.employeeRange !== undefined) startupData.employeeRange = content.employeeRange;
      if (content.totalFundingUsd !== undefined) startupData.totalFundingUsd = content.totalFundingUsd;
      if (content.latestValuationUsd !== undefined) startupData.latestValuationUsd = content.latestValuationUsd;
      
      // Extended fields
      if (content.verified !== undefined) startupData.verified = content.verified;
      if (content.socialX !== undefined) startupData.socialX = content.socialX;
      if (content.socialLinkedin !== undefined) startupData.socialLinkedin = content.socialLinkedin;
      if (content.socialYoutube !== undefined) startupData.socialYoutube = content.socialYoutube;
      if (content.socialGithub !== undefined) startupData.socialGithub = content.socialGithub;
      if (content.lifecycleStatus !== undefined) startupData.lifecycleStatus = content.lifecycleStatus;

      startupData.lastVerifiedAt = new Date();

      let startup;
      let action: string;

      if (existing) {
        if (existing.status === 'STUB') {
          startup = await prisma.startup.update({
            where: { id: existing.id },
            data: { ...startupData, ...(categoryConnect.length > 0 && { categories: { connect: categoryConnect } }) },
          });
          action = 'promotedFromStub';
        } else {
          const { status, ...updateData } = startupData;
          startup = await prisma.startup.update({
            where: { id: existing.id },
            data: { ...updateData, ...(categoryConnect.length > 0 && { categories: { connect: categoryConnect } }) },
          });
          action = 'updated';
        }
      } else {
        startup = await prisma.startup.create({
          data: {
            name: content.name, slug, publishedAt: new Date(), ...startupData,
            ...(categoryConnect.length > 0 && { categories: { connect: categoryConnect } }),
          },
        });
        action = 'created';
      }

      // 2. Process all optional sub-entity arrays in a transaction
      // We will do best-effort processing: wrap each array item in a try-catch, but wait, Prisma transactions
      // fail entirely if one operation fails. To make it truly best-effort per item without failing the whole txn,
      // we can do the ops outside a transaction, or just do the arrays outside the main transaction, one by one.
      // Wait, the plan said: "Wrap the rest in a single prisma.$transaction... catch it, record the error, and continue processing... The startup-level fields and any well-formed items should still commit."
      // In Prisma, an interactive transaction ($transaction(async tx => ...)) WILL rollback if an error is thrown inside and not caught.
      // If we CATCH the error inside the $transaction and don't rethrow, the transaction WILL commit the successful parts!

      const report: Record<string, { created: number; updated: number; failed: any[] }> = {};

      const runBatch = async (
        tx: any, 
        sectionName: string, 
        items: any[] | undefined, 
        upsertFn: (tx: any, sId: string, item: any) => Promise<any>
      ) => {
        if (!items) return;
        report[sectionName] = { created: 0, updated: 0, failed: [] };
        // For ownership, it's a full replace
        if (sectionName === 'ownership') {
          try {
            const allEntries = items.flatMap(i => i.entries || []);
            await upsertFn(tx, startup.id, allEntries);
            report[sectionName].created = allEntries.length;
          } catch (e: any) {
            report[sectionName].failed.push({ item: 'batch', error: e.message });
          }
          return;
        }

        for (const item of items) {
          try {
            const res = await upsertFn(tx, startup.id, item);
            if (res && res.action === 'updated') {
              report[sectionName].updated++;
            } else {
              report[sectionName].created++;
            }
          } catch (e: any) {
            report[sectionName].failed.push({ item, error: e.message });
          }
        }
      };

      await prisma.$transaction(async (tx) => {
        // We also need product, fundingRound, investor, job. We'll implement inline for those since they require specific ports/logic
        // or just use Prisma directly.

        await runBatch(tx, 'timeline', (content as any).timeline, upsertTimelineMilestone);
        await runBatch(tx, 'ownership', (content as any).ownership, upsertOwnershipEntries);
        await runBatch(tx, 'leadership', (content as any).leadership, upsertLeadership);
        await runBatch(tx, 'acquisitions', (content as any).acquisitions, upsertAcquisition);
        await runBatch(tx, 'investments', (content as any).investments, upsertInvestment);
        await runBatch(tx, 'competitors', (content as any).competitors, upsertCompetitor);
        await runBatch(tx, 'news', (content as any).news, upsertNewsItem);
        await runBatch(tx, 'researchPapers', (content as any).researchPapers, upsertResearchPaper);
        await runBatch(tx, 'patents', (content as any).patents, upsertPatent);
        await runBatch(tx, 'alumni', (content as any).alumni, upsertAlumni);

        // Inline products
        if ((content as any).products) {
          const section = 'products';
          report[section] = { created: 0, updated: 0, failed: [] };
          for (const item of (content as any).products) {
            try {
              // For bulk, use direct Prisma upsert for simplicity since we're inside the transaction
              const pSlug = item.slug ?? generateSlug(item.name, item.website || '');
              await tx.product.upsert({
                where: { slug: pSlug },
                update: {
                  name: item.name,
                  description: item.description,
                  about: item.about,
                  website: item.website,
                  logoUrl: item.logoUrl,
                  category: item.category,
                  pricingModel: item.pricingModel,
                  launchDate: item.launchDate ? new Date(item.launchDate) : null,
                  screenshotUrls: item.screenshotUrls || [],
                  features: item.features || [],
                  sourceUrl: item.sourceUrl,
                  confidenceScore: item.confidenceScore,
                },
                create: {
                  startupId: startup.id,
                  sourceId: dbSource.id,
                  name: item.name,
                  slug: pSlug,
                  description: item.description,
                  about: item.about,
                  website: item.website,
                  logoUrl: item.logoUrl,
                  category: item.category,
                  pricingModel: item.pricingModel,
                  launchDate: item.launchDate ? new Date(item.launchDate) : null,
                  screenshotUrls: item.screenshotUrls || [],
                  features: item.features || [],
                  sourceUrl: item.sourceUrl,
                  confidenceScore: item.confidenceScore,
                }
              });
              report[section].created++;
            } catch (e: any) {
              report[section].failed.push({ item, error: e.message });
            }
          }
        }

        // Inline jobs
        if ((content as any).jobs) {
          const section = 'jobs';
          report[section] = { created: 0, updated: 0, failed: [] };
          for (const item of (content as any).jobs) {
            try {
              // Dedupe by startup + title + date (approximate) or just create
              const jSlug = generateSlug(item.title, item.source_url || '');
              const jobData = {
                  startupId: startup.id,
                  slug: jSlug,
                  title: item.title,
                  sourceUrl: item.source_url,
                  roleFamily: item.role_family,
                  seniority: item.seniority,
                  department: item.department,
                  jobType: item.job_type,
                  isRemote: item.is_remote ?? false,
                  salaryMinUsd: item.salary_min_usd,
                  salaryMaxUsd: item.salary_max_usd,
                  postedAt: item.date ? new Date(item.date) : new Date(),
                  description: item.description,
              };
              const existingJob = await tx.job.findUnique({ where: { slug: jSlug } });
              if (existingJob) {
                await tx.job.update({ where: { id: existingJob.id }, data: jobData });
                report[section].updated++;
              } else {
                await tx.job.create({ data: jobData });
                report[section].created++;
              }
            } catch (e: any) {
              report[section].failed.push({ item, error: e.message });
            }
          }
        }

        // Inline fundingRounds
        if ((content as any).fundingRounds) {
          const section = 'fundingRounds';
          report[section] = { created: 0, updated: 0, failed: [] };
          for (const item of (content as any).fundingRounds) {
            try {
              const amount = item.amountUsd ? BigInt(item.amountUsd) : null;
              const announcedAt = item.announcedAt ? new Date(item.announcedAt) : new Date();
              let round = await tx.fundingRound.findFirst({
                where: { startupId: startup.id, roundType: item.roundType, announcedAt }
              });
              
              if (!round) {
                round = await tx.fundingRound.create({
                  data: {
                    startupId: startup.id,
                    roundType: item.roundType,
                    amountUsd: amount,
                    announcedAt,
                    postMoneyValuationUsd: item.postMoneyValuationUsd ?? null,
                  }
                });
                report[section].created++;
              } else {
                round = await tx.fundingRound.update({
                  where: { id: round.id },
                  data: {
                    amountUsd: amount,
                    postMoneyValuationUsd: item.postMoneyValuationUsd ?? round.postMoneyValuationUsd,
                  }
                });
                report[section].updated++;
              }
              
              if (item.investors && Array.isArray(item.investors)) {
                for (const inv of item.investors) {
                  let investor = await tx.investor.findFirst({
                    where: { name: { equals: inv.name, mode: 'insensitive' } }
                  });
                  if (!investor) {
                    const iSlug = inv.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
                    investor = await tx.investor.create({
                      data: { name: inv.name, slug: iSlug, investorType: 'OTHER' }
                    });
                  }
                  const existingParticipant = await tx.fundingParticipant.findFirst({
                    where: { fundingRoundId: round.id, investorId: investor.id }
                  });
                  if (!existingParticipant) {
                    await tx.fundingParticipant.create({
                      data: {
                        fundingRoundId: round.id,
                        investorId: investor.id,
                        role: inv.role ?? 'PARTICIPANT'
                      }
                    });
                  } else if (inv.role) {
                    await tx.fundingParticipant.update({
                      where: { id: existingParticipant.id },
                      data: { role: inv.role }
                    });
                  }
                }
              }
              report[section].created++;
            } catch (e: any) {
              report[section].failed.push({ item, error: e.message });
            }
          }
        }

        // Inline investors
        if ((content as any).investors) {
          const section = 'investors';
          report[section] = { created: 0, updated: 0, failed: [] };
          for (const item of (content as any).investors) {
            try {
              let investor = await tx.investor.findFirst({
                where: { name: { equals: item.name, mode: 'insensitive' } }
              });
              if (!investor) {
                const iSlug = item.slug ?? item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
                investor = await tx.investor.create({
                  data: {
                    name: item.name,
                    slug: iSlug,
                    investorType: item.investorType ?? 'OTHER',
                    websiteUrl: item.websiteUrl,
                    logoUrl: item.logoUrl,
                    description: item.description,
                  }
                });
                report[section].created++;
              } else {
                await tx.investor.update({
                  where: { id: investor.id },
                  data: {
                    investorType: item.investorType ?? investor.investorType,
                    websiteUrl: item.websiteUrl,
                    logoUrl: item.logoUrl,
                    description: item.description,
                  }
                });
                report[section].updated++;
              }
            } catch (e: any) {
              report[section].failed.push({ item, error: e.message });
            }
          }
        }

      }, { timeout: 30000 });

      return c.json({
        success: true,
        record_type: 'STARTUP_FULL',
        startup: { id: startup.id, slug: startup.slug, action },
        sections: report
      }, 200);
    }

    if (recordType === 'PRODUCT') {
      const { content } = envelope;
      const startup = await resolveProductStartup(prisma, content);

      if (!startup) {
        throw new ingestionService.IngestionError(
          'PRODUCT_STARTUP_NOT_FOUND',
          'The product could not be matched to an existing startup.',
          422,
          {
            startupId: content.startupId ?? null,
            startupSlug: content.startupSlug ?? null,
            startupName: content.startupName ?? null,
          },
        );
      }

      const productInput: ProductUpsertInput = {
        startupId: startup.id,
        sourceId: dbSource.id,
        name: content.name,
        screenshotUrls: content.screenshotUrls,
        features: content.features,
      };

      if (content.slug !== undefined) productInput.slug = content.slug;
      if (content.description !== undefined) productInput.description = content.description;
      if (content.about !== undefined) productInput.about = content.about;
      if (content.website !== undefined) productInput.website = content.website;
      if (content.logoUrl !== undefined) productInput.logoUrl = content.logoUrl;
      if (content.category !== undefined) productInput.category = content.category;
      if (content.pricingModel !== undefined) productInput.pricingModel = content.pricingModel;
      if (content.launchDate !== undefined) productInput.launchDate = content.launchDate;
      productInput.sourceUrl = content.sourceUrl ?? source.url;
      if (content.confidenceScore !== undefined) {
        productInput.confidenceScore = content.confidenceScore;
      }
      if (content.rawValues !== undefined) productInput.rawValues = content.rawValues;

      productResult = await activeProductPort.upsertProduct(productInput);
    }

    // --- SAFELY ADDED FUNDING ROUND ROUTE BLOCK ---
    if (recordType === 'FUNDING_ROUND') {
      const { content } = envelope;
      
      const startup = await resolveProductStartup(prisma, {
        startupId: content.startupId,
        startupSlug: content.startupSlug,
        startupName: content.startupName
      });

      if (!startup) {
        throw new ingestionService.IngestionError(
          'STARTUP_NOT_FOUND', 
          'Cannot link funding to non-existent startup', 
          422
        );
      }

      const fundingResult = await prisma.$transaction(async (tx) => {
        const round = await tx.fundingRound.create({
          data: {
            startupId: startup.id,
            roundType: content.roundType,
            amountUsd: content.amountUsd ? BigInt(content.amountUsd) : null,
            announcedAt: content.announcedAt ? new Date(content.announcedAt) : new Date(),
          }
        });

        if (content.investors && Array.isArray(content.investors)) {
          for (const inv of content.investors) {
            const investor = await resolveOrCreateInvestor(tx as any, inv.name);
            await tx.fundingParticipant.create({
              data: {
                fundingRoundId: round.id,
                investorId: investor.id,
                role: inv.role ?? 'PARTICIPANT'
              }
            });
          }
        }
        return round;
      });

      return c.json({
        success: true,
        record_type: 'FUNDING_ROUND',
        action: 'created',
        funding_round_id: fundingResult.id,
        startup_id: startup.id,
      }, 200);
    }

    // ─── Company Profile Sub-entity Routes (Milestone 3) ───────────────────

    if (recordType === 'TIMELINE_MILESTONE') {
      const result = await handleTimelineMilestone(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'OWNERSHIP_ENTRY') {
      const result = await handleOwnershipEntry(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'LEADERSHIP') {
      const result = await handleLeadership(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'ACQUISITION') {
      const result = await handleAcquisition(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'INVESTMENT') {
      const result = await handleInvestment(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'COMPETITOR') {
      const result = await handleCompetitor(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'NEWS') {
      const result = await handleNewsItem(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'RESEARCH_PAPER') {
      const result = await handleResearchPaper(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'PATENT') {
      const result = await handlePatent(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    if (recordType === 'ALUMNI') {
      const result = await handleAlumni(prisma, envelope.content as any, dbSource.id);
      return c.json({ success: true, record_type: recordType, ...result }, 200);
    }

    // 4. Resolve and route extracted claims
    const submittedClaims = [];
    for (const claim of extractedClaims) {
      const resolvedEntityId = await resolveEntityId(prisma, claim.entityName, claim.entityType);

      const claimInput: ResolvedSourceClaimInput = {
        sourceId: dbSource.id,
        entityType: claim.entityType,
        entityName: claim.entityName,
        fieldName: claim.fieldName,
        rawValue: claim.rawValue,
        confidenceScore: claim.confidenceScore,
        extractedAt: collectedAt,
      };

      if (resolvedEntityId) {
        claimInput.entityId = resolvedEntityId;
      }
      if (claim.normalizedValue !== undefined) {
        claimInput.normalizedValue = claim.normalizedValue;
      }

      if (recordType === 'NEWS_ARTICLE') {
        claimInput.sourceUrl = envelope.content.url;
      } else if (recordType === 'PRODUCT') {
        claimInput.sourceUrl = envelope.content.sourceUrl ?? source.url;
      } else if (source.url !== undefined) {
        claimInput.sourceUrl = source.url;
      }

      const dbClaim = await activeClaimsPort.createSourceClaim(claimInput);
      submittedClaims.push(dbClaim);
    }

    return c.json({
      success: true,
      record_type: recordType,
      source_id: dbSource.id,
      claims_count: submittedClaims.length,
      ...(productResult === undefined
        ? {}
        : {
            action: `product_${productResult.action}`,
            product_id: productResult.product.id,
            product_slug: productResult.product.slug,
          }),
    }, 200);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({ error: 'VALIDATION_ERROR', details: err.issues }, 400);
    }
    if (err instanceof ingestionService.IngestionError) {
      return c.json(
        { error: err.code, message: err.message, details: err.details },
        err.statusCode as any,
      );
    }
    throw err;
  }
}

async function resolveOrCreateCategory(
  prisma: PrismaClient,
  categoryName: string
): Promise<string | null> {
  if (!categoryName?.trim()) return null;

  const existing = await prisma.category.findFirst({
    where: { name: { equals: categoryName, mode: 'insensitive' } }
  });

  if (existing) return existing.id;

  const slug = categoryName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const created = await prisma.category.create({
    data: { name: categoryName, slug }
  });

  return created.id;
}

async function resolveOrCreateLocation(
  prisma: PrismaClient,
  locationInput: { city?: string | undefined; country?: string | undefined; countryCode?: string | undefined; raw?: string | undefined }
): Promise<string | null> {
  if (!locationInput.city && !locationInput.raw) return null;

  const city = locationInput.city ?? locationInput.raw ?? '';
  const country = locationInput.country ?? '';

  const existing = await prisma.location.findFirst({
    where: {
      city: { equals: city, mode: 'insensitive' },
      ...(country && { country: { equals: country, mode: 'insensitive' } }),
    },
  });

  if (existing) return existing.id;

  const slug = `${city}-${country || 'unknown'}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const created = await prisma.location.create({
    data: {
      slug,
      city,
      country: country || 'Unknown',
    },
  });

  return created.id;
}

// --- SAFELY ADDED INVESTOR HELPER ---
async function resolveOrCreateInvestor(
  prisma: PrismaClient,
  name: string,
): Promise<{ id: string }> {
  let investor = await prisma.investor.findFirst({
    where: {
      name: {
        equals: name,
        mode: 'insensitive',
      },
    },
  });

  if (!investor) {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    investor = await prisma.investor.create({
      data: {
        name,
        slug,
        investorType: 'OTHER',
      },
    });
  }

  return investor;
}