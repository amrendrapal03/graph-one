import { describe, it, expect } from 'vitest';
import {
  formatUsd,
  assertPercentagesSum100,
  omitNullish,
  timeAgo
} from './company-profile.formatters.js';

describe('company-profile.formatters', () => {
  describe('formatUsd', () => {
    it('formats billions', () => {
      expect(formatUsd(1_300_000_000)).toBe('$1.3B');
      expect(formatUsd(2_000_000_000)).toBe('$2B');
    });

    it('formats millions', () => {
      expect(formatUsd(10_000_000)).toBe('$10M');
      expect(formatUsd(1_500_000)).toBe('$1.5M');
    });

    it('formats thousands', () => {
      expect(formatUsd(500_000)).toBe('$500K');
      expect(formatUsd(1_500)).toBe('$1.5K');
    });

    it('formats raw dollars', () => {
      expect(formatUsd(500)).toBe('$500');
    });

    it('handles undefined/null', () => {
      expect(formatUsd(null)).toBeUndefined();
      expect(formatUsd(undefined)).toBeUndefined();
    });
  });

  describe('assertPercentagesSum100', () => {
    it('returns as-is if sums to 100', () => {
      const data = [{ percentage: 60 }, { percentage: 40 }];
      expect(assertPercentagesSum100(data, false)).toEqual(data);
    });

    it('throws in non-prod if sum != 100', () => {
      const data = [{ percentage: 60 }, { percentage: 30 }];
      expect(() => assertPercentagesSum100(data, false)).toThrow('Percentages sum to 90, expected 100');
    });

    it('clamps in prod if sum != 100', () => {
      const data = [{ label: 'A', percentage: 60 }, { label: 'B', percentage: 30 }];
      const clamped = assertPercentagesSum100(data, true);
      // It should add the diff (10) to the largest item (60 -> 70)
      expect(clamped).toEqual([
        { label: 'A', percentage: 70 },
        { label: 'B', percentage: 30 }
      ]);
    });
  });

  describe('omitNullish', () => {
    it('strips null and undefined from objects', () => {
      const obj = {
        a: 1,
        b: null,
        c: undefined,
        d: { e: 2, f: null },
        g: [3, null, 4]
      };
      expect(omitNullish(obj)).toEqual({
        a: 1,
        d: { e: 2 },
        g: [3, 4]
      });
    });

    it('returns undefined for entirely nullish values', () => {
      expect(omitNullish(null)).toBeUndefined();
    });
  });

  describe('timeAgo', () => {
    it('returns correct relative strings', () => {
      const now = new Date();
      expect(timeAgo(new Date(now.getTime() - 10 * 1000))).toBe('just now');
      expect(timeAgo(new Date(now.getTime() - 2 * 60 * 1000))).toBe('2 minutes ago');
      expect(timeAgo(new Date(now.getTime() - 5 * 60 * 60 * 1000))).toBe('5 hours ago');
      expect(timeAgo(new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000))).toBe('2 days ago');
    });
  });
});
