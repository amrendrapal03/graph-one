// src/components/startups/NewAndExploreSection.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_STARTUPS, NEWLY_ADDED_EXTRA, type Startup, type BadgeColor } from "@/data/startups";

// ── helpers ──────────────────────────────────────────────────
function getFaviconUrl(website: string) {
  const domain = website.replace(/^https?:\/\//, "").split("/")[0];
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
}

function parseFundingUSD(v?: string): number {
  if (!v) return 0;
  const usdMatch = v.match(/\$([\d.]+)\s*([BMT])/i);
  const source = usdMatch ?? v.match(/([\d.]+)\s*([BMT])/i);
  if (!source) return 0;
  const num = parseFloat(source[1]);
  const unit = source[2].toUpperCase();
  const mult = unit === "T" ? 1_000_000 : unit === "B" ? 1_000 : 1;
  return num * mult;
}

function parseEmployeeCount(employees: string): number {
  const match = employees.match(/[\d,]+/);
  if (!match) return 0;
  return parseInt(match[0].replace(/,/g, ""), 10);
}

type TeamBucket = "1-50" | "51-200" | "201-1000" | "1000+";
function teamSizeBucket(employees: string): TeamBucket {
  const n = parseEmployeeCount(employees);
  if (n >= 1000) return "1000+";
  if (n >= 201) return "201-1000";
  if (n >= 51) return "51-200";
  return "1-50";
}

// ── badge color palette — maps each Startup/NewEntry's badgeColor to pill colors ──
const BADGE_COLOR_MAP: Record<BadgeColor, { bg: string; text: string }> = {
  coral:  { bg: "rgba(255,90,95,0.10)",  text: "#FF5A5F" },
  blue:   { bg: "rgba(59,130,246,0.10)", text: "#3B82F6" },
  green:  { bg: "rgba(16,185,129,0.10)", text: "#10B981" },
  purple: { bg: "rgba(139,92,246,0.10)", text: "#8B5CF6" },
  amber:  { bg: "rgba(245,158,11,0.10)", text: "#D97706" },
  teal:   { bg: "rgba(20,184,166,0.10)", text: "#14B8A6" },
  pink:   { bg: "rgba(236,72,153,0.10)", text: "#EC4899" },
  orange: { bg: "rgba(249,115,22,0.10)", text: "#EA580C" },
  gray:   { bg: "rgba(107,114,128,0.10)", text: "#6B7280" },
  indigo: { bg: "rgba(99,102,241,0.10)", text: "#6366F1" },
};

// ── company mark (favicon w/ initials fallback) ─────────────
function CompanyMark({
  website, logoInitial, logoBg, logoColor, name, size = 40, radius = 12,
}: { website: string; logoInitial: string; logoBg: string; logoColor: string; name: string; size?: number; radius?: number }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className="flex shrink-0 items-center justify-center font-semibold"
        style={{ width: size, height: size, backgroundColor: logoBg, color: logoColor, borderRadius: radius, fontSize: size * 0.36 }}
      >
        {logoInitial}
      </div>
    );
  }

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-black/[0.05]" style={{ borderRadius: radius }} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={getFaviconUrl(website)}
        alt={`${name} logo`}
        width={size}
        height={size}
        className="relative h-full w-full object-contain"
        style={{ borderRadius: radius }}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

// ── reusable filter dropdown ──────────────────────────────────
type DropdownOption = { value: string; label: string };

