import type { Context } from "hono";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import type { FundingFeedQuery } from "./funding.routes.js";
import { fetchFundingFeed, fetchFundingBySlug } from "./funding.service.js";

type HonoContext = Context<{ Bindings: Env; Variables: { prisma: PrismaClient } }>;

// 1. Existing feed controller
export async function getFundingFeed(c: HonoContext, query: FundingFeedQuery) {
  const prisma = c.var.prisma;
  const result = await fetchFundingFeed(prisma, query);

  c.header("Cache-Control", "public, max-age=600, s-maxage=600");
  return c.json(result, 200);
}

// 2. UPDATED: Single record by slug controller supporting pagination parameters
export async function getFundingBySlug(c: HonoContext, slug: string) {
  const prisma = c.var.prisma;
  
  // Safely parse pagination parameters from the URL query string string
  const limitParam = parseInt(c.req.query("limit") || "20", 10);
  const limit = isNaN(limitParam) ? 20 : Math.min(Math.max(limitParam, 1), 100);
  const cursor = c.req.query("cursor");

  const result = await fetchFundingBySlug(prisma, slug, { limit, cursor });

  // Return a clear 404 message if the startup slug doesn't exist or has no funding historical records
  if (!result || result.data.length === 0) {
    return c.json({ error: "NOT_FOUND", message: `No funding records found for startup slug: ${slug}` }, 404);
  }

  c.header("Cache-Control", "public, max-age=600, s-maxage=600");
  return c.json(result, 200);
}