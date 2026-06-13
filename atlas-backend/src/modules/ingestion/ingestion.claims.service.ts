import { randomUUID } from 'node:crypto';
import type { PrismaClient } from '@prisma/client';
import { IngestionError } from './ingestion.service.js';
import type { SubmitClaimsInput } from './ingestion.schema.js';

interface ClaimFilters {
  entity_type?: string;
  entity_id?: string;
  field_name?: string;
  source_id?: string;
  review_status?: string;
  confidence_min?: number;
  confidence_max?: number;
  cursor?: string;
  limit?: number;
}

/**
 * Helper function to determine if two values conflict.
 * If both values are numeric, conflicts when absolute percentage difference is > 5%.
 * Otherwise, conflicts on string mismatch.
 * 
 * @param newClaim The incoming claim object
 * @param existingClaim The existing approved claim object
 */
export function checkValuesConflict(newClaim: any, existingClaim: any): boolean {
  const newVal = newClaim.normalized_value ?? newClaim.raw_value;
  const existingVal = existingClaim.normalizedValue ?? existingClaim.rawValue;

  if (newVal === undefined || newVal === null || existingVal === undefined || existingVal === null) {
    return false;
  }

  const n1 = Number(newVal);
  const n2 = Number(existingVal);

  if (!isNaN(n1) && isFinite(n1) && !isNaN(n2) && isFinite(n2)) {
    const maxVal = Math.max(Math.abs(n1), Math.abs(n2));
    if (maxVal === 0) return false;
    return Math.abs(n1 - n2) / maxVal > 0.05;
  }

  return String(newVal).trim() !== String(existingVal).trim();
}

/**
 * Submits a batch of source claims under an ingestion run.
 * Executes conflict detection against existing approved claims and
 * creates review items inside a database transaction.
 * 
 * @param prisma PrismaClient instance
 * @param runId The ingestion run UUID
 * @param input Claims payload
 * @throws {IngestionError} if run does not exist
 */
export async function submitClaims(prisma: PrismaClient, runId: string, input: SubmitClaimsInput['claims']) {
  // Verify run exists
  const run = await prisma.ingestionRun.findUnique({
    where: { id: runId },
  });

  if (!run) {
    throw new IngestionError('RUN_NOT_FOUND', `Ingestion run with ID "${runId}" was not found`, 404);
  }

  // Group incoming claims by entityId and fieldName to fetch potential approved conflicts efficiently
  const entityIds = input.map((c: any) => c.entity_id);
  const fieldNames = input.map((c: any) => c.field_name);

  const existingApproved = await prisma.sourceClaim.findMany({
    where: {
      entityId: { in: entityIds },
      fieldName: { in: fieldNames },
      reviewStatus: 'approved',
    },
  });

  // Execute in a transaction
  const result = await prisma.$transaction(async (tx) => {
    let conflictsFlagged = 0;
    const claimsToCreate = [];
    const reviewItemsToCreate = [];

    for (const claim of input) {
      const claimId = randomUUID();

      // Normalize entity type to lowercase for storage
      const dbEntityType = claim.entity_type.toLowerCase();

      claimsToCreate.push({
        id: claimId,
        sourceId: claim.source_id,
        ingestionRunId: runId,
        entityType: dbEntityType,
        entityId: claim.entity_id,
        fieldName: claim.field_name,
        rawValue: String(claim.raw_value),
        normalizedValue: claim.normalized_value !== undefined ? String(claim.normalized_value) : null,
        confidenceScore: claim.confidence_score,
        reviewStatus: 'pending',
      });

      // Find any conflicting approved claim
      const match = existingApproved.find(
        (ex) =>
          ex.entityId === claim.entity_id &&
          ex.fieldName === claim.field_name
      );

      if (match && checkValuesConflict(claim, match)) {
        conflictsFlagged++;
        reviewItemsToCreate.push({
          id: randomUUID(),
          entityId: claim.entity_id,
          entityType: dbEntityType,
          fieldName: claim.field_name,
          issueType: 'conflict',
          sourceClaimId: claimId,
          existingClaimId: match.id,
          notes: `Conflict detected with approved claim. New: "${claim.normalized_value ?? claim.raw_value}", Approved: "${match.normalizedValue ?? match.rawValue}"`,
        });
      }
    }

    // Batch insert claims
    await tx.sourceClaim.createMany({
      data: claimsToCreate,
    });

    // Batch insert review items if any
    if (reviewItemsToCreate.length > 0) {
      await tx.adminReviewItem.createMany({
        data: reviewItemsToCreate,
      });
    }

    return {
      inserted: claimsToCreate.length,
      conflicts_flagged: conflictsFlagged,
    };
  });

  return result;
}

/**
 * Queries source claims with paginated filters.
 * 
 * @param prisma PrismaClient instance
 * @param filters Filters and pagination parameters
 */
export async function getClaims(prisma: PrismaClient, filters: ClaimFilters = {}) {
  const {
    entity_type,
    entity_id,
    field_name,
    source_id,
    review_status,
    confidence_min,
    confidence_max,
    cursor,
    limit = 20,
  } = filters;

  const where: Record<string, any> = {};

  if (entity_type) {
    where.entityType = entity_type.toLowerCase();
  }
  if (entity_id) {
    where.entityId = entity_id;
  }
  if (field_name) {
    where.fieldName = field_name;
  }
  if (source_id) {
    where.sourceId = source_id;
  }
  if (review_status) {
    where.reviewStatus = review_status;
  }

  if (confidence_min !== undefined || confidence_max !== undefined) {
    const range: Record<string, number> = {};
    if (confidence_min !== undefined) range.gte = confidence_min;
    if (confidence_max !== undefined) range.lte = confidence_max;
    where.confidenceScore = range;
  }

  const take = Math.min(limit, 100);

  const queryOptions: any = {
    where,
    take,
    orderBy: { extractedAt: 'desc' },
  };

  if (cursor) {
    queryOptions.cursor = { id: cursor };
    queryOptions.skip = 1;
  }

  const items = await prisma.sourceClaim.findMany(queryOptions);

  const claims = items.map((c) => ({
    id: c.id,
    source_id: c.sourceId,
    ingestion_run_id: c.ingestionRunId,
    entity_type: c.entityType,
    entity_id: c.entityId,
    field_name: c.fieldName,
    raw_value: c.rawValue,
    normalized_value: c.normalizedValue,
    confidence_score: c.confidenceScore,
    extracted_at: c.extractedAt.toISOString(),
    reviewed_by: c.reviewedBy,
    review_status: c.reviewStatus,
  }));

  return { claims };
}
