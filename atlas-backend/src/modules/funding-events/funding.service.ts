import type { PrismaClient, Prisma } from "@prisma/client";
import type { FundingFeedQuery } from "./funding.routes.js";

export async function fetchFundingFeed(prisma: PrismaClient, query: FundingFeedQuery) {
  const { round_type, date_from, date_to, category_id, investor_id, startup_id, limit, cursor } = query;

  // 1. Explicitly type the where clause to resolve Prisma dynamic spreading errors
  const whereClause: Prisma.FundingRoundWhereInput = {
    ...(round_type && { roundType: round_type }),
    ...(startup_id && { startupId: startup_id }),
    ...(investor_id && { participants: { some: { investorId: investor_id } } }),
    ...(category_id && { startup: { categories: { some: { id: category_id } } } }),
  };

  // Handle date filters safely
  if (date_from || date_to) {
    whereClause.announcedAt = {
      ...(date_from && { gte: date_from }),
      ...(date_to && { lte: date_to }),
    };
  }

// 2. Fetch data with strict configuration compatibility
  const rows = await prisma.fundingRound.findMany({
    where: whereClause,
    take: limit + 1,
    orderBy: { announcedAt: "desc" },
    // Only inject cursor and skip if they actually exist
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

  // 3. Extract the next cursor cleanly
  let nextCursor: string | null = null;
  if (rows.length > limit) {
    const nextItem = rows.pop();
    if (nextItem) nextCursor = nextItem.id;
  }

  // 4. Map the data safely formatting Decimals and Dates
  const data = rows.map((row) => ({
    id: row.id,
    roundType: row.roundType,
    // .toString() works perfectly for Prisma.Decimal and numbers safely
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