function FilterDropdown({
  label, value, options, onChange, widthClass = "min-w-[150px]",
}: {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (v: string) => void;
  widthClass?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selectedLabel = options.find((o) => o.value === value)?.label;
  const display = value === "all" ? label : selectedLabel ?? label;

  return (
    <div ref={ref} className={`relative ${widthClass}`}>
      <button
      suppressHydrationWarning
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between gap-2 rounded-full border px-3.5 sm:px-4 py-2 sm:py-2.5 text-[12.5px] sm:text-[13px] font-medium transition-colors ${
          value !== "all"
            ? "border-[#FF5A5F]/30 bg-[#FF5A5F]/[0.06] text-[#FF5A5F]"
            : "border-black/[0.08] bg-white text-[#3A3A42] hover:border-black/[0.14]"
        }`}
      >
        <span className="truncate">{display}</span>
        <svg width="11" height="11" viewBox="0 0 16 16" fill="none" className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-[calc(100%+6px)] z-20 max-h-[280px] w-[max(100%,200px)] overflow-y-auto rounded-[12px] border border-black/[0.06] bg-white p-1.5 shadow-[0_12px_32px_rgba(17,17,17,0.12)]">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[13px] transition-colors ${
                opt.value === value ? "bg-[#FF5A5F]/[0.08] font-semibold text-[#FF5A5F]" : "text-[#3A3A42] hover:bg-black/[0.035]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── compact logo+name tile (used by Explore All Companies grid) ──
function LogoTile({
  s, size = 48,
}: {
  s: { slug: string; website: string; logoInitial: string; logoBg: string; logoColor: string; name: string; category: string };
  size?: number;
}) {
  return (
    <Link
      href={`/startups/${s.slug}`}
      className="group flex flex-col items-center gap-2 text-center"
    >
      <CompanyMark website={s.website} logoInitial={s.logoInitial} logoBg={s.logoBg} logoColor={s.logoColor} name={s.name} size={size} radius={13} />
      <div className="w-full leading-tight">
        <p className="truncate text-[11.5px] sm:text-[12.5px] font-semibold text-[#16171D] group-hover:text-[#FF5A5F]">{s.name}</p>
        <p className="mt-0.5 truncate text-[10px] sm:text-[11px] text-[#9A98A6]">{s.category}</p>
      </div>
    </Link>
  );
}

// ── horizontal row: logo | company name | category pill (all inline) ──
function LogoRow({
  s, size = 38,
}: {
  s: { slug: string; website: string; logoInitial: string; logoBg: string; logoColor: string; name: string; category: string; badgeColor: BadgeColor };
  size?: number;
}) {
  const badge = BADGE_COLOR_MAP[s.badgeColor] ?? BADGE_COLOR_MAP.gray;

  return (
    <Link
      href={`/startups/${s.slug}`}
      className="group flex items-center gap-2.5 sm:gap-3 rounded-[12px] px-2 py-2 transition-colors hover:bg-black/[0.025]"
    >
      <CompanyMark
        website={s.website}
        logoInitial={s.logoInitial}
        logoBg={s.logoBg}
        logoColor={s.logoColor}
        name={s.name}
        size={size}
        radius={10}
      />
      <p className="min-w-0 flex-1 truncate text-[13px] sm:text-[13.5px] font-semibold text-[#16171D] group-hover:text-[#FF5A5F]">
        {s.name}
      </p>
      <span
        className="shrink-0 rounded-full px-2 sm:px-2.5 py-0.5 text-[10.5px] sm:text-[11.5px] font-medium"
        style={{ backgroundColor: badge.bg, color: badge.text }}
      >
        {s.category}
      </span>
    </Link>
  );
}

// ── main section ────────────────────────────────────────────
export default function NewAndExploreSection() {
  const router = useRouter();

  const NEW_ON_GRAPHONE_LIMIT = 6;
  const recentlyAdded = useMemo(
    () => [...NEWLY_ADDED_EXTRA].sort((a, b) => a.addedDaysAgo - b.addedDaysAgo).slice(0, NEW_ON_GRAPHONE_LIMIT),
    []
  );

  const categoryOptions = useMemo<DropdownOption[]>(() => {
    const unique = Array.from(new Set(ALL_STARTUPS.map((s) => s.category))).sort();
    return [{ value: "all", label: "Category" }, ...unique.map((c) => ({ value: c, label: c }))];
  }, []);

  const fundingStageOptions = useMemo<DropdownOption[]>(() => {
    const unique = Array.from(new Set(ALL_STARTUPS.map((s) => s.latestRound))).sort();
    return [{ value: "all", label: "Funding Stage" }, ...unique.map((c) => ({ value: c, label: c }))];
  }, []);

  const countryOptions = useMemo<DropdownOption[]>(() => {
    const unique = Array.from(new Set(ALL_STARTUPS.map((s) => s.hqCountry))).sort();
    return [{ value: "all", label: "Country" }, ...unique.map((c) => ({ value: c, label: c }))];
  }, []);

  const teamSizeOptions: DropdownOption[] = [
    { value: "all", label: "Team Size" },
    { value: "1-50", label: "1 – 50" },
    { value: "51-200", label: "51 – 200" },
    { value: "201-1000", label: "201 – 1,000" },
    { value: "1000+", label: "1,000+" },
  ];

  const moreFilterOptions: DropdownOption[] = [
    { value: "all", label: "More filters" },
    { value: "unicorn", label: "Unicorns only" },
    { value: "open-source", label: "Open source" },
    { value: "frontier-lab", label: "Frontier labs" },
  ];

  const sortOptions: DropdownOption[] = [
    { value: "trending", label: "Trending" },
    { value: "newest", label: "Newest" },
    { value: "most-funded", label: "Most Funded" },
    { value: "az", label: "A → Z" },
  ];

  const [category, setCategory] = useState("all");
  const [fundingStage, setFundingStage] = useState("all");
  const [country, setCountry] = useState("all");
  const [teamSize, setTeamSize] = useState("all");
  const [moreFilter, setMoreFilter] = useState("all");
  const [sortBy, setSortBy] = useState("trending");

  // Grid is responsive: 3 cols on phone, 4 on tablet, 5 on laptop+, always 2 rows.
  // previewLimit uses the largest (5×2=10) so the dataset always has enough items;
  // CSS grid simply reflows fewer items per row on smaller screens (showing fewer
  // total visible rows worth, which is fine for a "preview" grid).
  const GRID_COLUMNS = 5;
  const GRID_ROWS = 2;
  const previewLimit = GRID_COLUMNS * GRID_ROWS;

  const hasActiveFilters =
    category !== "all" || fundingStage !== "all" || country !== "all" || teamSize !== "all" || moreFilter !== "all";

  const filtered = useMemo(() => {
    let list = ALL_STARTUPS.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (fundingStage !== "all" && s.latestRound !== fundingStage) return false;
      if (country !== "all" && s.hqCountry !== country) return false;
      if (teamSize !== "all" && teamSizeBucket(s.employees) !== teamSize) return false;
      if (moreFilter === "unicorn" && !s.isUnicorn) return false;
      if (moreFilter === "open-source" && !s.isOpenSource) return false;
      if (moreFilter === "frontier-lab" && !s.isFrontierLab) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "newest") return b.founded - a.founded;
      if (sortBy === "most-funded") return parseFundingUSD(b.totalFunding) - parseFundingUSD(a.totalFunding);
      if (sortBy === "az") return a.name.localeCompare(b.name);
      const aRank = a.isTrending ? a.trendingRank ?? 99 : 999;
      const bRank = b.isTrending ? b.trendingRank ?? 99 : 999;
      return aRank - bRank;
    });

    return list;
  }, [category, fundingStage, country, teamSize, moreFilter, sortBy]);

  const previewResults = filtered.slice(0, previewLimit);

  function clearFilters() {
    setCategory("all");
    setFundingStage("all");
    setCountry("all");
    setTeamSize("all");
    setMoreFilter("all");
  }

  function buildExploreUrl() {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (fundingStage !== "all") params.set("stage", fundingStage);
    if (country !== "all") params.set("country", country);
    if (teamSize !== "all") params.set("team", teamSize);
    if (moreFilter !== "all") params.set("filter", moreFilter);
    if (sortBy !== "trending") params.set("sort", sortBy);
    const qs = params.toString();
    return qs ? `/startups/all?${qs}` : "/startups/all";
  }

  return (
    <section className="w-full px-4 pt-4 sm:px-6 sm:pt-5 lg:px-10">
      {/* items-stretch so both panels are the same height; the left panel dictates that height */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[340px_1fr] lg:items-stretch">

        {/* ── New on GraphOne ── */}
        <div className="flex flex-col rounded-[20px] border border-black/[0.06] bg-white p-4 sm:p-5 lg:p-6">
          {/* Header */}
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-[#16171D]">New on GraphOne</h3>
              <p className="mt-1 text-[12.5px] sm:text-[13px] text-[#8B8A99]">Recently added companies.</p>
            </div>
            <Link href="/startups/all?sort=newest" className="shrink-0 text-[12px] sm:text-[12.5px] font-semibold text-[#FF5A5F] hover:underline">
              View all
            </Link>
          </div>

          {/* Rows: logo | name | category pill — all inline */}
          <div className="flex flex-col gap-0.5">
            {recentlyAdded.map((entry) => (
              <LogoRow key={entry.id} s={entry} />
            ))}
          </div>
        </div>

        {/* ── Explore All Companies ── */}
        {/* flex-col + fixed layout so it never grows beyond the left panel's natural height */}
        <div className="flex flex-col rounded-[20px] border border-black/[0.06] bg-white p-4 sm:p-5 lg:p-6">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-[#16171D]">Explore All Companies</h3>
            <p className="mt-1 text-[12.5px] sm:text-[13px] text-[#8B8A99]">Find, filter and discover the right companies.</p>
          </div>

          {/* Single unified filter row — all dropdowns including Sort on the same line.
              Below sm: fixed widths drop in favor of flexible min-widths so dropdowns
              wrap cleanly into rows instead of overflowing/cramping. */}
          <div className="flex flex-wrap items-center gap-2">
            <FilterDropdown label="Category" value={category} options={categoryOptions} onChange={setCategory} widthClass="min-w-[100px] flex-1 sm:flex-none sm:w-[112px]" />
            <FilterDropdown label="Funding Stage" value={fundingStage} options={fundingStageOptions} onChange={setFundingStage} widthClass="min-w-[110px] flex-1 sm:flex-none sm:w-[126px]" />
            <FilterDropdown label="Country" value={country} options={countryOptions} onChange={setCountry} widthClass="min-w-[95px] flex-1 sm:flex-none sm:w-[104px]" />
            <FilterDropdown label="Team Size" value={teamSize} options={teamSizeOptions} onChange={setTeamSize} widthClass="min-w-[100px] flex-1 sm:flex-none sm:w-[110px]" />
            <FilterDropdown label="More filters" value={moreFilter} options={moreFilterOptions} onChange={setMoreFilter} widthClass="min-w-[110px] flex-1 sm:flex-none sm:w-[122px]" />

            {/* Divider — hidden on phone since rows already break naturally */}
            <div className="hidden sm:block h-6 w-px bg-black/[0.08]" />

            {/* Sort — lives in the same row as all other filters */}
            <FilterDropdown label="Trending" value={sortBy} options={sortOptions} onChange={setSortBy} widthClass="min-w-[110px] flex-1 sm:flex-none sm:w-[130px]" />

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Clear filters"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-black/[0.08] text-[#8B8A99] transition-colors hover:border-black/[0.14] hover:text-[#16171D]"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            )}

          </div>

          <div className="my-4 h-px w-full bg-black/[0.06]" />

          {/* Results grid — 3 cols on phone, 4 on tablet, 5 on laptop+ */}
          <div className="flex-1 overflow-hidden">
            {previewResults.length === 0 ? (
              <div className="flex h-full min-h-[120px] flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-black/[0.1] text-center px-4">
                <p className="text-[13px] sm:text-[13.5px] font-semibold text-[#16171D]">No companies match these filters</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-[12px] sm:text-[12.5px] font-semibold text-[#FF5A5F] hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-x-2 gap-y-4 sm:gap-y-5">
                {previewResults.map((s) => (
                  <LogoTile key={s.id} s={s} size={44} />
                ))}
              </div>
            )}
          </div>

          {/* Footer — stacks on phone, single row from sm up */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-black/[0.05] pt-4">
            <Link
              href={buildExploreUrl()}
              className="text-[12px] sm:text-[12.5px] font-semibold text-[#FF5A5F] hover:underline"
            >
              View all {filtered.length} companies
            </Link>

            <button
             suppressHydrationWarning
              type="button"
              onClick={() => router.push(buildExploreUrl())}
              className="flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-[#FF5A5F] px-5 py-2.5 text-[13px] sm:text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(255,90,95,0.5)] transition-transform hover:scale-[1.02]"
            >
              Explore Companies
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}