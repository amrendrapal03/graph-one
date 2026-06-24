export type NormalizeResult = {
  normalized_value: string | null;
  confidence_adjustment: number;
  needs_review: boolean;
};

export function normalizeSlug(slug: string): string {
  return slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function normalizeName(name: string): string {
  return name.trim();
}

export function normalizePricingModel(raw: string): NormalizeResult {
  const cleaned = raw.toLowerCase().trim();
  
  if (cleaned === 'free') {
    return { normalized_value: 'free', confidence_adjustment: 0, needs_review: false };
  }
  if (cleaned.includes('freemium') || (cleaned.includes('free') && (cleaned.includes('+') || cleaned.includes('/') || cleaned.includes('plus') || cleaned.includes('mo')))) {
    return { normalized_value: 'freemium', confidence_adjustment: 0, needs_review: false };
  }
  if (cleaned.includes('open source') || cleaned.includes('open_source') || cleaned.includes('github') || cleaned.includes('mit license') || cleaned.includes('oss')) {
    return { normalized_value: 'open_source', confidence_adjustment: 0, needs_review: false };
  }
  if (cleaned.includes('enterprise')) {
    return { normalized_value: 'enterprise', confidence_adjustment: 0, needs_review: false };
  }
  if (cleaned === 'paid' || cleaned.includes('paid') || cleaned.includes('$') || cleaned.includes('premium')) {
    return { normalized_value: 'paid', confidence_adjustment: 0, needs_review: false };
  }

  const enums = ['free', 'freemium', 'paid', 'open_source', 'enterprise'];
  if (enums.includes(cleaned)) {
    return { normalized_value: cleaned, confidence_adjustment: 0, needs_review: false };
  }

  return {
    normalized_value: null,
    confidence_adjustment: 0,
    needs_review: true,
  };
}

export function normalizeLaunchDate(raw: string): NormalizeResult {
  const trimmed = raw.trim();
  
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return {
      normalized_value: trimmed,
      confidence_adjustment: 0,
      needs_review: false,
    };
  }

  const parsed = new Date(trimmed);
  if (isNaN(parsed.getTime())) {
    return {
      normalized_value: null,
      confidence_adjustment: 0,
      needs_review: true,
    };
  }

  const yyyy = parsed.getFullYear();
  const mm = String(parsed.getMonth() + 1).padStart(2, '0');
  const dd = String(parsed.getDate()).padStart(2, '0');
  const formattedDate = `${yyyy}-${mm}-${dd}`;

  const digitsOnly = trimmed.replace(/\D/g, '');
  const isApproximated = digitsOnly.length === 4;

  if (isApproximated) {
    return {
      normalized_value: `${yyyy}-${mm}-01`,
      confidence_adjustment: -10,
      needs_review: false,
    };
  }

  return {
    normalized_value: formattedDate,
    confidence_adjustment: 0,
    needs_review: false,
  };
}

export function normalizeUrl(raw: string): NormalizeResult {
  let cleaned = raw.trim();
  if (!cleaned) {
    return { normalized_value: null, confidence_adjustment: 0, needs_review: true };
  }

  if (!/^https?:\/\//i.test(cleaned)) {
    cleaned = 'https://' + cleaned;
  }

  try {
    const url = new URL(cleaned);
    const hostname = url.hostname.toLowerCase();
    url.hostname = hostname;
    url.protocol = 'https:';

    let normalized = url.toString();
    if (normalized.endsWith('/')) {
      normalized = normalized.slice(0, -1);
    }
    return {
      normalized_value: normalized,
      confidence_adjustment: 0,
      needs_review: false,
    };
  } catch {
    return {
      normalized_value: null,
      confidence_adjustment: 0,
      needs_review: true,
    };
  }
}

export function normalizeProductFields(raw: {
  slug: string;
  pricing_model: string;
  launch_date?: string | null;
  website_url?: string | null;
  source_url: string;
}) {
  return {
    slug: normalizeSlug(raw.slug),
    pricing_model: normalizePricingModel(raw.pricing_model),
    launch_date: raw.launch_date ? normalizeLaunchDate(raw.launch_date) : { normalized_value: null, confidence_adjustment: 0, needs_review: false },
    website_url: raw.website_url ? normalizeUrl(raw.website_url) : { normalized_value: null, confidence_adjustment: 0, needs_review: false },
    source_url: normalizeUrl(raw.source_url),
  };
}
