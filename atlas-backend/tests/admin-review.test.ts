import { afterEach, describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { PrismaClient } from "@prisma/client";
import type {
  AdminReviewRecord,
  AdminReviewRepository,
  SourceClaimRecord,
} from "../src/modules/admin-review/repository.js";
import { AdminReviewService } from "../src/modules/admin-review/service.js";
import { createAdminReviewRoutes } from "../src/modules/admin-review/routes.js";
import { ModuleError } from "../src/modules/admin-review/errors.js";
import type { Env } from "../src/config/db.js";

const now = new Date("2026-06-12T00:00:00.000Z");
const testEnv: Env = {
  DATABASE_URL: "postgresql://test:test@localhost:5432/test",
  ADMIN_TOKEN: "test-admin-token",
  INGESTION_TOKEN: "test-ingestion-token",
};

function claim(overrides: Partial<SourceClaimRecord> = {}): SourceClaimRecord {
  return {
    id: "claim-1",
    sourceId: "source-1",
    entityType: "STARTUP",
    entityId: "startup-1",
    entityName: "Example AI",
    fieldName: "employeeCount",
    rawValue: 120,
    normalizedValue: 120,
    confidenceScore: 0.95,
    sourceUrl: "https://example.com/startup",
    extractedAt: now,
    reviewStatus: "APPROVED",
    createdAt: now,
    ...overrides,
  };
}

function mockRepository(): AdminReviewRepository {
  return {
    createClaimWithReview: vi.fn(async (input, review) => ({
      claim: claim({
        rawValue: input.rawValue,
        normalizedValue: input.normalizedValue,
        confidenceScore: input.confidenceScore,
        reviewStatus: review ? "PENDING" : "APPROVED",
      }),
      ...(review
        ? {
            reviewItem: {
              id: "review-1",
              sourceClaimId: "claim-1",
              entityType: input.entityType,
              ...(input.entityId === undefined ? {} : { entityId: input.entityId }),
              entityName: input.entityName,
              issueType: review.issueType,
              severity: review.severity,
              status: "PENDING",
              version: 1,
              createdAt: now,
              updatedAt: now,
            } satisfies AdminReviewRecord,
          }
        : {}),
    })),
    listClaims: vi.fn(async () => ({ items: [] })),
    getClaim: vi.fn(async () => null),
    listReviewItems: vi.fn(async () => ({ items: [] })),
    getReviewItem: vi.fn(async () => null),
    assignReview: vi.fn(async () => null),
    approveReview: vi.fn(async () => null),
    rejectReview: vi.fn(async () => null),
    mergeReview: vi.fn(async () => null),
  };
}

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };

function buildTestApp(repo: AdminReviewRepository) {
  const service = new AdminReviewService(repo);
  const routes = createAdminReviewRoutes(() => service);

  const app = new Hono<AppEnv>();

  // Global error handler matching production
  app.onError((error, c) => {
    if (error instanceof ModuleError) {
      return c.json(
        {
          error: {
            code: error.code,
            message: error.message,
            ...(error.details === undefined ? {} : { details: error.details }),
          },
        },
        error.statusCode as any,
      );
    }
    throw error;
  });

  app.route("/api", routes);
  return app;
}

function request(
  app: ReturnType<typeof buildTestApp>,
  path: string,
  init?: RequestInit,
  env: Env = testEnv,
) {
  return app.request(path, init, env);
}

