import type { PrismaClient } from "@prisma/client";

export async function fetchWatchlist(prisma: PrismaClient, userId: string) {
  const userRecord = await (prisma.user as any).findUnique({
    where: { id: userId },
    include: {
      watchlistStartups: {
        include: { startup: true }
      },
      savedInvestors: {
        include: { investor: true }
      }
    },
  });

  if (!userRecord) {
    return { startups: [], investors: [] };
  }

  const startups = userRecord.watchlistStartups?.map((item: any) => ({
    id: item.startup?.id,
    name: item.startup?.name,
    slug: item.startup?.slug,
    logoUrl: item.startup?.logoUrl,
    shortDescription: item.startup?.shortDescription,
    companyStage: item.startup?.companyStage,
    savedAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
  })) || [];

  const investors = userRecord.savedInvestors?.map((item: any) => ({
    id: item.investor?.id,
    name: item.investor?.name,
    slug: item.investor?.slug,
    logoUrl: item.investor?.logoUrl,
    investorType: item.investor?.investorType,
    savedAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
  })) || [];

  return { startups, investors };
}

export async function addItem(
  prisma: PrismaClient,
  userId: string,
  targetId: string,
  type: "startup" | "investor"
) {
  if (type === "startup") {
    return await (prisma as any).watchlistStartup.upsert({
      where: { userId_startupId: { userId, startupId: targetId } },
      update: {},
      create: { userId, startupId: targetId },
    });
  }

  return await (prisma as any).savedInvestor.upsert({
    where: { userId_investorId: { userId, investorId: targetId } },
    update: {},
    create: { userId, investorId: targetId },
  });
}

export async function removeItem(
  prisma: PrismaClient,
  userId: string,
  targetId: string,
  type: "startup" | "investor"
) {
  if (type === "startup") {
    return await (prisma as any).watchlistStartup.delete({
      where: { userId_startupId: { userId, startupId: targetId } },
    });
  }

  return await (prisma as any).savedInvestor.delete({
    where: { userId_investorId: { userId, investorId: targetId } },
  });
}