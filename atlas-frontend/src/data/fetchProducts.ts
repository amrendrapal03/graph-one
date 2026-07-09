// src/data/fetchProducts.ts
// Connects the Products section to the live backend API.
// Updated to match the new backend response shape (June 2026).
//
// Strategy:
//   - The backend now returns pre-formatted fields (domain, tagline, categories,
//     saves, likes, comments, trending, alternatives, etc.)
//   - We map those directly into our UI shapes.
//   - On API failure the page keeps working with dummy data.
//   - Client-side caching prevents redundant API calls (60s TTL).

const API_BASE = "https://graph-one-api.vcscorecard.workers.dev/api/v1";

// ── API response shape (what the backend /products endpoints now return) ──
export type ApiProductStartup = {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  foundedYear?: number | null;
  status?: string | null;
  hqLocation?: { country?: string | null } | null;
};

export type ApiProductAlternative = {
  id: string;
  slug: string;
  name: string;
  maker?: string | null;
  domain?: string | null;
  website?: string | null;
  logoUrl?: string | null;
};

export type ApiProduct = {
  id: string;
  startupId: string;
  name: string;
  slug: string;
  description?: string | null;
  about?: string | null;
  website?: string | null;
  logoUrl?: string | null;
  category?: string | null;
  displayCategory?: string | null;
  pricingModel?: "FREE" | "FREEMIUM" | "PAID" | "ENTERPRISE" | null;
  launchDate?: string | null;
  screenshotUrls?: string[];
  features?: string[];
  useCases?: string[];
  isVerified?: boolean;
  isFeatured?: boolean;
  startup?: ApiProductStartup | null;
  // Pre-formatted by backend
  domain?: string | null;
  categoryRaw?: string | null;
  categories?: string[];
  tagline?: string | null;
  company?: string | null;
  foundedYear?: number | null;
  founded?: string | null;
  country?: string | null;
  status?: string | null;
  twitter?: string | null;
  linkedin?: string | null;
  twitterUrl?: string | null;
  linkedinUrl?: string | null;
  alternatives?: ApiProductAlternative[];
  // Engagement
  savesCount?: number;
  likesCount?: number;
  commentsCount?: number;
  collectionsCount?: number;
  trendingRank?: number | null;
  // Pre-formatted display strings
  saves?: string;
  likes?: string;
  comments?: string;
  collections?: number;
  trending?: string | null;
};

// ── UI shapes used by the existing design (do NOT change these) ──
export type ProductCard = {
  id: string | number;
  slug: string;
  name: string;
  description: string;
  tagline?: string;
  category: string;
  categories?: string[];
  badge: string;
  likesCount: number;
  commentsCount: number;
  likes: string;
  comments: string;
  domain: string;
  logoUrl?: string;
  launchDate: string | null;
};

export type ProductDetail = {
  name: string;
  tagline: string;
  maker: string;
  domain: string;
  logoBg: string;
  logoUrl?: string;
  categories: string[];
  saves: string;
  trending: string;
  collections: number;
  launched: string;
  about: string;
  features: string[];
  useCases: string[];
  website: string;
  company: string;
  founded: string;
  country: string;
  status: string;
  twitter: string;
  linkedin: string;
  alternatives: { name: string; maker: string; domain: string }[];
  allCategories: string[];
};

// ── Helpers ──────────────────────────────────────────────────
function toDomain(website?: string | null): string {
  if (!website) return "";
  try {
    const parsed = new URL(website);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return website.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  }
}

function formatLaunch(date?: string | null): string {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  // Skip fake dates
  if (d.getUTCFullYear() === 1970 && d.getUTCMonth() === 0 && d.getUTCDate() === 1) return "";
  return d.toLocaleString("en-US", { month: "short", year: "numeric" });
}

// Stable hash so the same product always produces the same numbers.
function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

// Synthetic values used only when the backend has no real engagement data yet.
function synthLikes(slug: string): string {
  const k = 1 + (hashString(slug) % 90) / 10;
  return `${k.toFixed(1)}K`;
}

function synthComments(slug: string): string {
  return String(50 + (hashString(`${slug}-c`) % 600));
}

const SYNTH_BADGES = [
  "🔥 Trending",
  "❤️ Most used this week",
  "⭐ Top rated",
  "⬆️ Fastest growing",
  "",
  "",
];

function synthBadge(slug: string, isFeatured?: boolean): string {
  if (isFeatured) return "⭐ Featured";
  return SYNTH_BADGES[hashString(`${slug}-b`) % SYNTH_BADGES.length];
}

// Domains that indicate bad/placeholder data — skip these products or use fallback.
const PLACEHOLDER_DOMAINS = new Set(["theresanaiforthat.com"]);

