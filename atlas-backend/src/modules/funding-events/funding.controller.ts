import type { Context } from "hono";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import type { FundingFeedQuery } from "./funding.routes.js";
import { fetchFundingFeed } from "./funding.service.js";

type HonoContext = Context<{ Bindings: Env; Variables: { prisma: PrismaClient } }>;

export async function getFundingFeed(c: HonoContext, query: FundingFeedQuery) {
  const prisma = c.var.prisma;
  const result = await fetchFundingFeed(prisma, query);

  c.header("Cache-Control", "public, max-age=600, s-maxage=600");
  return c.json(result, 200);
}