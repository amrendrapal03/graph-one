import type {
  ApproveReviewInput,
  AssignReviewInput,
  ClaimReviewStatus,
  CreateSourceClaimInput,
  EntityType,
  JsonValue,
  MergeReviewInput,
  RejectReviewInput,
  ReviewIssueType,
  ReviewQueueQuery,
  ReviewSeverity,
  ReviewStatus,
  SourceClaimListQuery,
} from "./contracts.js";

export interface SourceSummary {
  id: string;
  name: string;
  sourceType: string;
  credibilityScore: number;
}

export interface SourceClaimRecord {
  id: string;
  sourceId: string;
  entityType: EntityType;
  entityId?: string | undefined;
  entityName: string;
  fieldName: string;
  rawValue: JsonValue;
  normalizedValue?: JsonValue | undefined;
  confidenceScore: number;
  sourceUrl?: string | undefined;
  extractedAt: Date;
  reviewStatus: ClaimReviewStatus;
  reviewedBy?: string | undefined;
  reviewedAt?: Date | undefined;
  rejectionReason?: string | undefined;
  createdAt: Date;
  source?: SourceSummary | undefined;
}

export interface ReviewAuditRecord {
  id: string;
  action: "CREATED" | "ASSIGNED" | "APPROVED" | "REJECTED" | "MERGED";
  actorId: string;
  fromStatus?: ReviewStatus | undefined;
  toStatus: ReviewStatus;
  metadata?: JsonValue | undefined;
  createdAt: Date;
}

export interface AdminReviewRecord {
  id: string;
  sourceClaimId?: string | undefined;
  entityType: EntityType;
  entityId?: string | undefined;
  entityName: string;
  issueType: ReviewIssueType;
  severity: ReviewSeverity;
  currentValue?: JsonValue | undefined;
  proposedValue?: JsonValue | undefined;
  status: ReviewStatus;
  assignedTo?: string | undefined;
  assignedAt?: Date | undefined;
  resolutionNotes?: string | undefined;
  mergeTargetEntityId?: string | undefined;
  resolvedBy?: string | undefined;
  resolvedAt?: Date | undefined;
  version: number;
  createdAt: Date;
  updatedAt: Date;
  sourceClaim?: SourceClaimRecord | undefined;
  auditLogs?: ReviewAuditRecord[] | undefined;
}

export interface Page<T> {
  items: T[];
  nextCursor?: string | undefined;
}

export interface ReviewDraft {
  issueType: ReviewIssueType;
  severity: ReviewSeverity;
  currentValue?: JsonValue | undefined;
  proposedValue?: JsonValue | undefined;
}

export interface AdminReviewRepository {
  createClaimWithReview(
    input: CreateSourceClaimInput,
    review: ReviewDraft | undefined,
    actorId: string,
  ): Promise<{ claim: SourceClaimRecord; reviewItem?: AdminReviewRecord | undefined }>;
  listClaims(query: SourceClaimListQuery): Promise<Page<SourceClaimRecord>>;
  getClaim(id: string): Promise<SourceClaimRecord | null>;
  listReviewItems(query: ReviewQueueQuery): Promise<Page<AdminReviewRecord>>;
  getReviewItem(id: string): Promise<AdminReviewRecord | null>;
  assignReview(id: string, input: AssignReviewInput, actorId: string): Promise<AdminReviewRecord | null>;
  approveReview(id: string, input: ApproveReviewInput, actorId: string): Promise<AdminReviewRecord | null>;
  rejectReview(id: string, input: RejectReviewInput, actorId: string): Promise<AdminReviewRecord | null>;
  mergeReview(id: string, input: MergeReviewInput, actorId: string): Promise<AdminReviewRecord | null>;
}
