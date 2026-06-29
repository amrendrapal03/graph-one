import type { PrismaClient } from '@prisma/client';
import { randomUUID } from 'crypto';
import type { ValidatedProductPayload } from './product.ingest.schema.js';
import {
  normalizeName,
  normalizeSlug,
  normalizeLaunchDate,
  normalizePricingModel,
  normalizeUrl,
} from './product.ingest.normalize.js';
import { upsertProductFromIngestion } from '../../products/product.service.js';
import { IngestionError } from '../ingestion.service.js';

/**
 * Custom error class for relation lookup failures.
 */
export class ResolutionError extends Error {
  constructor(
    message: string,
    public details: {
      slug: string;
      error: 'STARTUP_NOT_FOUND' | 'CATEGORY_NOT_FOUND';
      startup_slug?: string;
      primary_category_slug?: string;
    }
  ) {
    super(message);
    this.name = 'ResolutionError';
  }
}

/**
 * Resolves startup and category slugs to their respective database IDs and names.
 *
 * @param product The product containing slugs to resolve.
 * @param tx The Prisma transaction or client instance.
 * @throws {ResolutionError} If startup or category is not found.
 */
export async function resolveProductRelations(
  product: { slug: string; startup_slug: string; primary_category_slug: string },
  tx: any
): Promise<{ startup_id: string; primary_category_id: string; primary_category_name: string }> {
  const startup = await tx.startup.findUnique({
    where: { slug: product.startup_slug },
  });
  if (!startup) {
    throw new ResolutionError(`Startup not found: ${product.startup_slug}`, {
      slug: product.slug,
      error: 'STARTUP_NOT_FOUND',
      startup_slug: product.startup_slug,
    });
  }

  const category = await tx.category.findUnique({
    where: { slug: product.primary_category_slug },
  });
  if (!category) {
    throw new ResolutionError(`Category not found: ${product.primary_category_slug}`, {
      slug: product.slug,
      error: 'CATEGORY_NOT_FOUND',
      primary_category_slug: product.primary_category_slug,
    });
  }

  return {
    startup_id: startup.id,
    primary_category_id: category.id,
    primary_category_name: category.name,
  };
}

/**
 * Checks if a product with the same slug or website URL already exists.
 * If a duplicate is found, a record is added to the duplicateCandidate table.
 *
 * @param slug The normalized product slug.
 * @param websiteUrl The normalized product website URL.
 * @param tx The Prisma transaction or client instance.
 */
export async function checkProductDuplicate(
  slug: string,
  websiteUrl: string | null | undefined,
  tx: any
): Promise<{ is_duplicate: boolean; existing_product_id?: string; match_score?: number }> {
  const existingBySlug = await tx.product.findUnique({
    where: { slug },
  });

  // If a product already exists with this slug, treat this as an update.
  // We must ensure the website (if provided) does not belong to a different product.
  if (existingBySlug) {
    if (!websiteUrl) {
      return { is_duplicate: false };
    }

    const existingByUrl = await tx.product.findFirst({
      where: { website: websiteUrl },
    });

    // If the website belongs to a different product, flag as duplicate
    if (existingByUrl && existingByUrl.id !== existingBySlug.id) {
      await tx.duplicateCandidate.create({
        data: {
          entityType: 'PRODUCT',
          entityIdA: existingByUrl.id,
          entityIdB: existingBySlug.id,
          matchScore: 85.0,
          matchingFields: { website_url: websiteUrl },
          status: 'PENDING',
        },
      });

      return {
        is_duplicate: true,
        existing_product_id: existingByUrl.id,
        match_score: 85.0,
      };
    }

    // Website is unused or belongs to the same product — allow update
    return { is_duplicate: false };
  }

  // No product with this slug exists — treat as create and keep original checks
  if (websiteUrl) {
    const existingByUrl = await tx.product.findFirst({
      where: { website: websiteUrl },
    });
    if (existingByUrl) {
      const newProductId = randomUUID();
      await tx.duplicateCandidate.create({
        data: {
          entityType: 'PRODUCT',
          entityIdA: existingByUrl.id,
          entityIdB: newProductId,
          matchScore: 85.0,
          matchingFields: { website_url: websiteUrl },
          status: 'PENDING',
        },
      });
      return {
        is_duplicate: true,
        existing_product_id: existingByUrl.id,
        match_score: 85.0,
      };
    }
  }

  return {
    is_duplicate: false,
  };
}

/**
 * Writes source claims for each field on the product, checking for conflicts
 * and creating admin review items for conflicts or low confidence scores.
 *
 * @param productId The ID of the product.
 * @param fields Array of field details containing values and confidence.
 * @param sourceId The ID of the crawler source.
 * @param runId The ID of the active ingestion run.
 * @param tx The Prisma transaction instance.
 */
