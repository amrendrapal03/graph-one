// src/data/fetchHomepage.ts

import type {
  Stat,
  FundingRound,
  Founder,
  TrendingInvestor,
  NewsItem,
  Job,
  Paper,
  Product,
  Investor,
} from "@/data/homepage";
import type { Startup } from "@/data/startups";

import {
  HOMEPAGE_STATS,
  FUNDING_ROUNDS,
  FOUNDERS_SPOTLIGHT,
  TRENDING_INVESTORS,
  NEWS_ITEMS,
  LATEST_JOBS_EXTENDED,
  RESEARCH_PAPERS,
  TOP_INVESTORS,
  TOP_PRODUCTS,
} from "@/data/homepage";
import { TRENDING_EXTENDED, ALL_STARTUPS } from "@/data/startups";

const BASE = "https://graph-one-api.vcscorecard.workers.dev/api/v1";

async function safeFetch<T>(url: string, fallback: T): Promise<T> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000); // 3s timeout
    const res = await fetch(url, {
      next: { revalidate: 60 },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return fallback;
    const json = await res.json();
    if (!json.success || !json.data) return fallback;
    return json.data as T;
  } catch {
    return fallback;
  }
}

export type HomepageData = {
  stats: Stat[];
  trendingStartups: Startup[];
  fundingRounds: FundingRound[];
  founders: Founder[];
  mostSearched: Startup[];
  products: Product[];
  investors: Investor[];
  news: NewsItem[];
  jobs: Job[];
};

