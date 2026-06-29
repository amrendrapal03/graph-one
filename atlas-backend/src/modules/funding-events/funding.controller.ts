import type { Context } from "hono";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import type { FundingFeedQuery, FundingSlugQuery } from "./funding.routes.js";
import { fetchFundingFeed, fetchFundingBySlug } from "./funding.service.js";

type HonoContext = Context<{ Bindings: Env; Variables: { prisma: PrismaClient } }>;

export async function getFundingFeed(c: HonoContext, query: FundingFeedQuery) {
  const prisma = c.var.prisma;
  const result = await fetchFundingFeed(prisma, query);
  c.header("Cache-Control", "public, max-age=600, s-maxage=600");
  return c.json(result, 200);
}

export async function getFundingBySlug(c: HonoContext, slug: string, query: FundingSlugQuery) {
  const prisma = c.var.prisma;

  const result = await fetchFundingBySlug(prisma, slug, query);

  if (!result) {
    return c.json({ error: "NOT_FOUND", message: `No startup found matching slug: ${slug}` }, 404);
  }

  c.header("Cache-Control", "public, max-age=600, s-maxage=600");
  return c.json(result, 200);
}