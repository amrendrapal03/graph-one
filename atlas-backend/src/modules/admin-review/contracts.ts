import { z } from "zod";

export const entityTypes = [
  "STARTUP",
  "FOUNDER",
  "INVESTOR",
  "PRODUCT",
  "FUNDING_ROUND",
  "JOB",
  "RESEARCH_REPORT",
] as const;

export const claimReviewStatuses = ["PENDING", "APPROVED", "REJECTED", "SUPERSEDED"] as const;
export const reviewStatuses = ["PENDING", "IN_REVIEW", "APPROVED", "REJECTED", "MERGED"] as const;
export const reviewSeverities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;
export const reviewIssueTypes = [
  "LOW_CONFIDENCE",
  "CONFLICT",
  "POSSIBLE_DUPLICATE",
  "MISSING_SOURCE",
  "UNRESOLVED_ENTITY",
  "MANUAL_REVIEW",
] as const;

export const entityTypeSchema = z.enum(entityTypes);
export const claimReviewStatusSchema = z.enum(claimReviewStatuses);
export const reviewStatusSchema = z.enum(reviewStatuses);
export const reviewSeveritySchema = z.enum(reviewSeverities);
export const reviewIssueTypeSchema = z.enum(reviewIssueTypes);

const jsonValueSchema: z.ZodType<JsonValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(jsonValueSchema),
    z.record(z.string(), jsonValueSchema),
  ]),
);

export const createSourceClaimSchema = z.object({
  sourceId: z.string().min(1),
  entityType: entityTypeSchema,
  entityId: z.string().min(1).optional(),
  entityName: z.string().min(1).max(200),
  fieldName: z.string().min(1).max(100),
  rawValue: jsonValueSchema,
  normalizedValue: jsonValueSchema.optional(),
  confidenceScore: z.number().min(0).max(1),
  sourceUrl: z.string().url().optional(),
  extractedAt: z.string().datetime(),
  currentValue: jsonValueSchema.optional(),
  forceReview: z.boolean().default(false),
});

export const sourceClaimListQuerySchema = z.object({
  entityType: entityTypeSchema.optional(),
  entityId: z.string().min(1).optional(),
  fieldName: z.string().min(1).optional(),
  reviewStatus: claimReviewStatusSchema.optional(),
  cursor: z.string().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(25),
});

export const reviewQueueQuerySchema = z.object({
  status: reviewStatusSchema.optional(),
  severity: reviewSeveritySchema.optional(),
  entityType: entityTypeSchema.optional(),
  assignedTo: z.string().min(1).optional(),
  cursor: z.string().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(25),
});

export const assignReviewSchema = z.object({
  assignedTo: z.string().min(1),
  expectedVersion: z.number().int().positive(),
});

export const approveReviewSchema = z.object({
  expectedVersion: z.number().int().positive(),
  notes: z.string().min(1).max(2000),
  normalizedValue: jsonValueSchema.optional(),
});

export const rejectReviewSchema = z.object({
  expectedVersion: z.number().int().positive(),
  reason: z.string().min(1).max(2000),
});

export const mergeReviewSchema = z.object({
  expectedVersion: z.number().int().positive(),
  targetEntityId: z.string().min(1),
  notes: z.string().min(1).max(2000),
});

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export type EntityType = (typeof entityTypes)[number];
export type ClaimReviewStatus = (typeof claimReviewStatuses)[number];
export type ReviewStatus = (typeof reviewStatuses)[number];
export type ReviewSeverity = (typeof reviewSeverities)[number];
export type ReviewIssueType = (typeof reviewIssueTypes)[number];
export type CreateSourceClaimInput = z.infer<typeof createSourceClaimSchema>;
export type SourceClaimListQuery = z.infer<typeof sourceClaimListQuerySchema>;
export type ReviewQueueQuery = z.infer<typeof reviewQueueQuerySchema>;
export type AssignReviewInput = z.infer<typeof assignReviewSchema>;
export type ApproveReviewInput = z.infer<typeof approveReviewSchema>;
export type RejectReviewInput = z.infer<typeof rejectReviewSchema>;
export type MergeReviewInput = z.infer<typeof mergeReviewSchema>;
