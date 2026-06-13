import { Prisma } from "@prisma/client";
import type { PrismaClient } from "@prisma/client";
import { ModuleError } from "./errors.js";
import type {
  AdminReviewRecord,
  AdminReviewRepository,
  Page,
  ReviewAuditRecord,
  ReviewDraft,
  SourceClaimRecord,
} from "./repository.js";
import type {
  ApproveReviewInput,
  AssignReviewInput,
  CreateSourceClaimInput,
  JsonValue,
  MergeReviewInput,
  RejectReviewInput,
  ReviewQueueQuery,
  SourceClaimListQuery,
} from "./contracts.js";

// Prisma includes type-helper is not available from runtime, so we define
// the shapes we expect from query results directly.
type ClaimWithSource = {
  id: string;
  sourceId: string;
  entityType: string;
  entityId: string | null;
  entityName: string;
  fieldName: string;
  rawValue: Prisma.JsonValue;
  normalizedValue: Prisma.JsonValue | null;
  confidenceScore: Prisma.Decimal | number;
  sourceUrl: string | null;
  extractedAt: Date;
  reviewStatus: string;
  reviewedBy: string | null;
  reviewedAt: Date | null;
  rejectionReason: string | null;
  createdAt: Date;
  updatedAt: Date;
  source: {
    id: string;
    name: string;
    sourceType: string;
    credibilityScore: Prisma.Decimal | number;
  };
};

type AuditLogRow = {
  id: string;
  action: string;
  actorId: string;
  fromStatus: string | null;
  toStatus: string;
  metadata: Prisma.JsonValue | null;
  createdAt: Date;
};

type ReviewWithRelations = {
  id: string;
  sourceClaimId: string | null;
  entityType: string;
  entityId: string | null;
  entityName: string;
  issueType: string;
  severity: string;
  currentValue: Prisma.JsonValue | null;
  proposedValue: Prisma.JsonValue | null;
  status: string;
  assignedTo: string | null;
  assignedAt: Date | null;
  resolutionNotes: string | null;
  mergeTargetEntityId: string | null;
  resolvedBy: string | null;
  resolvedAt: Date | null;
  version: number;
  createdAt: Date;
  updatedAt: Date;
  sourceClaim: ClaimWithSource | null;
  auditLogs: AuditLogRow[];
};

interface ReviewResolutionData {
  status: "APPROVED" | "REJECTED" | "MERGED";
  resolutionNotes: string;
  resolvedBy: string;
  resolvedAt: Date;
  mergeTargetEntityId?: string;
  version: { increment: number };
}

const reviewInclude = {
  sourceClaim: { include: { source: true } },
  auditLogs: { orderBy: { createdAt: "asc" as const } },
} as const;

function toInputJson(value: JsonValue): Prisma.InputJsonValue | typeof Prisma.JsonNull {
  return value === null ? Prisma.JsonNull : (value as Prisma.InputJsonValue);
}

function fromJson(value: Prisma.JsonValue): JsonValue {
  return value as JsonValue;
}

function mapClaim(row: ClaimWithSource): SourceClaimRecord {
  return {
    id: row.id,
    sourceId: row.sourceId,
    entityType: row.entityType as SourceClaimRecord["entityType"],
    ...(row.entityId === null ? {} : { entityId: row.entityId }),
    entityName: row.entityName,
    fieldName: row.fieldName,
    rawValue: fromJson(row.rawValue),
    ...(row.normalizedValue === null ? {} : { normalizedValue: fromJson(row.normalizedValue) }),
    confidenceScore: Number(row.confidenceScore),
    ...(row.sourceUrl === null ? {} : { sourceUrl: row.sourceUrl }),
    extractedAt: row.extractedAt,
    reviewStatus: row.reviewStatus as SourceClaimRecord["reviewStatus"],
    ...(row.reviewedBy === null ? {} : { reviewedBy: row.reviewedBy }),
    ...(row.reviewedAt === null ? {} : { reviewedAt: row.reviewedAt }),
    ...(row.rejectionReason === null ? {} : { rejectionReason: row.rejectionReason }),
    createdAt: row.createdAt,
    source: {
      id: row.source.id,
      name: row.source.name,
      sourceType: row.source.sourceType,
      credibilityScore: Number(row.source.credibilityScore),
    },
  };
}

function mapAudit(row: AuditLogRow): ReviewAuditRecord {
  return {
    id: row.id,
    action: row.action as ReviewAuditRecord["action"],
    actorId: row.actorId,
    ...(row.fromStatus === null ? {} : { fromStatus: row.fromStatus as ReviewAuditRecord["fromStatus"] }),
    toStatus: row.toStatus as ReviewAuditRecord["toStatus"],
    ...(row.metadata === null ? {} : { metadata: fromJson(row.metadata) }),
    createdAt: row.createdAt,
  };
}

