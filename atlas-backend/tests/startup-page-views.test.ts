import { describe, expect, it } from 'vitest'
import {
  proxyPageViewCounts,
  resolvePageViewCounts,
} from '../src/modules/startups/startup-page-views.service.js'

describe('resolvePageViewCounts', () => {
  it('uses recorded rollups when page views exist', () => {
    const result = resolvePageViewCounts(
      { viewsToday: 5, views7d: 42, views30d: 120 },
      3,
      100,
    )

    expect(result).toEqual({
      pageViewCount: 5,
      pageViewCount7d: 42,
      pageViewCount30d: 120,
      usedProxy: false,
    })
  })

  it('falls back to display proxy when no views recorded', () => {
    const result = resolvePageViewCounts(undefined, 4, 200)

    expect(result.usedProxy).toBe(true)
    expect(result.pageViewCount7d).toBe(400)
    expect(result.pageViewCount30d).toBe(400)
  })
})

describe('proxyPageViewCounts', () => {
  it('combines news mentions and job views', () => {
    expect(proxyPageViewCounts(2, 50)).toEqual({
      pageViewCount7d: 150,
      pageViewCount30d: 150,
    })
  })
})
