import { describe, it, expect } from 'vitest'
import {
  getSourceLogo,
  getSourceInitial,
  getSourceBg,
  deriveTag,
} from '../src/services/homepage/content.service.js'

describe('Homepage News Helpers', () => {
  describe('getSourceLogo', () => {
    it('strips "www." prefix from a valid URL', () => {
      expect(getSourceLogo('https://www.techcrunch.com/article', 'TechCrunch')).toBe('techcrunch.com')
    })

    it('returns hostname as-is when no www prefix', () => {
      expect(getSourceLogo('https://theverge.com/news', 'The Verge')).toBe('theverge.com')
    })

    it('falls back to sanitized sourceName when URL is malformed', () => {
      expect(getSourceLogo('not-a-url', 'Example News')).toBe('examplenews')
    })
  })

  describe('getSourceInitial', () => {
    it('returns first character uppercased', () => {
      expect(getSourceInitial('techcrunch')).toBe('T')
      expect(getSourceInitial('  apple news ')).toBe('A')
    })

    it('returns "?" for empty string', () => {
      expect(getSourceInitial('')).toBe('?')
      expect(getSourceInitial('   ')).toBe('?')
    })
  })

  describe('getSourceBg', () => {
    it('returns a hex color from the fixed palette', () => {
      const color = getSourceBg('TechCrunch')
      expect(color).toMatch(/^#[0-9a-f]{6}$/)
    })

    it('same input always returns the same color (determinism check)', () => {
      const color1 = getSourceBg('The Verge')
      const color2 = getSourceBg('The Verge')
      expect(color1).toBe(color2)
    })

    it('different inputs can return different colors', () => {
      const color1 = getSourceBg('A')
      const color2 = getSourceBg('B')
      expect(color1).not.toBe(color2)
    })
  })

  describe('deriveTag', () => {
    it('matches "funding" tag to FUNDING', () => {
      expect(deriveTag(['Series A funding'])).toBe('FUNDING')
      expect(deriveTag(['some tag', 'raise money'])).toBe('FUNDING')
    })

    it('matches "product launch" tag to "PRODUCT LAUNCH"', () => {
      expect(deriveTag(['product launch'])).toBe('PRODUCT LAUNCH')
    })

    it('returns "TOP STORY" for empty tags array', () => {
      expect(deriveTag([])).toBe('TOP STORY')
    })

    it('does NOT false-positive match a tag like "reranking" against "rank"-adjacent keywords', () => {
      expect(deriveTag(['modeling process'])).toBe('TOP STORY')
      expect(deriveTag(['reranking algorithms'])).toBe('TOP STORY')
      expect(deriveTag(['new language model'])).toBe('RESEARCH')
    })

    it('correctly prioritizes FUNDING over other categories when a tag matches multiple keyword lists', () => {
      expect(deriveTag(['funding paper'])).toBe('FUNDING')
    })
  })
})
