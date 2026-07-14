import type { PrismaClient } from '@prisma/client'
import { daysAgoUtc, startOfUtcDay } from '../../jobs/startup-discovery/dates.js'

export interface PageViewRollup {
  viewsToday: number
  views7d: number
  views30d: number
}

/**
 * Display-only proxy when no profile views have been recorded yet.
 * Does not affect scoring formulas — only `trendingViews` API label.
 */
export function proxyPageViewCounts(
  newsMentionCount7d: number,
  jobViewCount7d: number,
): { pageViewCount7d: number; pageViewCount30d: number } {
  const proxy = newsMentionCount7d * 50 + jobViewCount7d
  return { pageViewCount7d: proxy, pageViewCount30d: proxy }
}

export function resolvePageViewCounts(
  rollup: PageViewRollup | undefined,
  newsMentionCount7d: number,
  jobViewCount7d: number,
): { pageViewCount: number; pageViewCount7d: number; pageViewCount30d: number; usedProxy: boolean } {
  const views7d = rollup?.views7d ?? 0
  const views30d = rollup?.views30d ?? 0

  if (views7d > 0 || views30d > 0) {
    return {
      pageViewCount: rollup?.viewsToday ?? 0,
      pageViewCount7d: views7d,
      pageViewCount30d: views30d,
      usedProxy: false,
    }
  }

  const proxy = proxyPageViewCounts(newsMentionCount7d, jobViewCount7d)
  return {
    pageViewCount: 0,
    pageViewCount7d: proxy.pageViewCount7d,
    pageViewCount30d: proxy.pageViewCount30d,
    usedProxy: true,
  }
}

export async function loadPageViewRollups(
  prisma: PrismaClient,
  startupIds: string[],
  now = new Date(),
): Promise<Map<string, PageViewRollup>> {
  if (startupIds.length === 0) return new Map()

  const d7 = daysAgoUtc(7, now)
  const d30 = daysAgoUtc(30, now)
  const today = startOfUtcDay(now)

  const rows = await prisma.startupPageViewDaily.findMany({
    where: {
      startupId: { in: startupIds },
      viewDate: { gte: d30 },
    },
    select: {
      startupId: true,
      viewDate: true,
      viewCount: true,
    },
  })

  const rollups = new Map<string, PageViewRollup>()

  for (const row of rows) {
    const existing = rollups.get(row.startupId) ?? {
      viewsToday: 0,
      views7d: 0,
      views30d: 0,
    }

    existing.views30d += row.viewCount
    if (row.viewDate >= d7) {
      existing.views7d += row.viewCount
    }
    if (row.viewDate.getTime() === today.getTime()) {
      existing.viewsToday += row.viewCount
    }

    rollups.set(row.startupId, existing)
  }

  return rollups
}

export async function recordStartupPageView(
  prisma: PrismaClient,
  slug: string,
  now = new Date(),
): Promise<{ startupId: string; slug: string; viewDate: string; viewCount: number } | null> {
  const startup = await prisma.startup.findUnique({
    where: { slug },
    select: { id: true, slug: true, publishedAt: true },
  })

  if (!startup?.publishedAt) {
    return null
  }

  const viewDate = startOfUtcDay(now)

  const row = await prisma.startupPageViewDaily.upsert({
    where: {
      startupId_viewDate: {
        startupId: startup.id,
        viewDate,
      },
    },
    create: {
      startupId: startup.id,
      viewDate,
      viewCount: 1,
    },
    update: {
      viewCount: { increment: 1 },
    },
    select: { viewCount: true },
  })

  return {
    startupId: startup.id,
    slug: startup.slug,
    viewDate: viewDate.toISOString().slice(0, 10),
    viewCount: row.viewCount,
  }
}