function isPlaceholderProduct(api: ApiProduct): boolean {
  const domain = api.domain || toDomain(api.website);
  if (PLACEHOLDER_DOMAINS.has(domain)) return true;
  if (api.description === "An AI Product." || api.about === "Detailed product description.") return true;
  return false;
}

export type ApiProductPage = {
  items: ApiProduct[];
  total: number;
  page: number;
  limit: number;
  pages: number;
};

// ── Client-side cache (avoids redundant API calls) ───────────
const CACHE_TTL = 60_000; // 60 seconds

type CacheEntry<T> = { data: T; timestamp: number };

// Keyed by `${page}-${limit}` so each page of the real dataset caches independently.
const listCache = new Map<string, CacheEntry<ApiProductPage>>();
const detailCache = new Map<string, CacheEntry<ApiProduct>>();

function isExpired<T>(entry: CacheEntry<T> | null | undefined): boolean {
  if (!entry) return true;
  return Date.now() - entry.timestamp > CACHE_TTL;
}

// ── Map one API product → listing card shape ──────────────────
export function mapApiToCard(api: ApiProduct, dummy?: Partial<ProductCard>): ProductCard {
  const domain = api.domain || toDomain(api.website) || dummy?.domain || "";
  const categories = api.categories?.length
    ? api.categories
    : api.displayCategory
      ? [api.displayCategory]
      : dummy?.categories ?? [];

  // Use backend-provided engagement strings if non-zero, otherwise fall back
  const hasRealLikes = (api.likesCount ?? 0) > 0;
  const hasRealComments = (api.commentsCount ?? 0) > 0;

  return {
    id: api.id,
    slug: api.slug,
    name: api.name ?? dummy?.name ?? "",
    description: api.description ?? api.tagline ?? dummy?.description ?? "",
    tagline: api.tagline ?? api.description ?? dummy?.tagline ?? "",
    category: categories[0] ?? dummy?.category ?? "",
    categories,
    badge: dummy?.badge ?? synthBadge(api.slug, api.isFeatured),
    likesCount: api.likesCount ?? dummy?.likesCount ?? 0,
    commentsCount: api.commentsCount ?? dummy?.commentsCount ?? 0,
    likes: hasRealLikes ? (api.likes ?? String(api.likesCount)) : (dummy?.likes ?? synthLikes(api.slug)),
    comments: hasRealComments ? (api.comments ?? String(api.commentsCount)) : (dummy?.comments ?? synthComments(api.slug)),
    domain,
    logoUrl: api.logoUrl ?? undefined,
    launchDate: api.launchDate ?? dummy?.launchDate ?? null,
  };
}

// ── Map one API product → detail page shape ───────────────────
export function mapApiToDetail(api: ApiProduct, dummy?: Partial<ProductDetail>): ProductDetail {
  const domain = api.domain || toDomain(api.website) || dummy?.domain || "";
  const categories = api.categories?.length
    ? api.categories
    : api.displayCategory
      ? [api.displayCategory]
      : dummy?.categories ?? [];

  // Alternatives are now pre-formatted by the backend
  const alternatives = (api.alternatives ?? []).map((alt) => ({
    name: alt.name,
    maker: alt.maker ?? "",
    domain: alt.domain ?? "",
  }));

  const hasRealSaves = (api.savesCount ?? 0) > 0;
  const hasRealLikes = (api.likesCount ?? 0) > 0;

  return {
    name: api.name ?? dummy?.name ?? "",
    tagline: api.tagline ?? api.description ?? dummy?.tagline ?? "",
    maker: api.company ?? api.startup?.name ?? dummy?.maker ?? "",
    domain,
    logoBg: dummy?.logoBg ?? "#1F2430",
    logoUrl: api.logoUrl ?? undefined,
    categories,
    about: api.about ?? api.description ?? dummy?.about ?? "",
    features: api.features?.length ? api.features : dummy?.features ?? [],
    useCases: api.useCases?.length ? api.useCases : dummy?.useCases ?? [],
    launched: formatLaunch(api.launchDate) || dummy?.launched || "",
    website: domain || dummy?.website || "",
    company: api.company ?? api.startup?.name ?? dummy?.company ?? "",
    alternatives: alternatives.length ? alternatives : dummy?.alternatives ?? [],
    allCategories: categories,
    // Engagement — use backend values if real, otherwise synthetic/dummy
    saves: hasRealSaves ? (api.saves ?? String(api.savesCount)) : (dummy?.saves ?? synthLikes(api.slug)),
    trending: api.trending ?? dummy?.trending ?? `#${1 + (hashString(api.slug) % 20)}`,
    collections: api.collectionsCount ?? dummy?.collections ?? 10 + (hashString(`${api.slug}-col`) % 50),
    // Startup info
    founded: api.founded ?? dummy?.founded ?? "",
    country: api.country ?? dummy?.country ?? "",
    status: api.status ?? dummy?.status ?? "Active",
    // Social links
    twitter: api.twitter ?? api.twitterUrl ?? dummy?.twitter ?? "",
    linkedin: api.linkedin ?? api.linkedinUrl ?? dummy?.linkedin ?? "",
  };
}

