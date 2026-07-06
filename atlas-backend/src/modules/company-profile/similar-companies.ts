// similar-companies.ts
// Stubs for Milestone 4. Implemented in Milestone 7.

import type { PrismaClient } from '@prisma/client';

export async function getSimilarCompanies(startup: any, prisma: PrismaClient) {
  if (!startup.primaryCategoryId) return [];

  // score by shared category/companyStage/employeeRange
  const similar = await prisma.startup.findMany({
    where: {
      status: 'ACTIVE',
      id: { not: startup.id },
      primaryCategoryId: startup.primaryCategoryId
    },
    take: 10,
    include: {
      metricsSnapshots: {
        where: { metric: 'employeeCount' },
        orderBy: { capturedAt: 'desc' },
        take: 8
      },
      primaryCategory: true
    }
  });

  const scored = similar.map((s: any) => {
    let score = 0;
    if (s.companyStage === startup.companyStage && s.companyStage) score += 2;
    if (s.employeeRange === startup.employeeRange && s.employeeRange) score += 1;

    // Build sparkline (reverse so it's oldest to newest)
    const snapshots = [...s.metricsSnapshots].reverse();
    const sparkline = snapshots.map((snap: any) => snap.value);

    return {
      startup: s,
      score,
      sparkline
    };
  });

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, 4).map((item) => ({
    name: item.startup.name,
    logoUrl: item.startup.logoUrl,
    category: item.startup.primaryCategory?.name || 'Unknown',
    matchPercentage: Math.round((item.score / 3) * 100),
    sparkline: item.sparkline
  }));
}