describe("admin review and source claims module (Hono)", () => {
  it("auto-approves a well-supported, high-confidence claim", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "ingestion-worker",
      },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityId: "startup-1",
        entityName: "Example AI",
        fieldName: "employeeCount",
        rawValue: 120,
        normalizedValue: 120,
        confidenceScore: 0.95,
        sourceUrl: "https://example.com/startup",
        extractedAt: now.toISOString(),
      }),
    });

    expect(response.status).toBe(201);
    expect(vi.mocked(repo.createClaimWithReview).mock.calls[0]?.[1]).toBeUndefined();
    const body = await response.json() as any;
    expect(body.data.claim.reviewStatus).toBe("APPROVED");
  });

  it("creates a high-severity review when the proposed value conflicts", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "enrichment-worker",
      },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityId: "startup-1",
        entityName: "Example AI",
        fieldName: "employeeCount",
        rawValue: 120,
        normalizedValue: 120,
        currentValue: 80,
        confidenceScore: 0.95,
        sourceUrl: "https://example.com/startup",
        extractedAt: now.toISOString(),
      }),
    });

    const review = vi.mocked(repo.createClaimWithReview).mock.calls[0]?.[1];
    expect(response.status).toBe(201);
    expect(review).toMatchObject({ issueType: "CONFLICT", severity: "HIGH" });
    const body = await response.json() as any;
    expect(body.data.reviewItem.status).toBe("PENDING");
  });

  it("detects a conflict from rawValue when normalizedValue is omitted", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "enrichment-worker",
      },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityId: "startup-1",
        entityName: "Example AI",
        fieldName: "employeeCount",
        rawValue: 120,
        currentValue: 80,
        confidenceScore: 0.95,
        sourceUrl: "https://example.com/startup",
        extractedAt: now.toISOString(),
      }),
    });

    const review = vi.mocked(repo.createClaimWithReview).mock.calls[0]?.[1];
    expect(response.status).toBe(201);
    expect(review).toMatchObject({
      issueType: "CONFLICT",
      severity: "HIGH",
      currentValue: 80,
      proposedValue: 120,
    });
  });

  it("treats nested objects with different key order as equal", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "enrichment-worker",
      },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityId: "startup-1",
        entityName: "Example AI",
        fieldName: "profile",
        rawValue: {
          location: { country: "India", city: "Chennai" },
          tags: ["AI", "Data"],
        },
        normalizedValue: {
          tags: ["AI", "Data"],
          location: { city: "Chennai", country: "India" },
        },
        currentValue: {
          location: { country: "India", city: "Chennai" },
          tags: ["AI", "Data"],
        },
        confidenceScore: 0.95,
        sourceUrl: "https://example.com/startup",
        extractedAt: now.toISOString(),
      }),
    });

    expect(response.status).toBe(201);
    expect(vi.mocked(repo.createClaimWithReview).mock.calls[0]?.[1]).toBeUndefined();
  });

  it("detects a genuine difference inside nested objects", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "enrichment-worker",
      },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityId: "startup-1",
        entityName: "Example AI",
        fieldName: "profile",
        rawValue: {
          location: { country: "India", city: "Bengaluru" },
          tags: ["AI", "Data"],
        },
        normalizedValue: {
          tags: ["AI", "Data"],
          location: { city: "Bengaluru", country: "India" },
        },
        currentValue: {
          location: { country: "India", city: "Chennai" },
          tags: ["AI", "Data"],
        },
        confidenceScore: 0.95,
        sourceUrl: "https://example.com/startup",
        extractedAt: now.toISOString(),
      }),
    });

    const review = vi.mocked(repo.createClaimWithReview).mock.calls[0]?.[1];
    expect(response.status).toBe(201);
    expect(review).toMatchObject({ issueType: "CONFLICT", severity: "HIGH" });
  });

  it("protects the admin review queue", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/admin/review-queue");

    expect(response.status).toBe(401);
    const body = await response.json() as any;
    expect(body.error.code).toBe("AUTH_REQUIRED");
  });

  it("blocks an already-resolved or stale review transition", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/admin/review-queue/review-1/approve", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-admin-token",
        "Content-Type": "application/json",
        "x-admin-id": "admin-1",
      },
      body: JSON.stringify({
        expectedVersion: 1,
        notes: "Verified against the company website.",
      }),
    });

    expect(response.status).toBe(409);
    const body = await response.json() as any;
    expect(body.error.code).toBe("REVIEW_STATE_CONFLICT");
  });

  it("rejects a request with invalid payload", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "ingestion-worker",
      },
      body: JSON.stringify({ sourceId: "" }),
    });

    expect(response.status).toBe(400);
    const body = await response.json() as any;
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects an ingestion request without a verified token", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityId: "startup-1",
        entityName: "Example AI",
        fieldName: "name",
        rawValue: "Test",
        confidenceScore: 0.9,
        extractedAt: now.toISOString(),
      }),
    });

    expect(response.status).toBe(401);
    const body = await response.json() as any;
    expect(body.error.code).toBe("AUTH_REQUIRED");
  });

  it("does not trust forged admin identity headers without the admin token", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/admin/review-queue", {
      headers: {
        "x-admin-id": "attacker",
        "x-admin-role": "ADMIN",
      },
    });

    expect(response.status).toBe(401);
    const body = await response.json() as any;
    expect(body.error.code).toBe("AUTH_REQUIRED");
  });

  it("fails safely when the server admin token is not configured", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(
      app,
      "/api/admin/review-queue",
      {
        headers: {
          Authorization: "Bearer anything",
          "x-admin-id": "admin-1",
        },
      },
      {
        DATABASE_URL: testEnv.DATABASE_URL,
        INGESTION_TOKEN: "test-ingestion-token",
      },
    );

    expect(response.status).toBe(500);
    const body = await response.json() as any;
    expect(body.error.code).toBe("AUTH_NOT_CONFIGURED");
  });

  it("preserves an unresolved entity name without creating a false conflict", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/source-claims", {
      method: "POST",
      headers: {
        Authorization: "Bearer test-ingestion-token",
        "Content-Type": "application/json",
        "x-actor-id": "crawler-1",
      },
      body: JSON.stringify({
        sourceId: "source-1",
        entityType: "STARTUP",
        entityName: "Unresolved AI Company",
        fieldName: "employeeCount",
        rawValue: "Around 500",
        normalizedValue: 500,
        currentValue: 450,
        confidenceScore: 0.96,
        sourceUrl: "https://example.com/company",
        extractedAt: now.toISOString(),
      }),
    });

    expect(response.status).toBe(201);
    const [input, review] = vi.mocked(repo.createClaimWithReview).mock.calls[0]!;
    expect(input.entityId).toBeUndefined();
    expect(input.entityName).toBe("Unresolved AI Company");
    expect(review).toMatchObject({
      issueType: "UNRESOLVED_ENTITY",
      severity: "MEDIUM",
    });
    expect(review?.issueType).not.toBe("CONFLICT");
  });

  it("allows admin access with a valid token and actor id", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/admin/review-queue", {
      headers: {
        Authorization: "Bearer test-admin-token",
        "x-admin-id": "admin-1",
      },
    });

    expect(response.status).toBe(200);
    const body = await response.json() as any;
    expect(body.data.items).toEqual([]);
  });
});
