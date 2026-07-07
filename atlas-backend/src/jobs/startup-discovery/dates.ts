/** UTC calendar date at midnight (for snapshot keys). */
export function startOfUtcDay(date = new Date()): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
}

export function daysAgoUtc(days: number, from = new Date()): Date {
  const d = startOfUtcDay(from)
  d.setUTCDate(d.getUTCDate() - days)
  return d
}

export function daysSince(date: Date | null | undefined, from = new Date()): number {
  if (!date) return Number.POSITIVE_INFINITY
  return Math.floor((from.getTime() - date.getTime()) / (24 * 60 * 60 * 1000))
}

export const MS_PER_DAY = 24 * 60 * 60 * 1000