// ── Fetch one page of products from the API (null on failure) ──
// The backend now holds 500+ products across many pages — this fetches a
// single page (default 30/page) so callers can page through the full set.
export async function fetchApiProductsPage(
  page = 1,
  limit = 30,
): Promise<ApiProductPage | null> {
  const cacheKey = `${page}-${limit}`;
  const cached = listCache.get(cacheKey);
  if (!isExpired(cached)) {
    return cached!.data;
  }

  try {
    const res = await fetch(`${API_BASE}/products?page=${page}&limit=${limit}`);
    if (!res.ok) {
      console.warn(`[fetchProducts] API returned ${res.status} — using dummy data`);
      return cached?.data ?? null;
    }
    const json = await res.json();
    const records = (json.data ?? []) as ApiProduct[];
    const pagination = json.pagination ?? { page, limit, total: records.length, pages: 1 };

    // Filter out placeholder/junk products that haven't been cleaned yet
    const cleaned = records.filter((p) => !isPlaceholderProduct(p));

    const result: ApiProductPage = {
      items: cleaned,
      total: pagination.total ?? cleaned.length,
      page: pagination.page ?? page,
      limit: pagination.limit ?? limit,
      pages: pagination.pages ?? 1,
    };

    listCache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (err) {
    console.warn("[fetchProducts] Fetch failed — using dummy data", err);
    return cached?.data ?? null;
  }
}

// ── Fetch the first page of products (kept for backward compatibility) ──
export async function fetchApiProducts(): Promise<ApiProduct[] | null> {
  const result = await fetchApiProductsPage(1, 30);
  if (!result || result.items.length === 0) return null;
  return result.items;
}

// ── Search across the full backend dataset (not just already-loaded pages) ──
// The /products listing endpoint doesn't support a `q` filter on the live
// API yet, so we use the dedicated GET /search?q=... endpoint instead. It
// returns lightweight rows (id, name, slug, description, category) — we
// map those directly into cards so the search bar can find any of the
// 500+ ingested products, not just the ones already loaded into memory.
type SearchRow = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  category?: string | null;
};

const searchCache = new Map<string, CacheEntry<SearchRow[]>>();

function mapSearchRowToCard(row: SearchRow): ProductCard {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description ?? "",
    tagline: row.description ?? "",
    category: row.category ?? "",
    categories: row.category ? [row.category] : [],
    badge: "",
    likesCount: 0,
    commentsCount: 0,
    likes: synthLikes(row.slug),
    comments: synthComments(row.slug),
    domain: "",
    logoUrl: undefined,
    launchDate: null,
  };
}

export async function fetchApiProductsSearch(query: string): Promise<ProductCard[] | null> {
  const q = query.trim();
  if (q.length < 2) return null;

  const cacheKey = q.toLowerCase();
  const cached = searchCache.get(cacheKey);
  if (!isExpired(cached)) {
    return cached!.data.map(mapSearchRowToCard);
  }

  try {
    const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(q)}`);
    if (!res.ok) {
      console.warn(`[fetchProducts] Search API returned ${res.status} for "${q}"`);
      return cached?.data.map(mapSearchRowToCard) ?? null;
    }
    const json = await res.json();
    const rows = (json.products ?? []) as SearchRow[];
    if (rows.length === 0) return null;

    searchCache.set(cacheKey, { data: rows, timestamp: Date.now() });
    return rows.map(mapSearchRowToCard);
  } catch (err) {
    console.warn(`[fetchProducts] Search fetch failed for "${q}"`, err);
    return cached?.data.map(mapSearchRowToCard) ?? null;
  }
}

// ── Fetch a single product by slug from the API (null on failure) ──
export async function fetchApiProductBySlug(slug: string): Promise<ApiProduct | null> {
  // Return cached data if still fresh
  const cached = detailCache.get(slug);
  if (!isExpired(cached)) {
    return cached!.data;
  }

  try {
    const res = await fetch(`${API_BASE}/products/${slug}`);
    if (!res.ok) {
      console.warn(`[fetchProducts] API returned ${res.status} for ${slug} — using dummy data`);
      return cached?.data ?? null;
    }
    const json = await res.json();
    const product = (json.data ?? null) as ApiProduct | null;
    // Don't serve placeholder products on detail page either
    if (product && isPlaceholderProduct(product)) return null;

    // Cache the result
    if (product) {
      detailCache.set(slug, { data: product, timestamp: Date.now() });
    }
    return product;
  } catch (err) {
    console.warn(`[fetchProducts] Fetch failed for ${slug} — using dummy data`, err);
    return cached?.data ?? null;
  }
}
