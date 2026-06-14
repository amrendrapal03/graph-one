import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import {
  approveReviewSchema,
  assignReviewSchema,
  createSourceClaimSchema,
  mergeReviewSchema,
  rejectReviewSchema,
  reviewQueueQuerySchema,
  sourceClaimListQuerySchema,
} from "./contracts.js";
import {
  getAdminActorId,
  getIngestionActorId,
  type AdminReviewContext,
} from "./auth.js";
import { ModuleError } from "./errors.js";
import type { AdminReviewService } from "./service.js";

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };
type ServiceFactory = (c: AdminReviewContext) => AdminReviewService;

const idParamsSchema = z.object({ id: z.string().min(1) });

function parse<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  input: unknown,
): z.infer<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ModuleError(
      400,
      "VALIDATION_ERROR",
      "The request did not match the required contract.",
      result.error.flatten(),
    );
  }
  return result.data as z.infer<TSchema>;
}

async function readJson(c: AdminReviewContext): Promise<unknown> {
  try {
    return await c.req.json();
  } catch {
    throw new ModuleError(400, "INVALID_JSON", "The request body must contain valid JSON.");
  }
}

export function createAdminReviewRoutes(getService: ServiceFactory): Hono<AppEnv> {
  const router = new Hono<AppEnv>();

  router.post("/source-claims", async (c) => {
    const actorId = await getIngestionActorId(c);
    const input = parse(createSourceClaimSchema, await readJson(c));
    const data = await getService(c).createSourceClaim(input, actorId);
    return c.json({ data }, 201);
  });

  router.get("/source-claims", async (c) => {
    await getAdminActorId(c);
    const query = parse(sourceClaimListQuerySchema, c.req.query());
    const data = await getService(c).listSourceClaims(query);
    return c.json({ data });
  });

  router.get("/source-claims/:id", async (c) => {
    await getAdminActorId(c);
    const { id } = parse(idParamsSchema, { id: c.req.param("id") });
    const data = await getService(c).getSourceClaim(id);
    return c.json({ data });
  });

  router.get("/admin/review-queue", async (c) => {
    await getAdminActorId(c);
    const query = parse(reviewQueueQuerySchema, c.req.query());
    const data = await getService(c).listReviewQueue(query);
    return c.json({ data });
  });

  router.get("/admin/review-queue/:id", async (c) => {
    await getAdminActorId(c);
    const { id } = parse(idParamsSchema, { id: c.req.param("id") });
    const data = await getService(c).getReviewItem(id);
    return c.json({ data });
  });

  router.post("/admin/review-queue/:id/assign", async (c) => {
    const actorId = await getAdminActorId(c);
    const { id } = parse(idParamsSchema, { id: c.req.param("id") });
    const input = parse(assignReviewSchema, await readJson(c));
    const data = await getService(c).assignReview(id, input, actorId);
    return c.json({ data });
  });

  router.post("/admin/review-queue/:id/approve", async (c) => {
    const actorId = await getAdminActorId(c);
    const { id } = parse(idParamsSchema, { id: c.req.param("id") });
    const input = parse(approveReviewSchema, await readJson(c));
    const data = await getService(c).approveReview(id, input, actorId);
    return c.json({ data });
  });

  router.post("/admin/review-queue/:id/reject", async (c) => {
    const actorId = await getAdminActorId(c);
    const { id } = parse(idParamsSchema, { id: c.req.param("id") });
    const input = parse(rejectReviewSchema, await readJson(c));
    const data = await getService(c).rejectReview(id, input, actorId);
    return c.json({ data });
  });

  router.post("/admin/review-queue/:id/merge", async (c) => {
    const actorId = await getAdminActorId(c);
    const { id } = parse(idParamsSchema, { id: c.req.param("id") });
    const input = parse(mergeReviewSchema, await readJson(c));
    const data = await getService(c).mergeReview(id, input, actorId);
    return c.json({ data });
  });

  return router;
}