export async function fetchHomepageData(): Promise<HomepageData> {
  const [
    stats,
    trendingStartups,
    fundingRounds,
    founders,
    mostSearched,
    products,
    investors,
    news,
    jobs,
  ] = await Promise.all([
    safeFetch<Record<string, number>>(
  `${BASE}/homepage/stats`,
  {}
).then(raw => {
  if (
  !raw ||
  !raw.startup_count ||
  !raw.founder_count ||
  !raw.investor_count ||
  !raw.total_funding_usd ||
  !raw.countries_covered
) return HOMEPAGE_STATS;
  return [
    { value: `${raw.startup_count.toLocaleString()}+`, label: "AI Companies",    growth: `+${raw.startup_growth_pct}% this month`, color: "#FF5A5F", iconPath: "", iconType: "building"  as const },
    { value: `${raw.founder_count.toLocaleString()}+`, label: "Founders",        growth: `+${raw.founder_growth_pct}% this month`, color: "#3B82F6", iconPath: "", iconType: "person"   as const },
    { value: `${raw.investor_count.toLocaleString()}+`,label: "Investors",       growth: `+${raw.investor_growth_pct}% this month`,color: "#10B981", iconPath: "", iconType: "trending" as const },
    { value: `$${(raw.total_funding_usd / 1_000_000_000).toFixed(0)}B+`,         label: "Funding Tracked", growth: "+75% YoY 2025",  color: "#F59E0B", iconPath: "", iconType: "dollar"   as const },
    { value: `${raw.news_count?.toLocaleString() ?? "18,240"}+`, label: "News & Updates", growth: `+${raw.news_growth_pct ?? 4.2}% this month`, color: "#8B5CF6", iconPath: "", iconType: "news" as const },
    { value: `${raw.countries_covered}`,               label: "Countries Covered",growth: "Global reach",                           color: "#0EA5E9", iconPath: "", iconType: "globe"    as const },
  ] satisfies Stat[];
}),
    safeFetch<any[]>(
  `${BASE}/homepage/trending-startups?limit=7`,
  []
).then(raw => {
  if (!raw || raw.length === 0) return TRENDING_EXTENDED.slice(0, 7);
  return raw.map((s: any) => {
  const dummy =
    TRENDING_EXTENDED.find(t => t.slug === s.slug) ??
    ALL_STARTUPS.find(t => t.slug === s.slug);
  const fundingUsd = parseFloat(s.totalFundingUsd ?? "0");
  const totalFunding = fundingUsd >= 1_000_000_000
    ? `$${(fundingUsd / 1_000_000_000).toFixed(1)}B+`
    : fundingUsd >= 1_000_000
    ? `$${(fundingUsd / 1_000_000).toFixed(0)}M+`
    : dummy?.totalFunding ?? "—";
  return {
    ...(dummy ?? {}),
    id: s.slug,
    name: s.name,
    slug: s.slug,
    website: dummy?.website ?? s.websiteUrl ?? `${s.slug}.com`,
    category: s.primaryCategory?.name ?? dummy?.category ?? "AI",
    hqCity: s.hqLocation?.city ?? dummy?.hqCity ?? "",
    hqCountry: s.hqLocation?.country ?? dummy?.hqCountry ?? "",
    shortDesc: s.shortDescription ?? dummy?.shortDesc ?? "",
    description: s.shortDescription ?? dummy?.description ?? "",
    trendingRank: s.trendRank,
    isTrending: true,
    founded: dummy?.founded ?? 2020,
    badgeColor: dummy?.badgeColor ?? "blue" as const,
    employees: s.employeeRange ?? dummy?.employees ?? "—",
    totalFunding,
    latestRound: dummy?.latestRound ?? "—",
    leadInvestor: dummy?.leadInvestor ?? "—",
    founders: dummy?.founders ?? [],
    logoInitial: s.name?.[0] ?? "A",
    logoBg: dummy?.logoBg ?? "#111111",
    logoColor: dummy?.logoColor ?? "#FFFFFF",
    tags: dummy?.tags ?? [s.primaryCategory?.name ?? "AI"],
    open_job_count: s.openJobsCount ?? dummy?.open_job_count ?? 0,
  };
});
}),
    safeFetch<any[]>(
  `${BASE}/homepage/funding-rounds?limit=10`,
  []
).then(raw => {
  if (!raw || raw.length === 0) return FUNDING_ROUNDS;
  return raw.map((r: any) => {
    const dummy = FUNDING_ROUNDS.find(f => f.slug === r.startup?.slug);
    const amountUsd = parseFloat(r.amountUsd ?? "0");
    const amount = amountUsd >= 1_000_000_000
      ? `$${(amountUsd / 1_000_000_000).toFixed(1)}B`
      : `$${(amountUsd / 1_000_000).toFixed(0)}M`;
    const roundLabel = (r.roundType ?? "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c: string) => c.toUpperCase());
    const lead = r.participants?.find((p: any) => p.role === "LEAD")?.investorName
      ?? r.participants?.[0]?.investorName
      ?? "Undisclosed";
    const daysAgo = Math.floor(
      (Date.now() - new Date(r.announcedAt).getTime()) / (1000 * 60 * 60 * 24)
    );
    const timeAgo = daysAgo === 0 ? "Today"
      : daysAgo === 1 ? "1d ago"
      : daysAgo < 30 ? `${daysAgo}d ago`
      : `${Math.floor(daysAgo / 30)}m ago`;
    return {
      id: r.id,
      company: r.startup?.name ?? "Unknown",
      slug: r.startup?.slug ?? "",
      round: roundLabel,
      amount,
      leadInvestor: lead,
      timeAgo,
      logoBg: dummy?.logoBg ?? "#111111",
      logoColor: dummy?.logoColor ?? "#FFFFFF",
      logoInitial: r.startup?.name?.[0] ?? "A",
      website: dummy?.website ?? `${r.startup?.slug ?? ""}.com`,
      accentColor: dummy?.accentColor ?? "#1a1a1a",
    };
  });
}),
    safeFetch<any[]>(
  `${BASE}/homepage/founders?limit=10`,
  []
).then(raw => {
  if (!raw || raw.length === 0) return FOUNDERS_SPOTLIGHT;
  return raw;
}),
    safeFetch<any[]>(
  `${BASE}/homepage/most-searched?limit=5`,
  []
).then(raw => {
  if (!raw || raw.length === 0) return TRENDING_EXTENDED.slice(0, 5);
  const mapped = raw
    .map((s: any) => ALL_STARTUPS.find(t => t.slug === s.slug))
    .filter((s): s is typeof ALL_STARTUPS[0] => s !== undefined);
  if (mapped.length < 3) return TRENDING_EXTENDED.slice(0, 5);
  return mapped;
}),
    safeFetch<any[]>(
  `${BASE}/homepage/products?limit=10`,
  []
).then(raw => {
  if (!raw || raw.length === 0 || raw.every((p: any) => !p.heatRank)) return TOP_PRODUCTS;
  return raw.map((p: any) => ({
    id: p.slug,
    name: p.name,
    company: p.startup?.name ?? "—",
    companySlug: p.startup?.slug ?? "",
    website: p.startup?.slug ? `${p.startup.slug}.com` : "",
    description: p.description ?? "",
    category: p.category ?? "AI",
    categoryColor: "#FF5A5F",
    logoBg: "#111111",
    logoColor: "#FFFFFF",
    logoInitial: p.name?.[0] ?? "A",
    isHottest: p.isHottest ?? false,
    hottestRank: p.hottestRank ?? 99,
  }));
}),
    safeFetch<any[]>(
  `${BASE}/homepage/investors?limit=20`,
  []
).then(raw => {
  if (!raw || raw.length === 0 || raw.every((i: any) => !i.topInvestorRank)) return TOP_INVESTORS;
  return raw.map((inv: any) => ({
    id: inv.id,
    name: inv.name,
    type: inv.investorType === "VENTURE_CAPITAL" ? "VC Firm"
      : inv.investorType === "CORPORATE_VC" ? "Corporate VC"
      : inv.investorType === "ACCELERATOR" ? "Accelerator"
      : inv.investorType === "ANGEL" ? "Angel"
      : "VC Firm",
    aum: inv.aum ?? "—",
    aiInvestments: inv.aiInvestments ?? 0,
    portfolioCompanies: inv.portfolioCount ?? 0,
    totalRaised: inv.totalDeployed ?? "—",
    logoBg: "#111111",
    logoColor: "#FFFFFF",
    logoInitial: inv.name?.[0] ?? "A",
    website: inv.websiteUrl
      ? inv.websiteUrl.replace("https://", "").replace("http://", "").replace(/\/$/, "")
      : `${inv.slug}.com`,
    notable: inv.portfolio?.map((p: any) => p.name).join(", ") ?? "—",
    portfolio: (inv.portfolio ?? []).map((p: any) => ({
      name: p.name,
      domain: p.logoUrl
        ? p.logoUrl.replace("https://www.google.com/s2/favicons?domain=", "").split("&")[0]
        : `${p.name.toLowerCase().replace(/\s+/g, "")}.com`,
    })),
    growth: inv.growthPct ? `${inv.growthPct}%` : `${inv.aiInvestments} deals`,
  }));
}),
    safeFetch<any[]>(
  `${BASE}/homepage/news?limit=10`,
  []
).then(raw => {
  if (!raw || raw.length === 0 || raw.every((n: any) => !n.tag)) return NEWS_ITEMS;
  return raw.map((n: any) => ({
    id: n.id,
    tag: n.tag ?? "TOP STORY",
    tagColor: "coral",
    title: n.title,
    description: n.summary?.startsWith("Company Announcement:") ? "" : (n.summary ?? ""),
    date: new Date(n.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    timeAgo: (() => {
      const diff = Date.now() - new Date(n.publishedAt).getTime();
      const h = Math.floor(diff / 3600000);
      const d = Math.floor(diff / 86400000);
      return h < 24 ? `${h}h ago` : `${d}d ago`;
    })(),
    source: (n.sourceName ?? "").replace(" Newsroom", ""),
    sourceInitial: n.sourceInitial ?? n.sourceName?.[0] ?? "N",
    sourceBg: n.sourceBg ?? "#111111",
    sourceLogo: n.sourceLogo ?? "",
    featured: n.isFeatured ?? false,
    featuredImage: n.imageUrl ?? undefined,
    sourceUrl: n.sourceUrl,
    editorsPick: n.isEditorsPick ?? false,
    editorsPickImage: n.imageUrl ?? undefined,
  }));
}),
    safeFetch<any[]>(
  `${BASE}/homepage/jobs?limit=15`,
  []
).then(raw => {
  if (!raw || raw.length === 0) return LATEST_JOBS_EXTENDED;
  return raw.map((j: any) => {
    const dummy = LATEST_JOBS_EXTENDED.find(d => d.company.toLowerCase() === j.startup?.name?.toLowerCase());
    const salaryMin = j.salaryMinUsd;
    const salaryMax = j.salaryMaxUsd;
    const salary = salaryMin && salaryMax
      ? `$${Math.round(salaryMin / 1000)}K–$${Math.round(salaryMax / 1000)}K`
      : salaryMin
      ? `$${Math.round(salaryMin / 1000)}K+`
      : "Undisclosed";
    const postedAt = new Date(j.postedAt);
    const daysAgo = Math.floor((Date.now() - postedAt.getTime()) / (1000 * 60 * 60 * 24));
    const hoursAgo = Math.floor((Date.now() - postedAt.getTime()) / (1000 * 60 * 60));
    const postedAgo = hoursAgo < 24 ? `${hoursAgo}h ago`
      : daysAgo === 1 ? "1d ago"
      : `${daysAgo}d ago`;
    return {
      id: j.id,
      title: j.title,
      company: j.startup?.name ?? "Unknown",
      companySlug: j.startup?.slug ?? "",
      website: j.startup?.logoUrl ?? dummy?.website ?? `${j.startup?.slug ?? ""}.com`,
      logoBg: dummy?.logoBg ?? "#111111",
      logoColor: dummy?.logoColor ?? "#FFFFFF",
      logoInitial: j.startup?.name?.[0] ?? "A",
      location: j.location?.city
        ? `${j.location.city}, ${j.location.country}`
        : j.isRemote ? "Remote" : "On-site",
      type: j.jobType === "FULL_TIME" ? "Full-time"
  : j.jobType === "PART_TIME" ? "Part-time"
  : j.jobType === "CONTRACT" ? "Contract"
  : j.roleFamily ?? j.department ?? "Full-time",
      salary,
      isNew: j.isNew ?? false,
      postedAgo,
      activelyHiring: true,
      featured: j.isTrending ?? false,
      tags: j.tags ?? [j.roleFamily ?? "Engineering"].filter(Boolean),
    };
  });
}),
  ]);

  return {
    stats,
    trendingStartups,
    fundingRounds,
    founders,
    mostSearched,
    products,
    investors,
    news,
    jobs,
  };
}