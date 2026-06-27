import type { PrismaClient, Prisma, FundingRoundType } from "@prisma/client";
import type { FundingFeedQuery } from "./funding.routes.js";

// Create a type that explicitly includes the startup and participants fields
type FundingRoundWithRelations = Prisma.FundingRoundGetPayload<{
  include: {
    startup: {
      select: {
        id: true;
        name: true;
        slug: true;
        logoUrl: true;
      };
    };
    participants: {
      include: {
        investor: {
          select: { id: true; name: true };
        };
      };
    };
  };
}>;

export async function fetchFundingFeed(prisma: PrismaClient, query: FundingFeedQuery) {
  const { round_type, date_from, date_to, category_id, investor_id, startup_id, limit, cursor } = query;

  const whereClause: Prisma.FundingRoundWhereInput = {};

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

  if (date_from || date_to) {
    whereClause.announcedAt = {
      ...(date_from && { gte: date_from }),
      ...(date_to && { lte: date_to }),
    };
  }

  const queryOptions: Prisma.FundingRoundFindManyArgs = {
    where: whereClause,
    take: limit + 1,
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
  };

  if (cursor) {
    queryOptions.cursor = { id: cursor };
    queryOptions.skip = 1;
  }

  // Cast the rows to the typed payload format
  const rows = (await prisma.fundingRound.findMany(queryOptions)) as FundingRoundWithRelations[];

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

export async function fetchFundingBySlug(prisma: PrismaClient, slug: string, query: { limit: number; cursor?: string |undefined}) {
  const { limit, cursor } = query;

  const queryOptions: Prisma.FundingRoundFindManyArgs = {
    where: {
      startup: {
        slug: slug,
      },
    },
    take: limit + 1,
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
  };

  if (cursor) {
    queryOptions.cursor = { id: cursor };
    queryOptions.skip = 1;
  }

  // Cast the rows here as well
  const rows = (await prisma.fundingRound.findMany(queryOptions)) as FundingRoundWithRelations[];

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