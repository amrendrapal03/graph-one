import { RESERVED_SLUGS } from './news.constants.js';

export function generateSlug(title: string): string {
  let slug = title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);

  if (RESERVED_SLUGS.includes(slug as typeof RESERVED_SLUGS[number])) {
    slug = `article-${slug}`;
  }

  const suffix = Date.now().toString(36).slice(-6);
  return `${slug}-${suffix}`;
}

export function normalizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.hash = '';

    const params = Array.from(parsed.searchParams.entries());
    params.sort((a, b) => a[0].localeCompare(b[0]));
    parsed.search = '';
    for (const [key, value] of params) {
      parsed.searchParams.append(key, value);
    }

    let normalized = parsed.toString();
    normalized = normalized.replace(/\/+$/, '');

    return normalized;
  } catch {
    return url.replace(/#.*$/, '').replace(/\/+$/, '');
  }
}

export function computeContentHash(title: string, sourceName: string, canonicalUrl: string): string {
  const input = `${title.toLowerCase().trim()}|${sourceName.toLowerCase().trim()}|${normalizeUrl(canonicalUrl)}`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36).padStart(8, '0');
}
