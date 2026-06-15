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
import { ModuleError } from "./errors.js";
import type { AdminReviewRepository, ReviewDraft } from "./repository.js";

const AUTO_APPROVE_CONFIDENCE = 0.9;
const HIGH_SEVERITY_CONFIDENCE = 0.4;

function stableJsonStringify(value: JsonValue): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableJsonStringify).join(",")}]`;
  }

  if (value !== null && typeof value === "object") {
    const entries = Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stableJsonStringify(value[key]!)}`);
    return `{${entries.join(",")}}`;
  }

  return JSON.stringify(value);
}

function jsonValuesEqual(left: JsonValue, right: JsonValue): boolean {
  return stableJsonStringify(left) === stableJsonStringify(right);
}

export class AdminReviewService {
  constructor(private readonly repository: AdminReviewRepository) {}

  createSourceClaim(input: CreateSourceClaimInput, actorId: string) {
    return this.repository.createClaimWithReview(input, this.buildReviewDraft(input), actorId);
  }

  listSourceClaims(query: SourceClaimListQuery) {
    return this.repository.listClaims(query);
  }

  async getSourceClaim(id: string) {
    const claim = await this.repository.getClaim(id);
    if (!claim) {
      throw new ModuleError(404, "SOURCE_CLAIM_NOT_FOUND", "Source claim was not found.");
    }
    return claim;
  }

  listReviewQueue(query: ReviewQueueQuery) {
    return this.repository.listReviewItems(query);
  }

  async getReviewItem(id: string) {
    const reviewItem = await this.repository.getReviewItem(id);
    if (!reviewItem) {
      throw new ModuleError(404, "REVIEW_ITEM_NOT_FOUND", "Review item was not found.");
    }
    return reviewItem;
  }

  async assignReview(id: string, input: AssignReviewInput, actorId: string) {
    const result = await this.repository.assignReview(id, input, actorId);
    return this.requireSuccessfulTransition(result);
  }

  async approveReview(id: string, input: ApproveReviewInput, actorId: string) {
    const result = await this.repository.approveReview(id, input, actorId);
    return this.requireSuccessfulTransition(result);
  }

  async rejectReview(id: string, input: RejectReviewInput, actorId: string) {
    const result = await this.repository.rejectReview(id, input, actorId);
    return this.requireSuccessfulTransition(result);
  }

  async mergeReview(id: string, input: MergeReviewInput, actorId: string) {
    const result = await this.repository.mergeReview(id, input, actorId);
    return this.requireSuccessfulTransition(result);
  }

  private buildReviewDraft(input: CreateSourceClaimInput): ReviewDraft | undefined {
    const confidence = input.confidenceScore as number;
    const currentValue = input.currentValue as JsonValue | undefined;
    const normalizedValue = input.normalizedValue as JsonValue | undefined;
    const sourceUrl = input.sourceUrl as string | undefined;
    const forceReview = input.forceReview as boolean;
    const rawValue = input.rawValue as JsonValue;
    const proposedValue = normalizedValue ?? rawValue;

    const unresolvedEntity = input.entityId === undefined;
    const hasConflict =
      !unresolvedEntity &&
      currentValue !== undefined &&
      !jsonValuesEqual(currentValue, proposedValue);

    const missingSource = sourceUrl === undefined;
    const needsReview =
      forceReview ||
      unresolvedEntity ||
      hasConflict ||
      missingSource ||
      confidence < AUTO_APPROVE_CONFIDENCE;

    if (!needsReview) {
      return undefined;
    }

    const issueType = unresolvedEntity
      ? "UNRESOLVED_ENTITY"
      : hasConflict
      ? "CONFLICT"
      : missingSource
        ? "MISSING_SOURCE"
        : confidence < AUTO_APPROVE_CONFIDENCE
          ? "LOW_CONFIDENCE"
          : "MANUAL_REVIEW";

    const severity =
      hasConflict || confidence < HIGH_SEVERITY_CONFIDENCE
        ? "HIGH"
        : missingSource || unresolvedEntity
          ? "MEDIUM"
          : "LOW";

    return {
      issueType,
      severity,
      ...(currentValue === undefined ? {} : { currentValue }),
      proposedValue,
    };
  }

  private requireSuccessfulTransition<T>(result: T | null): T {
    if (!result) {
      throw new ModuleError(
        409,
        "REVIEW_STATE_CONFLICT",
        "The review was already resolved or its version changed. Refresh and try again.",
      );
    }
    return result;
  }
}
