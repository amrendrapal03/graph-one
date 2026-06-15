import { describe, it, expect } from 'vitest';
import { generateSlug, normalizeUrl, computeContentHash } from '../src/modules/news/news.utils.js';

describe('generateSlug', () => {
  it('converts title to lowercase kebab-case', () => {
    const slug = generateSlug('OpenAI Raises $6B in Funding Round');
    expect(slug).toMatch(/^openai-raises-6b-in-funding-round-[a-z0-9]+$/);
  });

  it('removes special characters', () => {
    const slug = generateSlug('What\'s Next? AI & Machine Learning!');
    expect(slug).toMatch(/^whats-next-ai-machine-learning-[a-z0-9]+$/);
  });

  it('truncates long titles to 80 chars before suffix', () => {
    const longTitle = 'A'.repeat(200);
    const slug = generateSlug(longTitle);
    const basePart = slug.replace(/-[a-z0-9]+$/, '');
    expect(basePart.length).toBeLessThanOrEqual(80);
  });

  it('prefixes reserved slugs', () => {
    const slug = generateSlug('news');
    expect(slug).toMatch(/^article-news-[a-z0-9]+$/);
  });

  it('prefixes admin reserved slug', () => {
    const slug = generateSlug('admin');
    expect(slug).toMatch(/^article-admin-[a-z0-9]+$/);
  });

  it('handles empty-ish input', () => {
    const slug = generateSlug('   ');
    expect(slug.length).toBeGreaterThan(0);
  });

  it('generates unique slugs for identical titles', async () => {
    const slug1 = generateSlug('Same Title');
    await new Promise((r) => setTimeout(r, 2));
    const slug2 = generateSlug('Same Title');
    expect(slug1).not.toBe(slug2);
  });
});

describe('normalizeUrl', () => {
  it('removes trailing slashes', () => {
    expect(normalizeUrl('https://example.com/')).toBe('https://example.com');
  });

  it('removes fragment hashes', () => {
    expect(normalizeUrl('https://example.com/page#section')).toBe('https://example.com/page');
  });

  it('sorts query parameters', () => {
    const normalized = normalizeUrl('https://example.com/page?z=1&a=2');
    expect(normalized).toBe('https://example.com/page?a=2&z=1');
  });

  it('removes trailing slash and fragment together', () => {
    const normalized = normalizeUrl('https://example.com/page/#top');
    expect(normalized).toBe('https://example.com/page');
  });

  it('handles URL without path', () => {
    const normalized = normalizeUrl('https://example.com');
    expect(normalized).toBe('https://example.com');
  });

  it('handles malformed URLs gracefully', () => {
    const normalized = normalizeUrl('not-a-url/page/#hash');
    expect(normalized).toBe('not-a-url/page');
  });
});

describe('computeContentHash', () => {
  it('returns consistent hash for same inputs', () => {
    const hash1 = computeContentHash('Title', 'Source', 'https://example.com');
    const hash2 = computeContentHash('Title', 'Source', 'https://example.com');
    expect(hash1).toBe(hash2);
  });

  it('is case-insensitive for title and source', () => {
    const hash1 = computeContentHash('Title', 'Source', 'https://example.com');
    const hash2 = computeContentHash('TITLE', 'SOURCE', 'https://example.com');
    expect(hash1).toBe(hash2);
  });

  it('produces different hashes for different titles', () => {
    const hash1 = computeContentHash('Title A', 'Source', 'https://example.com');
    const hash2 = computeContentHash('Title B', 'Source', 'https://example.com');
    expect(hash1).not.toBe(hash2);
  });

  it('normalizes URLs before hashing', () => {
    const hash1 = computeContentHash('Title', 'Source', 'https://example.com/');
    const hash2 = computeContentHash('Title', 'Source', 'https://example.com');
    expect(hash1).toBe(hash2);
  });

  it('returns a non-empty string', () => {
    const hash = computeContentHash('Test', 'Src', 'https://x.com');
    expect(hash.length).toBeGreaterThan(0);
  });
});
