// src/data/fetchStartups.ts

import { ALL_STARTUPS, CATEGORIES, type Startup, type BadgeColor } from "@/data/startups";

const API_BASE = "https://graph-one-api.vcscorecard.workers.dev/api/v1";

// ── API response shape (what Sahil's endpoint returns) ────────
type ApiStartup = {
  id: string;
  slug: string;
  name: string;
  websiteUrl?: string;
  logoUrl?: string;
  shortDescription?: string;
  longDescription?: string;
  foundedYear?: number;
  companyStage?: string;
  employeeRange?: string;
  totalFundingUsd?: string;
  latestValuationUsd?: string;
  status: string;
  hqLocation?: {
    city?: string;
    country?: string;
    region?: string;
  };
  primaryCategory?: {
    id: string;
    name: string;
    slug: string;
  };
  categories?: {
    id: string;
    name: string;
    slug: string;
  }[];
};

// ── Category slug from API → display name your frontend uses ──
// API uses "generative-ai", your frontend uses "Generative AI" etc.
// primaryCategory.name should already match but this is a safety net
function normalizeCategoryName(apiName?: string): string {
  if (!apiName) return "";
  // API category names should match your dummy data names directly
  // e.g. "Generative AI", "AI Agents", "AI Coding" etc.
  return apiName;
}

// ── Badge color: derive from primaryCategory slug if no dummy match ──
const CATEGORY_BADGE_COLORS: Record<string, BadgeColor> = {
  "ai-agents":         "coral",
  "ai-coding":         "orange",
  "ai-search":         "purple",
  "ai-video":          "pink",
  "ai-voice":          "amber",
  "ai-infrastructure": "blue",
  "ai-healthcare":     "green",
  "ai-robotics":       "indigo",
  "generative-ai":     "blue",
  "ai-safety":         "green",
};

