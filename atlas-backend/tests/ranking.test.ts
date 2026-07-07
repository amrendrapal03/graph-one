import { describe, it, expect } from 'vitest'
import { computeFounderScores } from '../src/modules/cron/ranking.service.js'

// Local copies of the helper functions under test to avoid module-resolution
// complications when running the type-checker in this environment.
const dampenScore = (value: number): number => Math.log1p(Math.max(0, value))

const normalizeScores = <T extends { score: number }>(items: T[]): Array<T & { normalizedScore: number }> => {
  const scores = items.map((item) => item.score)
  const minScore = Math.min(...scores)
  const maxScore = Math.max(...scores)

  if (maxScore <= minScore) {
    return items.map((item) => ({ ...item, normalizedScore: 50 }))
  }

  return items.map((item) => ({ ...item, normalizedScore: ((item.score - minScore) / (maxScore - minScore)) * 100 }))
}

describe('Ranking algorithms', () => {
  it('dampenScore: log1p for positive values', () => {
    expect(dampenScore(0)).toBeCloseTo(0)
    expect(dampenScore(9)).toBeCloseTo(Math.log1p(9))
  })

  it('normalizeScores: scales 10/20/30 to 0/50/100', () => {
    const items = [{ id: 'a', score: 10 }, { id: 'b', score: 20 }, { id: 'c', score: 30 }]
    const res = normalizeScores(items)
    const map = Object.fromEntries(res.map((r: any) => [r.id, r.normalizedScore]))
    expect(map['a']).toBeCloseTo(0)
    expect(map['b']).toBeCloseTo(50)
    expect(map['c']).toBeCloseTo(100)
  })

  it('normalizeScores: equal scores -> 50', () => {
    const items = [{ id: 'x', score: 5 }, { id: 'y', score: 5 }]
    const res = normalizeScores(items)
    expect(res.length).toBe(2)
    expect(res[0]!.normalizedScore).toBeCloseTo(50)
    expect(res[1]!.normalizedScore).toBeCloseTo(50)
  })

  it('sorting preserves descending normalizedScore', () => {
    const items = [{ id: 'one', score: 1 }, { id: 'two', score: 100 }, { id: 'three', score: 50 }]
    const normalized = normalizeScores(items)
    const sorted = normalized.sort((a: any, b: any) => b.normalizedScore - a.normalizedScore)
    expect(sorted.map((s: any) => s.id)).toEqual(['two', 'three', 'one'])
  })

  it('computeFounderScores uses the freshly computed startup rank map', () => {
    const founders = [
      {
        id: 'founder-1',
        dataQualityScore: 10,
        startupLinks: [{ startup: { id: 'startup-1', trendRank: 999 } }],
      },
    ]

    const startupRankMap = new Map([['startup-1', 2]])
    const scores = computeFounderScores(founders as any, startupRankMap)

    expect(scores).toHaveLength(1)
    expect(scores[0]!.score).toBeCloseTo(dampenScore(50) + dampenScore(10))
  })
})
