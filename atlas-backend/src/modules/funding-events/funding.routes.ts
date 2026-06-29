import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import { getFundingFeed, getFundingBySlug } from "./funding.controller.js";

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };

export const fundingRouter = new Hono<AppEnv>();

// Existing feed schema
export const fundingFeedQuerySchema = z.object({
  round_type: z
    .enum(["PRE_SEED", "SEED", "SERIES_A", "SERIES_B", "SERIES_C", "SERIES_D", "IPO", "UNKNOWN"])
    .optional(),
  date_from: z.coerce.date().optional(),
  date_to: z.coerce.date().optional(),
  category_id: z.string().cuid().optional(),
  investor_id: z.string().cuid().optional(),
  startup_id: z.string().cuid().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().cuid().optional(),
});

// NEW: Validation schema specifically for the slug pagination parameters
export const fundingSlugQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().cuid().optional(),
});

export type FundingFeedQuery = z.infer<typeof fundingFeedQuerySchema>;
export type FundingSlugQuery = z.infer<typeof fundingSlugQuerySchema>;

// Feed route
fundingRouter.get("/", async (c) => {
  const parsed = fundingFeedQuerySchema.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json({ error: "VALIDATION_ERROR", details: parsed.error.flatten() }, 400);
  }
  return getFundingFeed(c, parsed.data);
});

// UPDATED: Single record route passing the validated query schema data
fundingRouter.get("/:slug", async (c) => {
  const slug = c.req.param("slug");
  if (!slug) {
    return c.json({ error: "VALIDATION_ERROR", message: "Slug parameter is required" }, 400);
  }

  const parsed = fundingSlugQuerySchema.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json({ error: "VALIDATION_ERROR", details: parsed.error.flatten() }, 400);
  }

  return getFundingBySlug(c, slug, parsed.data);
});