// src/data/fetchStartups.ts

import type { Startup, BadgeColor } from "@/data/startups";

const API_BASE = "https://graph-one-api.vcscorecard.workers.dev/api/v1";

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

// Map API category names → your frontend CATEGORIES names
// The API uses names like "AI Agents", "AI Infrastructure" which already match,
// but some older records or edge cases may differ — this is a safety net
const API_CATEGORY_NAME_MAP: Record<string, string> = {
  "AI Agents":         "AI Agents",
  "AI Coding":         "AI Coding",
  "AI Search":         "AI Search",
  "AI Video":          "AI Video",
  "AI Voice":          "AI Voice",
  "AI Infrastructure": "AI Infrastructure",
  "AI Healthcare":     "AI Healthcare",
  "AI Robotics":       "AI Robotics",
  // legacy / variant spellings
  "Generative AI":     "AI Agents",   // fallback
  "AI Safety":         "AI Infrastructure",
};

function normalizeCategoryName(apiName?: string): string {
  if (!apiName) return "";
  return API_CATEGORY_NAME_MAP[apiName] ?? apiName;
}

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

function formatFunding(raw?: string): string {
  if (!raw) return "";
  const n = parseFloat(raw);
  if (isNaN(n) || n === 0) return "";
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B+`;
  if (n >= 1_000_000)     return `$${(n / 1_000_000).toFixed(0)}M+`;
  if (n >= 1_000)         return `$${(n / 1_000).toFixed(0)}K+`;
  return `$${n}`;
}

function mapApiToStartup(api: ApiStartup, dummy?: Startup): Startup {
  const categoryName = api.primaryCategory?.name
    ? normalizeCategoryName(api.primaryCategory.name)
    : dummy?.category ?? "AI Agents";

  const categorySlug = api.primaryCategory?.slug ?? "";

  const website = api.websiteUrl
    ? api.websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : dummy?.website ?? "";

  // Derive a logo initial from the name
  const logoInitial = dummy?.logoInitial ?? api.name?.[0]?.toUpperCase() ?? "?";

  // Pick a deterministic background color based on name hash if no dummy
  const fallbackColors = [
    { bg: "#FFF0F0", color: "#FF5A5F" },
    { bg: "#EEF2FF", color: "#6366F1" },
    { bg: "#F0FDF4", color: "#10B981" },
    { bg: "#FFFBEB", color: "#D97706" },
    { bg: "#FDF4FF", color: "#A855F7" },
    { bg: "#F0F9FF", color: "#0EA5E9" },
  ];
  const colorIdx = api.name
    ? api.name.charCodeAt(0) % fallbackColors.length
    : 0;
  const fallbackColor = fallbackColors[colorIdx];

  return {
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

    badgeColor:   dummy?.badgeColor   ?? CATEGORY_BADGE_COLORS[categorySlug] ?? "gray",
    logoInitial,
    logoBg:       dummy?.logoBg       ?? fallbackColor.bg,
    logoColor:    dummy?.logoColor    ?? fallbackColor.color,
    leadInvestor: dummy?.leadInvestor ?? "",
    founders:     dummy?.founders     ?? [],
    tags:         dummy?.tags         ?? [],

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

async function fetchApiStartups(): Promise<ApiStartup[] | null> {
  try {
    const res = await fetch(`${API_BASE}/startups`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.warn(`[fetchStartups] API returned ${res.status} — falling back to empty`);
      return null;
    }

    const json = await res.json();
    const records = json.data ?? json ?? [];

    if (!Array.isArray(records) || records.length === 0) {
      console.warn("[fetchStartups] API returned empty array");
      return null;
    }

    // Only ACTIVE records with a real primaryCategory
    const active = records.filter(
      (r: ApiStartup) =>
        r.status === "ACTIVE" &&
        r.primaryCategory?.name &&
        r.name
    );

    if (active.length === 0) {
      console.warn("[fetchStartups] No ACTIVE records with categories found");
      return null;
    }

    return active;
  } catch (err) {
    console.warn("[fetchStartups] Fetch failed", err);
    return null;
  }
}

export async function getAllStartups(): Promise<Startup[]> {
  const apiData = await fetchApiStartups();
  if (!apiData) return [];
  return apiData.map((api) => mapApiToStartup(api));
}

// ── getCategoryCounts: counts by the normalized category name ──
// This is what BrowseByCategory uses — must match CATEGORIES[].name exactly
export function getCategoryCounts(startups: Startup[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const s of startups) {
    if (!s.category) continue;
    counts[s.category] = (counts[s.category] ?? 0) + 1;
  }
  return counts;
}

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

function parseValuation(v?: string): number {
  if (!v) return 0;
  const m = v.match(/\$([\d.]+)\s*([BMT])/i) ?? v.match(/([\d.]+)\s*([BMT])/i);
  if (!m) return 0;
  const mult = m[2].toUpperCase() === "T" ? 1_000_000 : m[2].toUpperCase() === "B" ? 1_000 : 1;
  return parseFloat(m[1]) * mult;
}