function mapReview(row: ReviewWithRelations): AdminReviewRecord {
  return {
    id: row.id,
    ...(row.sourceClaimId === null ? {} : { sourceClaimId: row.sourceClaimId }),
    entityType: row.entityType as AdminReviewRecord["entityType"],
    ...(row.entityId === null ? {} : { entityId: row.entityId }),
    entityName: row.entityName,
    issueType: row.issueType as AdminReviewRecord["issueType"],
    severity: row.severity as AdminReviewRecord["severity"],
    ...(row.currentValue === null ? {} : { currentValue: fromJson(row.currentValue) }),
    ...(row.proposedValue === null ? {} : { proposedValue: fromJson(row.proposedValue) }),
    status: row.status as AdminReviewRecord["status"],
    ...(row.assignedTo === null ? {} : { assignedTo: row.assignedTo }),
    ...(row.assignedAt === null ? {} : { assignedAt: row.assignedAt }),
    ...(row.resolutionNotes === null ? {} : { resolutionNotes: row.resolutionNotes }),
    ...(row.mergeTargetEntityId === null
      ? {}
      : { mergeTargetEntityId: row.mergeTargetEntityId }),
    ...(row.resolvedBy === null ? {} : { resolvedBy: row.resolvedBy }),
    ...(row.resolvedAt === null ? {} : { resolvedAt: row.resolvedAt }),
    version: row.version,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    ...(row.sourceClaim === null ? {} : { sourceClaim: mapClaim(row.sourceClaim) }),
    auditLogs: row.auditLogs.map(mapAudit),
  };
}

/**
 * Prisma-backed implementation of AdminReviewRepository.
 *
 * MIGRATION NOTE: Changed from `getClient: () => PrismaClient` pattern
 * to accept a PrismaClient instance directly in the constructor. In the
 * Hono/Workers runtime, the Prisma client is created per-request via
 * middleware and injected through `c.var.prisma`.
 */
