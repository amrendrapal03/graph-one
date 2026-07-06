import { PrismaClient } from '@prisma/client';

export async function runStartupMetricsSnapshot(prisma: PrismaClient) {
  // Get all active startups
  const startups = await prisma.startup.findMany({
    where: { status: 'ACTIVE' },
    select: { id: true, employeeCount: true, totalFundingUsd: true }
  });

  const snapshots: any[] = [];
  const now = new Date();

  for (const s of startups) {
    if (s.employeeCount != null) {
      snapshots.push({
        startupId: s.id,
        metric: 'employeeCount',
        value: s.employeeCount,
        capturedAt: now
      });
    }
    if (s.totalFundingUsd != null) {
      snapshots.push({
        startupId: s.id,
        metric: 'totalFundingUsd',
        value: s.totalFundingUsd,
        capturedAt: now
      });
    }
  }

  if (snapshots.length > 0) {
    await prisma.startupMetricsSnapshot.createMany({
      data: snapshots,
      skipDuplicates: true
    });
  }

  return { success: true, count: snapshots.length };
}