export async function writeProductClaims(
  productId: string,
  fields: Array<{
    fieldName: string;
    rawValue: any;
    normalizedValue: any;
    confidenceScore: number; // 0-100 scale
    sourceUrl: string;
    needsReview?: boolean;
  }>,
  sourceId: string,
  runId: string,
  tx: any
): Promise<{ claims_written: number; conflicts_flagged: number; conflict_fields: string[] }> {
  const claimsToInsert: any[] = [];
  const reviewItemsToInsert: any[] = [];
  const conflictFields: string[] = [];

  for (const field of fields) {
    const claimId = randomUUID();

    // 1. Check if approved claim already exists
    const existingApprovedClaim = await tx.sourceClaim.findFirst({
      where: {
        entityId: productId,
        fieldName: field.fieldName,
        reviewStatus: 'APPROVED'
      }
    });

    let reviewStatus: 'PENDING' | 'APPROVED' = 'APPROVED';
    let reviewDraft: any = null;

    if (existingApprovedClaim) {
      const existingVal = existingApprovedClaim.normalizedValue ?? existingApprovedClaim.rawValue;
      const proposedVal = field.normalizedValue ?? field.rawValue;
      const valuesDiffer = JSON.stringify(existingVal) !== JSON.stringify(proposedVal);

      if (valuesDiffer) {
        conflictFields.push(field.fieldName);
        reviewStatus = 'PENDING';
        reviewDraft = {
          id: randomUUID(),
          sourceClaimId: claimId,
          entityType: 'PRODUCT',
          entityId: productId,
          entityName: 'Product',
          issueType: 'CONFLICT', // Maps to CONFLICT enum
          severity: 'MEDIUM', // Maps to MEDIUM enum
          currentValue: existingVal,
          proposedValue: proposedVal,
          status: 'PENDING', // Maps to PENDING enum
          createdAt: new Date(),
          updatedAt: new Date()
        };
      }
    }

    // 2. If no conflict but confidence is low (<80) or pricing model needs review
    if (!reviewDraft) {
      const needsReview = field.needsReview || field.confidenceScore < 80;
      if (needsReview) {
        reviewStatus = 'PENDING';
        let severity: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
        if (field.confidenceScore < 60) {
          severity = 'HIGH';
        } else if (field.confidenceScore < 80) {
          severity = 'MEDIUM';
        }

        reviewDraft = {
          id: randomUUID(),
          sourceClaimId: claimId,
          entityType: 'PRODUCT',
          entityId: productId,
          entityName: 'Product',
          issueType: 'LOW_CONFIDENCE', // Maps to LOW_CONFIDENCE enum
          severity,
          currentValue: null,
          proposedValue: field.normalizedValue ?? field.rawValue,
          status: 'PENDING', // Maps to PENDING enum
          createdAt: new Date(),
          updatedAt: new Date()
        };
      }
    }

    // Prepare claim data
    claimsToInsert.push({
      id: claimId,
      sourceId,
      entityType: 'PRODUCT',
      entityId: productId,
      entityName: 'Product',
      fieldName: field.fieldName,
      rawValue: field.rawValue === null ? null : field.rawValue,
      normalizedValue: field.normalizedValue === null ? null : field.normalizedValue,
      confidenceScore: field.confidenceScore / 100, // DB expects decimal 0-1
      sourceUrl: field.sourceUrl,
      extractedAt: new Date(),
      reviewStatus, // APPROVED or PENDING
      ingestionRunId: runId,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    if (reviewDraft) {
      reviewItemsToInsert.push(reviewDraft);
    }
  }

  // Batch insert claims and review items
  if (claimsToInsert.length > 0) {
    await tx.sourceClaim.createMany({
      data: claimsToInsert
    });
  }

  if (reviewItemsToInsert.length > 0) {
    await tx.adminReviewItem.createMany({
      data: reviewItemsToInsert
    });
  }

  return {
    claims_written: claimsToInsert.length,
    conflicts_flagged: reviewItemsToInsert.length,
    conflict_fields: conflictFields
  };
}

export interface IngestionSummary {
  run_id: string;
  processed: number;
  created: number;
  updated: number;
  skipped_duplicates: number;
  claims_written: number;
  conflicts_flagged: number;
  errors: any[];
}

export class ProductIngestService {
  /**
   * Main orchestrator function for ingesting a batch of products from the data team.
   * Runs the entire pipeline inside a single Prisma transaction.
   *
   * @param prisma The Prisma Client instance.
   * @param payload The validated products payload.
   */
  static async ingestProducts(
    prisma: PrismaClient,
    payload: ValidatedProductPayload
  ): Promise<IngestionSummary> {
    const summary: IngestionSummary = {
      run_id: payload.run_id,
      processed: 0,
      created: 0,
      updated: 0,
      skipped_duplicates: 0,
      claims_written: 0,
      conflicts_flagged: 0,
      errors: []
    };

    await prisma.$transaction(async (tx) => {
      // 1. Verify source and run
      const source = await tx.source.findUnique({ where: { id: payload.source_id } });
      if (!source || !source.isActive) {
        throw new IngestionError(
          'SOURCE_NOT_FOUND_OR_INACTIVE',
          `Source is missing or inactive: ${payload.source_id}`,
          422
        );
      }

      const run = await tx.ingestionRun.findUnique({ where: { id: payload.run_id } });
      if (!run) {
        throw new IngestionError(
          'RUN_NOT_FOUND',
          `Ingestion run not found: ${payload.run_id}`,
          422
        );
      }

      if (run.sourceId !== payload.source_id) {
        throw new IngestionError(
          'RUN_SOURCE_MISMATCH',
          `The run does not belong to the supplied source. Expected source: ${run.sourceId}, provided: ${payload.source_id}`,
          422
        );
      }

      if (run.status !== 'pending' && run.status !== 'running') {
        throw new IngestionError(
          'INVALID_RUN_STATE',
          `The run is not in an allowed state (pending or running). Current status: ${run.status}`,
          409
        );
      }

      // 2. Loop products
      for (const item of payload.products) {
        summary.processed++;
        const logContext = { run_id: payload.run_id, slug: item.slug };
        console.log(JSON.stringify({ ...logContext, step: 'start', result: 'processing' }));

        try {
          // Normalize fields
          const normSlug = normalizeSlug(item.slug);
          const normPricingModel = normalizePricingModel(item.pricing_model);
          const normLaunchDate = item.launch_date ? normalizeLaunchDate(item.launch_date) : { normalized_value: null, confidence_adjustment: 0, needs_review: false };
          const normWebsiteUrl = item.website_url ? normalizeUrl(item.website_url) : { normalized_value: null, confidence_adjustment: 0, needs_review: false };
          const normSourceUrl = normalizeUrl(item.source_url);

          // Resolve relations
          let relations;
          try {
            relations = await resolveProductRelations(item, tx);
            console.log(JSON.stringify({ ...logContext, step: 'resolve_relations', result: 'resolved' }));
          } catch (err: any) {
            if (err instanceof ResolutionError) {
              summary.errors.push(err.details);
              console.log(JSON.stringify({ ...logContext, step: 'resolve_relations', result: `error: ${err.message}` }));
              continue;
            }
            throw err;
          }

          // Check duplicates
          const dupResult = await checkProductDuplicate(normSlug, normWebsiteUrl.normalized_value, tx);
          if (dupResult.is_duplicate) {
            summary.skipped_duplicates++;
            summary.errors.push({
              slug: item.slug,
              error: 'DUPLICATE_PRODUCT',
              existing_product_id: dupResult.existing_product_id,
              match_score: dupResult.match_score
            });
            console.log(JSON.stringify({ ...logContext, step: 'duplicate_check', result: 'duplicate_found' }));
            continue;
          }
          console.log(JSON.stringify({ ...logContext, step: 'duplicate_check', result: 'no_duplicate' }));

          // Upsert Product
          const parsedLaunchDate = item.launch_date === undefined
            ? undefined
            : normLaunchDate.normalized_value
              ? new Date(normLaunchDate.normalized_value)
              : null;
          const normalizedDescription = item.description === undefined
            ? undefined
            : item.description?.trim() || null;
          const normalizedAbout = item.about === undefined
            ? undefined
            : item.about?.trim() || null;
          const normalizedWebsite = item.website_url === undefined
            ? undefined
            : normWebsiteUrl.normalized_value;

          const pricingModelValue = normPricingModel.normalized_value
            ? (normPricingModel.normalized_value === 'open_source' ? undefined : normPricingModel.normalized_value.toUpperCase() as any)
            : undefined;

          const productInput = {
            startupId: relations.startup_id,
            sourceId: payload.source_id,
            name: normalizeName(item.name),
            slug: normSlug,
            description: normalizedDescription,
            about: normalizedAbout,
            website: normalizedWebsite,
            logoUrl: item.logo_url === undefined ? undefined : item.logo_url,
            category: relations.primary_category_name,
            displayCategory: item.display_category === undefined ? undefined : item.display_category,
            pricingModel: pricingModelValue,
            launchDate: parsedLaunchDate,
            sourceUrl: normSourceUrl.normalized_value || item.source_url,
            confidenceScore: item.confidence_score / 100,
            useCases: item.use_cases ?? undefined,
            savesCount: item.saves_count,
            likesCount: item.likes_count,
            commentsCount: item.comments_count,
            trendingRank: item.trending_rank,
            collectionsCount: item.collections_count,
            twitterUrl: item.twitter_url === undefined ? undefined : item.twitter_url,
            linkedinUrl: item.linkedin_url === undefined ? undefined : item.linkedin_url,
            rawValues: item.raw_values,
            screenshotUrls: [] as string[],
            features: item.features ?? []
          };

          const existingProduct = await tx.product.findUnique({
            where: { slug: normSlug }
          });
          const isNew = !existingProduct;

          const { product } = await upsertProductFromIngestion(tx as any, productInput);

          if (isNew) {
            summary.created++;
            console.log(JSON.stringify({ ...logContext, step: 'upsert', result: 'created' }));
          } else {
            summary.updated++;
            console.log(JSON.stringify({ ...logContext, step: 'upsert', result: 'updated' }));
          }

          // Revalidate product page cache
          await triggerProductPageRevalidation(product.id, product.slug, tx);

          // Write Product Claims
          const claimsFields = [
            {
              fieldName: 'name',
              rawValue: item.raw_values.name ?? item.name,
              normalizedValue: normalizeName(item.name),
              confidenceScore: item.confidence_score,
              sourceUrl: normSourceUrl.normalized_value || item.source_url,
              needsReview: false
            },
            {
              fieldName: 'description',
              rawValue: item.raw_values.description ?? item.description ?? '',
              normalizedValue: normalizedDescription,
              confidenceScore: item.confidence_score,
              sourceUrl: normSourceUrl.normalized_value || item.source_url,
              needsReview: false
            },
            {
              fieldName: 'launch_date',
              rawValue: item.raw_values.launch_date ?? item.launch_date ?? '',
              normalizedValue: normLaunchDate.normalized_value,
              confidenceScore: Math.max(0, Math.min(100, item.confidence_score + normLaunchDate.confidence_adjustment)),
              sourceUrl: normSourceUrl.normalized_value || item.source_url,
              needsReview: normLaunchDate.needs_review
            },
            {
              fieldName: 'pricing_model',
              rawValue: item.raw_values.pricing_model ?? item.pricing_model,
              normalizedValue: normPricingModel.normalized_value,
              confidenceScore: Math.max(0, Math.min(100, item.confidence_score + normPricingModel.confidence_adjustment)),
              sourceUrl: normSourceUrl.normalized_value || item.source_url,
              needsReview: normPricingModel.needs_review
            },
            {
              fieldName: 'website_url',
              rawValue: item.raw_values.website_url ?? item.website_url ?? '',
              normalizedValue: normWebsiteUrl.normalized_value,
              confidenceScore: Math.max(0, Math.min(100, item.confidence_score + normWebsiteUrl.confidence_adjustment)),
              sourceUrl: normSourceUrl.normalized_value || item.source_url,
              needsReview: normWebsiteUrl.needs_review
            },
            {
              fieldName: 'primary_category_id',
              rawValue: item.primary_category_slug,
              normalizedValue: relations.primary_category_id,
              confidenceScore: item.confidence_score,
              sourceUrl: normSourceUrl.normalized_value || item.source_url,
              needsReview: false
            }
          ];

          const claimsResult = await writeProductClaims(
            product.id,
            claimsFields,
            payload.source_id,
            payload.run_id,
            tx
          );

          summary.claims_written += claimsResult.claims_written;
          summary.conflicts_flagged += claimsResult.conflicts_flagged;
          console.log(JSON.stringify({ ...logContext, step: 'write_claims', result: `written: ${claimsResult.claims_written}, conflicts: ${claimsResult.conflicts_flagged}` }));
          console.log(JSON.stringify({ ...logContext, step: 'end', result: 'success' }));
        } catch (err: any) {
          summary.errors.push({
            slug: item.slug,
            error: 'unexpected_error',
            message: err.message
          });
          console.log(JSON.stringify({ ...logContext, step: 'end', result: `error: ${err.message}` }));
        }
      }

      // 7. Update ingestion_run stats
      await tx.ingestionRun.update({
        where: { id: payload.run_id },
        data: {
          rowsSeen: summary.processed,
          rowsCreated: summary.created,
          rowsUpdated: summary.updated,
          errorsJson: summary.errors,
          status: 'completed',
          finishedAt: new Date()
        }
      });
    });

    return summary;
  }
}

/**
 * Triggers a revalidation for the product page to ensure the cache is refreshed.
 * Writes to the entityChangeOutbox table.
 *
 * @param productId The product ID.
 * @param slug The product slug.
 * @param tx The Prisma transaction instance.
 */
export async function triggerProductPageRevalidation(
  productId: string,
  slug: string,
  tx: any
): Promise<void> {
  // TODO: Call Next.js POST /api/static/revalidate endpoint directly if configured
  await tx.entityChangeOutbox.create({
    data: {
      eventType: 'PRODUCT_UPDATE',
      entityType: 'PRODUCT',
      entityId: productId,
      payload: { slug, action: 'revalidate' },
    },
  });
}