export class PrismaAdminReviewRepository implements AdminReviewRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async createClaimWithReview(
    input: CreateSourceClaimInput,
    review: ReviewDraft | undefined,
    actorId: string,
  ): Promise<{ claim: SourceClaimRecord; reviewItem?: AdminReviewRecord }> {
    return this.prisma.$transaction(async (tx: any) => {
      const source = await tx.source.findUnique({ where: { id: input.sourceId } });
      if (!source || !source.isActive) {
        throw new ModuleError(
          400,
          "INVALID_SOURCE",
          "The source does not exist or is inactive.",
        );
      }

      const claim = await tx.sourceClaim.create({
        data: {
          sourceId: input.sourceId,
          entityType: input.entityType,
          ...(input.entityId === undefined ? {} : { entityId: input.entityId }),
          entityName: input.entityName,
          fieldName: input.fieldName,
          rawValue: toInputJson(input.rawValue),
          ...(input.normalizedValue === undefined
            ? {}
            : { normalizedValue: toInputJson(input.normalizedValue) }),
          confidenceScore: input.confidenceScore,
          ...(input.sourceUrl === undefined ? {} : { sourceUrl: input.sourceUrl }),
          extractedAt: new Date(input.extractedAt),
          reviewStatus: review ? "PENDING" : "APPROVED",
          ...(review
            ? {}
            : {
                reviewedBy: actorId,
                reviewedAt: new Date(),
              }),
        },
        include: { source: true },
      });

      if (!review) {
        if (!claim.entityId) {
          throw new ModuleError(
            409,
            "ENTITY_NOT_RESOLVED",
            "An unresolved entity cannot be auto-approved.",
          );
        }
        await tx.entityChangeOutbox.create({
          data: {
            eventType: "SOURCE_CLAIM_AUTO_APPROVED",
            entityType: claim.entityType,
            entityId: claim.entityId,
            payload: {
              sourceClaimId: claim.id,
              fieldName: claim.fieldName,
              normalizedValue: input.normalizedValue ?? input.rawValue,
            },
          },
        });
        return { claim: mapClaim(claim) };
      }

      const reviewItem = await tx.adminReviewItem.create({
        data: {
          sourceClaimId: claim.id,
          entityType: claim.entityType,
          ...(claim.entityId === null ? {} : { entityId: claim.entityId }),
          entityName: claim.entityName,
          issueType: review.issueType,
          severity: review.severity,
          ...(review.currentValue === undefined
            ? {}
            : { currentValue: toInputJson(review.currentValue) }),
          ...(review.proposedValue === undefined
            ? {}
            : { proposedValue: toInputJson(review.proposedValue) }),
          auditLogs: {
            create: {
              action: "CREATED",
              actorId,
              toStatus: "PENDING",
              metadata: {
                sourceClaimId: claim.id,
                reason: review.issueType,
              },
            },
          },
        },
        include: reviewInclude,
      });

      return {
        claim: mapClaim(claim),
        reviewItem: mapReview(reviewItem),
      };
    });
  }

  async listClaims(query: SourceClaimListQuery): Promise<Page<SourceClaimRecord>> {
    const rows = await this.prisma.sourceClaim.findMany({
      where: {
        ...(query.entityType === undefined ? {} : { entityType: query.entityType }),
        ...(query.entityId === undefined ? {} : { entityId: query.entityId }),
        ...(query.fieldName === undefined ? {} : { fieldName: query.fieldName }),
        ...(query.reviewStatus === undefined ? {} : { reviewStatus: query.reviewStatus }),
      },
      include: { source: true },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      ...(query.cursor === undefined ? {} : { cursor: { id: query.cursor }, skip: 1 }),
      take: query.limit + 1,
    });

    return this.page(rows, query.limit, mapClaim);
  }

  async getClaim(id: string): Promise<SourceClaimRecord | null> {
    const row = await this.prisma.sourceClaim.findUnique({
      where: { id },
      include: { source: true },
    });
    return row ? mapClaim(row) : null;
  }

  async listReviewItems(query: ReviewQueueQuery): Promise<Page<AdminReviewRecord>> {
    const rows = await this.prisma.adminReviewItem.findMany({
      where: {
        ...(query.status === undefined ? {} : { status: query.status }),
        ...(query.severity === undefined ? {} : { severity: query.severity }),
        ...(query.entityType === undefined ? {} : { entityType: query.entityType }),
        ...(query.assignedTo === undefined ? {} : { assignedTo: query.assignedTo }),
      },
      include: reviewInclude,
      orderBy: [{ severity: "desc" }, { createdAt: "asc" }, { id: "asc" }],
      ...(query.cursor === undefined ? {} : { cursor: { id: query.cursor }, skip: 1 }),
      take: query.limit + 1,
    });

    return this.page(rows, query.limit, mapReview);
  }

  async getReviewItem(id: string): Promise<AdminReviewRecord | null> {
    const row = await this.prisma.adminReviewItem.findUnique({
      where: { id },
      include: reviewInclude,
    });
    return row ? mapReview(row) : null;
  }

  async assignReview(
    id: string,
    input: AssignReviewInput,
    actorId: string,
  ): Promise<AdminReviewRecord | null> {
    return this.prisma.$transaction(async (tx: any) => {
      const current = await tx.adminReviewItem.findUnique({ where: { id } });
      if (!current) {
        throw new ModuleError(404, "REVIEW_ITEM_NOT_FOUND", "Review item was not found.");
      }

      const updated = await tx.adminReviewItem.updateMany({
        where: {
          id,
          version: input.expectedVersion,
          status: { in: ["PENDING", "IN_REVIEW"] },
        },
        data: {
          assignedTo: input.assignedTo,
          assignedAt: new Date(),
          status: "IN_REVIEW",
          version: { increment: 1 },
        },
      });
      if (updated.count === 0) {
        return null;
      }

      await tx.reviewAuditLog.create({
        data: {
          reviewItemId: id,
          action: "ASSIGNED",
          actorId,
          fromStatus: current.status,
          toStatus: "IN_REVIEW",
          metadata: { assignedTo: input.assignedTo },
        },
      });

      return this.findReview(tx, id);
    });
  }

  async approveReview(
    id: string,
    input: ApproveReviewInput,
    actorId: string,
  ): Promise<AdminReviewRecord | null> {
    const resolvedAt = new Date();
    return this.resolve(
      id,
      input.expectedVersion,
      {
        status: "APPROVED",
        resolutionNotes: input.notes,
        resolvedBy: actorId,
        resolvedAt,
        version: { increment: 1 },
      },
      async (tx: any, current: any) => {
        if (!current.entityId) {
          throw new ModuleError(
            409,
            "ENTITY_NOT_RESOLVED",
            "Resolve the entity before approving this claim.",
          );
        }

        if (current.sourceClaimId) {
          await tx.sourceClaim.update({
            where: { id: current.sourceClaimId },
            data: {
              reviewStatus: "APPROVED",
              reviewedBy: actorId,
              reviewedAt: resolvedAt,
              ...(input.normalizedValue === undefined
                ? {}
                : { normalizedValue: toInputJson(input.normalizedValue) }),
            },
          });
        }

        await tx.reviewAuditLog.create({
          data: {
            reviewItemId: id,
            action: "APPROVED",
            actorId,
            fromStatus: current.status,
            toStatus: "APPROVED",
            metadata: { notes: input.notes },
          },
        });
        await tx.entityChangeOutbox.create({
          data: {
            eventType: "SOURCE_CLAIM_APPROVED",
            entityType: current.entityType,
            entityId: current.entityId,
            payload: {
              reviewItemId: id,
              sourceClaimId: current.sourceClaimId,
            },
          },
        });
      },
    );
  }

  async rejectReview(
    id: string,
    input: RejectReviewInput,
    actorId: string,
  ): Promise<AdminReviewRecord | null> {
    const resolvedAt = new Date();
    return this.resolve(
      id,
      input.expectedVersion,
      {
        status: "REJECTED",
        resolutionNotes: input.reason,
        resolvedBy: actorId,
        resolvedAt,
        version: { increment: 1 },
      },
      async (tx: any, current: any) => {
        if (current.sourceClaimId) {
          await tx.sourceClaim.update({
            where: { id: current.sourceClaimId },
            data: {
              reviewStatus: "REJECTED",
              reviewedBy: actorId,
              reviewedAt: resolvedAt,
              rejectionReason: input.reason,
            },
          });
        }

        await tx.reviewAuditLog.create({
          data: {
            reviewItemId: id,
            action: "REJECTED",
            actorId,
            fromStatus: current.status,
            toStatus: "REJECTED",
            metadata: { reason: input.reason },
          },
        });
      },
    );
  }

  async mergeReview(
    id: string,
    input: MergeReviewInput,
    actorId: string,
  ): Promise<AdminReviewRecord | null> {
    const resolvedAt = new Date();
    return this.resolve(
      id,
      input.expectedVersion,
      {
        status: "MERGED",
        mergeTargetEntityId: input.targetEntityId,
        resolutionNotes: input.notes,
        resolvedBy: actorId,
        resolvedAt,
        version: { increment: 1 },
      },
      async (tx: any, current: any) => {
        if (current.sourceClaimId) {
          await tx.sourceClaim.update({
            where: { id: current.sourceClaimId },
            data: {
              reviewStatus: "SUPERSEDED",
              reviewedBy: actorId,
              reviewedAt: resolvedAt,
            },
          });
        }

        await tx.reviewAuditLog.create({
          data: {
            reviewItemId: id,
            action: "MERGED",
            actorId,
            fromStatus: current.status,
            toStatus: "MERGED",
            metadata: {
              targetEntityId: input.targetEntityId,
              notes: input.notes,
            },
          },
        });
        await tx.entityChangeOutbox.create({
          data: {
            eventType: "ENTITY_MERGE_APPROVED",
            entityType: current.entityType,
            entityId: current.entityId,
            payload: {
              reviewItemId: id,
              targetEntityId: input.targetEntityId,
            },
          },
        });
      },
    );
  }

  private async resolve(
    id: string,
    expectedVersion: number,
    resolutionData: ReviewResolutionData,
    operation: (tx: any, current: any) => Promise<void>,
  ): Promise<AdminReviewRecord | null> {
    return this.prisma.$transaction(async (tx: any) => {
      const current = await tx.adminReviewItem.findUnique({ where: { id } });
      if (!current) {
        throw new ModuleError(404, "REVIEW_ITEM_NOT_FOUND", "Review item was not found.");
      }

      const transitioned = await tx.adminReviewItem.updateMany({
        where: {
          id,
          version: expectedVersion,
          status: { in: ["PENDING", "IN_REVIEW"] },
        },
        data: resolutionData,
      });
      if (transitioned.count === 0) {
        return null;
      }

      await operation(tx, current);
      return this.findReview(tx, id);
    });
  }

  private async findReview(client: any, id: string): Promise<AdminReviewRecord> {
    const row = await client.adminReviewItem.findUniqueOrThrow({
      where: { id },
      include: reviewInclude,
    });
    return mapReview(row);
  }

  private page<T, R>(rows: T[], limit: number, mapper: (row: T) => R): Page<R> {
    const hasMore = rows.length > limit;
    const visibleRows = hasMore ? rows.slice(0, limit) : rows;
    const last = visibleRows.at(-1) as (T & { id?: string }) | undefined;
    return {
      items: visibleRows.map(mapper),
      ...(hasMore && last?.id ? { nextCursor: last.id } : {}),
    };
  }
}
