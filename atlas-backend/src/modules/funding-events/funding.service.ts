import type { PrismaClient, Prisma, FundingRoundType } from "@prisma/client";
import type { FundingFeedQuery } from "./funding.routes.js";

export async function fetchFundingFeed(prisma: PrismaClient, query: FundingFeedQuery) {
  const { round_type, date_from, date_to, category_id, investor_id, startup_id, limit, cursor } = query;

  // Initialize an empty where object cleanly to satisfy exactOptionalPropertyTypes
  const whereClause: Prisma.FundingRoundWhereInput = {};

  // Safely cast and attach roundType only if it exists
  if (round_type) {
    whereClause.roundType = round_type as FundingRoundType;
  }

  if (startup_id) {
    whereClause.startupId = startup_id;
  }

  if (investor_id) {
    whereClause.participants = { some: { investorId: investor_id } };
  }

  if (category_id) {
    whereClause.startup = { categories: { some: { id: category_id } } };
  }

  // Handle date filters safely without spreading undefined properties
  if (date_from || date_to) {
    whereClause.announcedAt = {
      ...(date_from && { gte: date_from }),
      ...(date_to && { lte: date_to }),
    };
  }

  const rows = await prisma.fundingRound.findMany({
    where: whereClause,
    take: limit + 1,
    orderBy: { announcedAt: "desc" },
    ...(cursor && {
      cursor: { id: cursor },
      skip: 1,
    }),
    include: {
      startup: {
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
        },
      },
      participants: {
        include: {
          investor: {
            select: { id: true, name: true },
          },
        },
        orderBy: { role: "asc" }, 
      },
    },
  });

  let nextCursor: string | null = null;
  if (rows.length > limit) {
    const nextItem = rows.pop();
    if (nextItem) nextCursor = nextItem.id;
  }

  const data = rows.map((row) => ({
    id: row.id,
    roundType: row.roundType,
    amountUsd: row.amountUsd ? row.amountUsd.toString() : null,
    announcedAt: row.announcedAt ? row.announcedAt.toISOString() : null,
    createdAt: row.createdAt ? row.createdAt.toISOString() : new Date().toISOString(),
    startup: row.startup,
    participants: row.participants.map((p) => ({
      investorId: p.investorId,
      investorName: p.investor.name,
      role: p.role,
    })),
  }));

  return { data, nextCursor };
}

// NEW: Fetch a single most recent funding round item matching the startup's unique slug
export async function fetchFundingBySlug(prisma: PrismaClient, slug: string) {
  const row = await prisma.fundingRound.findFirst({
    where: {
      startup: {
        slug: slug,
      },
    },
    orderBy: { announcedAt: "desc" },
    include: {
      startup: {
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
        },
      },
      participants: {
        include: {
          investor: {
            select: { id: true, name: true },
          },
        },
        orderBy: { role: "asc" },
      },
    },
  });

  if (!row) return null;

  // Structurally return exact data format mapped to pass automated compilation type checks
  return {
    id: row.id,
    roundType: row.roundType,
    amountUsd: row.amountUsd ? row.amountUsd.toString() : null,
    announcedAt: row.announcedAt ? row.announcedAt.toISOString() : null,
    createdAt: row.createdAt ? row.createdAt.toISOString() : new Date().toISOString(),
    startup: row.startup,
    participants: row.participants.map((p) => ({
      investorId: p.investorId,
      investorName: p.investor.name,
      role: p.role,
    })),
  };
}