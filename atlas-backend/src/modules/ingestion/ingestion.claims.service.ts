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
async function getEntityName(prisma: PrismaClient, entityId: string, entityType: string): Promise<string> {
  const normalizedType = entityType.toUpperCase();
  const prismaAny = prisma as any;
  if (normalizedType === 'STARTUP' && prismaAny.startup) {
    const startup = await prismaAny.startup.findUnique({
      where: { id: entityId },
      select: { name: true },
    });
    if (startup) return startup.name;
  }
  if (normalizedType === 'FOUNDER' && prismaAny.founder) {
    const founder = await prismaAny.founder.findUnique({
      where: { id: entityId },
      select: { fullName: true },
    });
    if (founder) return founder.fullName;
  }
  return `${entityType} (${entityId})`;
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

  // Resolve all entity names
  const claimsWithNames: any[] = [];
  for (const claim of input) {
    const entityName = claim.entity_id
      ? await getEntityName(prisma, claim.entity_id, claim.entity_type)
      : 'Unknown Entity';
    claimsWithNames.push({
      ...claim,
      entityName,
    });
  }

  // Group incoming claims by entityId and fieldName to fetch potential approved conflicts efficiently
  const entityIds = input.map((c: any) => c.entity_id).filter(Boolean);
  const fieldNames = input.map((c: any) => c.field_name);

  const existingApproved = entityIds.length > 0
    ? await prisma.sourceClaim.findMany({
        where: {
          entityId: { in: entityIds },
          fieldName: { in: fieldNames },
          reviewStatus: 'APPROVED',
        },
      })
    : [];

  // Execute in a transaction
  const result = await prisma.$transaction(async (tx) => {
    let conflictsFlagged = 0;
    const claimsToCreate = [];
    const reviewItemsToCreate = [];

    for (const claim of claimsWithNames) {
      const claimId = randomUUID();
      const dbEntityType = claim.entity_type.toUpperCase() as any;

      claimsToCreate.push({
        id: claimId,
        sourceId: claim.source_id,
        ingestionRunId: runId,
        entityType: dbEntityType,
        entityId: claim.entity_id || null,
        entityName: claim.entityName,
        fieldName: claim.field_name,
        rawValue: claim.raw_value,
        normalizedValue: claim.normalized_value !== undefined ? claim.normalized_value : null,
        confidenceScore: claim.confidence_score,
        extractedAt: new Date(),
        reviewStatus: 'PENDING' as any,
      });

      // Find any conflicting approved claim
      const match = claim.entity_id
        ? existingApproved.find(
            (ex) =>
              ex.entityId === claim.entity_id &&
              ex.fieldName === claim.field_name
          )
        : undefined;

      if (match && checkValuesConflict(claim, match)) {
        conflictsFlagged++;
        reviewItemsToCreate.push({
          id: randomUUID(),
          sourceClaimId: claimId,
          entityType: dbEntityType,
          entityId: claim.entity_id || null,
          entityName: claim.entityName,
          issueType: 'CONFLICT' as any,
          severity: 'HIGH' as any,
          currentValue: (match.normalizedValue ?? match.rawValue) as any,
          proposedValue: (claim.normalized_value ?? claim.raw_value) as any,
          status: 'PENDING' as any,
          version: 1,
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
    where.entityType = entity_type.toUpperCase();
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
    where.reviewStatus = review_status.toUpperCase();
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
    confidence_score: Number(c.confidenceScore),
    extracted_at: c.extractedAt.toISOString(),
    reviewed_by: c.reviewedBy,
    review_status: c.reviewStatus.toLowerCase(),
  }));

  return { claims };
}