// ── Format raw funding number string → display string ─────────
// API gives "12500000", we want "$12.5M"
function formatFunding(raw?: string): string {
  if (!raw) return "";
  const n = parseFloat(raw);
  if (isNaN(n)) return "";
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B+`;
  if (n >= 1_000_000)     return `$${(n / 1_000_000).toFixed(0)}M+`;
  if (n >= 1_000)         return `$${(n / 1_000).toFixed(0)}K+`;
  return `$${n}`;
}

// ── Map one API record + matching dummy record → Startup type ──
function mapApiToStartup(api: ApiStartup, dummy?: Startup): Startup {
  const categoryName = api.primaryCategory?.name
    ? normalizeCategoryName(api.primaryCategory.name)
    : dummy?.category ?? "Generative AI";

  const categorySlug = api.primaryCategory?.slug ?? "";

  // Website: strip protocol for your components that use it as domain
  const website = api.websiteUrl
    ? api.websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : dummy?.website ?? "";

  return {
    // ── Fields from API (real data, prefer over dummy) ──────────
    id:           api.slug,
    slug:         api.slug,
    name:         api.name ?? dummy?.name ?? "",
    website,
    founded:      api.foundedYear ?? dummy?.founded ?? 2023,
    hqCity:       api.hqLocation?.city    ?? dummy?.hqCity    ?? "",
    hqCountry:    api.hqLocation?.country ?? dummy?.hqCountry ?? "",
    category:     categoryName,
    employees:    api.employeeRange  ?? dummy?.employees   ?? "",
    totalFunding: api.totalFundingUsd
                    ? formatFunding(api.totalFundingUsd)
                    : dummy?.totalFunding ?? "",
    latestRound:  api.companyStage   ?? dummy?.latestRound  ?? "",
    shortDesc:    api.shortDescription ?? dummy?.shortDesc  ?? "",
    description:  api.longDescription  ?? dummy?.description ?? "",

    // ── Display fields: dummy wins (API doesn't have these yet) ──
    badgeColor:   dummy?.badgeColor   ?? CATEGORY_BADGE_COLORS[categorySlug] ?? "gray",
    logoInitial:  dummy?.logoInitial  ?? api.name?.[0]?.toUpperCase() ?? "?",
    logoBg:       dummy?.logoBg       ?? "#6B7280",
    logoColor:    dummy?.logoColor    ?? "#FFFFFF",
    leadInvestor: dummy?.leadInvestor ?? "",
    founders:     dummy?.founders     ?? [],
    tags:         dummy?.tags         ?? [],

    // ── Curated fields: ALWAYS from dummy for now ────────────────
    // These don't exist in the API yet — stays on dummy data
    // until Sahil adds them, at which point we update here field by field
    isTrending:       dummy?.isTrending,
    trendingRank:     dummy?.trendingRank,
    trendingViews:    dummy?.trendingViews,
    isUnicorn:        dummy?.isUnicorn,
    valuation:        dummy?.valuation,
    valuationAsOf:    dummy?.valuationAsOf,
    isFrontierLab:    dummy?.isFrontierLab,
    isOpenSource:     dummy?.isOpenSource,
    githubStars:      dummy?.githubStars,
    githubStarsAsOf:  dummy?.githubStarsAsOf,
    latestUpdate:     dummy?.latestUpdate,
    collections:      dummy?.collections,
    isEmerging:       dummy?.isEmerging,
    isWatching:       dummy?.isWatching,
    isFeatured:       dummy?.isFeatured,
    isNew:            dummy?.isNew,
    growth:           dummy?.growth,
    sparkline:        dummy?.sparkline,
  };
}

// ── Fetch from API — returns null on any failure ───────────────
async function fetchApiStartups(): Promise<ApiStartup[] | null> {
  try {
    const res = await fetch(`${API_BASE}/startups`, {
      next: { revalidate: 300 }, // cache 5 mins, adjust as needed
    });

    if (!res.ok) {
      console.warn(`[fetchStartups] API returned ${res.status} — falling back to dummy data`);
      return null;
    }

    const json = await res.json();
    const records = json.data ?? json ?? [];

    if (!Array.isArray(records) || records.length === 0) {
      console.warn("[fetchStartups] API returned empty array — falling back to dummy data");
      return null;
    }

    // Filter out STUB records as Sahil instructed
    const active = records.filter((r: ApiStartup) => r.status === "ACTIVE");

    if (active.length === 0) {
      console.warn("[fetchStartups] No ACTIVE records found — falling back to dummy data");
      return null;
    }

    return active;
  } catch (err) {
    console.warn("[fetchStartups] Fetch failed — falling back to dummy data", err);
    return null;
  }
}

// ── Main export: merged list with dummy fallback ───────────────
export async function getAllStartups(): Promise<Startup[]> {
  const apiData = await fetchApiStartups();

  // Total fallback — API completely failed
  if (!apiData) return ALL_STARTUPS;

  // Build lookup map: slug → dummy startup
  const dummyBySlug = new Map(ALL_STARTUPS.map((s) => [s.slug, s]));

  // Merge: for each API record, overlay on matching dummy (if exists)
  const merged = apiData.map((api) =>
    mapApiToStartup(api, dummyBySlug.get(api.slug))
  );

  // Keep dummy-only startups (not yet in API) so sections don't go empty
  const apiSlugs = new Set(apiData.map((a) => a.slug));
  const dummyOnly = ALL_STARTUPS.filter((s) => !apiSlugs.has(s.slug));

  return [...merged, ...dummyOnly];
}

// ── Derived lists (same logic as startups.ts, but on live data) ─
export function getTrending(startups: Startup[]) {
  return startups
    .filter((s) => s.isTrending)
    .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99));
}

export function getUnicorns(startups: Startup[]) {
  return startups
    .filter((s) => s.isUnicorn)
    .sort((a, b) => parseValuation(b.valuation) - parseValuation(a.valuation));
}

export function getFrontierLabs(startups: Startup[]) {
  return startups.filter((s) => s.isFrontierLab);
}

export function getOpenSourceLeaders(startups: Startup[]) {
  return startups
    .filter((s) => s.isOpenSource && s.githubStars)
    .sort((a, b) => parseFloat(b.githubStars ?? "0") - parseFloat(a.githubStars ?? "0"));
}

export function getCategoryCounts(startups: Startup[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const s of startups) {
    counts[s.category] = (counts[s.category] ?? 0) + 1;
  }
  return counts;
}

function parseValuation(v?: string): number {
  if (!v) return 0;
  const m = v.match(/\$([\d.]+)\s*([BMT])/i) ?? v.match(/([\d.]+)\s*([BMT])/i);
  if (!m) return 0;
  const mult = m[2].toUpperCase() === "T" ? 1_000_000 : m[2].toUpperCase() === "B" ? 1_000 : 1;
  return parseFloat(m[1]) * mult;
}