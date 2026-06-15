import type { PrismaClient } from '@prisma/client';

/**
 * Computes pipeline statistics and metrics for the dashboard.
 * Uses optimized aggregations and single-query relations to compute source type counts,
 * recent run statuses, claim totals, and source freshness/overdue status.
 * 
 * @param prisma PrismaClient instance
 */
export async function getPipelineStats(prisma: PrismaClient) {
  const now = new Date();

  // 1. Source stats
  const totalSources = await prisma.source.count();
  const activeSourcesCount = await prisma.source.count({
    where: { isActive: true },
  });

  const sourceTypesGroup = await prisma.source.groupBy({
    by: ['sourceType'],
    _count: { id: true },
  });

  const byType: Record<string, number> = {
    website: 0,
    api: 0,
    news: 0,
    manual: 0,
    csv: 0,
    official_filing: 0,
  };

  for (const group of sourceTypesGroup) {
    byType[group.sourceType] = group._count.id;
  }

  // 2. Runs last 24 hours stats
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const totalRuns24h = await prisma.ingestionRun.count({
    where: { createdAt: { gte: oneDayAgo } },
  });

  const runsGroup24h = await prisma.ingestionRun.groupBy({
    by: ['status'],
    where: { createdAt: { gte: oneDayAgo } },
    _count: { id: true },
  });

  const runsLast24h: Record<string, number> = {
    total: totalRuns24h,
    completed: 0,
    failed: 0,
    running: 0,
    pending: 0,
    partial: 0,
  };

  for (const group of runsGroup24h) {
    runsLast24h[group.status] = group._count.id;
  }

  // 3. Claims stats
  const totalClaims = await prisma.sourceClaim.count();
  const claimsGroup = await prisma.sourceClaim.groupBy({
    by: ['reviewStatus'],
    _count: { id: true },
  });

  const claimsStats: Record<string, any> = {
    total: totalClaims,
    pending_review: 0,
    approved: 0,
    rejected: 0,
    needs_review: 0,
    avg_confidence: 0,
  };

  for (const group of claimsGroup) {
    if (group.reviewStatus === 'PENDING') {
      claimsStats.pending_review = group._count.id;
    } else {
      claimsStats[group.reviewStatus.toLowerCase()] = group._count.id;
    }
  }

  const confidenceAggregate = await prisma.sourceClaim.aggregate({
    _avg: {
      confidenceScore: true,
    },
  });

  const rawAvg = confidenceAggregate._avg.confidenceScore;
  const avgNum = rawAvg !== null ? Number(rawAvg) * 100 : 0.0;
  claimsStats.avg_confidence = Math.round(avgNum * 10) / 10;

  // 4. Freshness & Overdue calculation
  // Fetch active sources that require recurring refreshes with their single latest completed run.
  const refreshSources = await prisma.source.findMany({
    where: {
      isActive: true,
      refreshFrequency: { in: ['daily', 'weekly', 'monthly'] },
    },
    select: {
      id: true,
      refreshFrequency: true,
      runs: {
        where: { status: 'completed' },
        orderBy: { createdAt: 'desc' },
        take: 1,
        select: {
          finishedAt: true,
        },
      },
    },
  });

  let sourcesOverdue = 0;
  let oldestFinishedAt: Date | null = null;

  for (const source of refreshSources) {
    const lastRun = source.runs[0];
    if (!lastRun || !lastRun.finishedAt) {
      // Treating source as overdue if it has never successfully completed an ingestion run
      sourcesOverdue++;
      continue;
    }

    const finished = lastRun.finishedAt;
    if (!oldestFinishedAt || finished < oldestFinishedAt) {
      oldestFinishedAt = finished;
    }

    const diffHours = (now.getTime() - finished.getTime()) / (1000 * 60 * 60);

    if (source.refreshFrequency === 'daily' && diffHours > 25) {
      sourcesOverdue++;
    } else if (source.refreshFrequency === 'weekly' && diffHours > 24 * 8) {
      sourcesOverdue++;
    } else if (source.refreshFrequency === 'monthly' && diffHours > 24 * 32) {
      sourcesOverdue++;
    }
  }

  const oldestRunHours = oldestFinishedAt
    ? Math.floor((now.getTime() - oldestFinishedAt.getTime()) / (1000 * 60 * 60))
    : 0;

  return {
    sources: {
      total: totalSources,
      active: activeSourcesCount,
      by_type: byType,
    },
    runs_last_24h: runsLast24h,
    claims: claimsStats,
    freshness: {
      sources_overdue: sourcesOverdue,
      oldest_run_hours: oldestRunHours,
    },
  };
}
