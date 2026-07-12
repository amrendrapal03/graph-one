"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { HERO_ORB_CARDS } from "@/data/homepage";
import type { Startup } from "@/data/startups";

/* ─── Square icon card ─────────────────────────────────────────── */
function OrbCard({
  website,
  label,
  slug,
  style,
  delay,
  size = 82,
}: {
  website: string;
  label: string;
  slug: string;
  style: React.CSSProperties;
  delay: string;
  size?: number;
}) {
  return (
    <Link
      href={`/startups/${slug}`}
      className="absolute flex flex-col items-center justify-center gap-2 bg-white rounded-2xl border border-[#F0F0F0] shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{
        width: size,
        height: size,
        ...style,
        animation: `floatY 4s ease-in-out ${delay} infinite`,
      }}
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=128&domain=${website}`}
        alt={label}
        width={24}
        height={24}
        style={{ objectFit: "contain" }}
      />
      <span className="text-[11px] font-semibold text-[#222] text-center leading-tight px-1">
        {label}
      </span>
    </Link>
  );
}

/* ─── "Most searched" pill ─────────────────────────────────────── */
function SearchPill({
  name,
  website,
  label,
}: {
  name: string;
  website: string;
  label: string;
}) {
  return (
    <Link
      href={`/startups/${name}`}
      className="flex-shrink-0 flex items-center gap-1.5 bg-white border border-[#E5E5E5] rounded-lg px-2.5 py-1.5 hover:border-[#C8C8C8] hover:shadow-sm transition-all duration-200"
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=64&domain=${website}`}
        alt={label}
        width={16}
        height={16}
        className="flex-shrink-0"
        style={{ objectFit: "contain" }}
      />
      <span className="text-[12.5px] font-semibold text-[#374151] whitespace-nowrap">
        {label}
      </span>
    </Link>
  );
}

/* ─── Main hero ────────────────────────────────────────────────── */
export default function HeroSection({ mostSearched }: { mostSearched: Startup[] }) {

  const router = useRouter();

  const CX = 180;
  const CY = 180;

  const searchPills = mostSearched.slice(0, 5).map(s => ({
  name: s.slug,
  website: s.website,
  label: s.name,
}));

  /* 5 spoke angles */
  const angles = [-90, -18, 54, 126, 198];

  const pt = (angle: number, r: number) => ({
    x: CX + r * Math.cos((angle * Math.PI) / 180),
    y: CY + r * Math.sin((angle * Math.PI) / 180),
  });

  /* 5 concentric rings like the reference */
  const rings = [40, 70, 100, 130, 160];

  /* Sparse dots per ring — only a handful, placed at specific angles */
  const ringDots: { r: number; angles: number[]; size: number; opacity: number }[] = [
    { r: 55,  angles: [0, 72, 144, 216, 288],              size: 2.5, opacity: 0.35 },
    { r: 95,  angles: [20, 92, 164, 236, 308, 56, 128],    size: 3,   opacity: 0.30 },
    { r: 140, angles: [10, 46, 82, 118, 190, 262, 334],    size: 3,   opacity: 0.25 },
    { r: 185, angles: [0, 36, 72, 108, 144, 216, 252, 288, 324], size: 3.5, opacity: 0.55 },
    { r: 225, angles: [18, 54, 90, 126, 162, 198, 234, 270, 306, 342], size: 2.5, opacity: 0.20 },
  ];

  const [query, setQuery] = useState("");
const [results, setResults] = useState<any>(null);
const [showDropdown, setShowDropdown] = useState(false);
const [loading, setLoading] = useState(false);
const dropdownRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const handleClickOutside = (e: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
      setShowDropdown(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

useEffect(() => {
  if (query.trim().length < 2) { setResults(null); setShowDropdown(false); return; }
  const timer = setTimeout(async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://graph-one-api.vcscorecard.workers.dev/api/v1/search?q=${encodeURIComponent(query.trim())}`);
      const json = await res.json();
      setResults(json);
      setShowDropdown(true);
    } catch { setResults(null); }
    finally { setLoading(false); }
  }, 300);
  return () => clearTimeout(timer);
}, [query]);

const handleSearch = () => {
  if (query.trim()) {
    router.push(`/startups/all?q=${encodeURIComponent(query.trim())}`);
    setShowDropdown(false);
  }
};

const handleItemClick = (url: string) => {
  router.push(url);
  setShowDropdown(false);
  setQuery("");
};

const flatResults = results ? [
  ...(results.startups ?? []).slice(0, 2).map((i: any) => ({ ...i, type: "Startup", url: `/startups/${i.slug}`, badge: "Startup" })),
  ...(results.products ?? []).slice(0, 1).map((i: any) => ({ ...i, type: "Product", url: `/products/${i.slug}`, badge: "Product" })),
  ...(results.investors ?? []).slice(0, 1).map((i: any) => ({ ...i, type: "Investor", url: `/investors/${i.slug}`, badge: "Investor" })),
  ...(results.founders ?? []).slice(0, 1).map((i: any) => ({ ...i, type: "Founder", url: `/founders/${i.slug}`, badge: "Founder" })),
  ...(results.jobs ?? []).slice(0, 1).map((i: any) => ({ ...i, type: "Job", url: `/jobs/${i.slug}`, badge: "Job" })),
  ...(results.news ?? []).slice(0, 2).map((i: any) => ({ ...i, type: "News", url: `/news/${i.slug}`, badge: "News" })),
].slice(0, 5) : [];

  return (
    <section className="relative px-4 sm:px-6 lg:px-10 py-4 lg:py-6">
  <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-center min-h-[380px]">
        {/* ── LEFT ─────────────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col justify-center max-w-[580px] overflow-visible">

          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold mb-5 tracking-wide w-fit"
            style={{ background: "#FEF0F0", color: "#FF5A5F" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] inline-block animate-pulse" />
            LIVE AI INTELLIGENCE
          </div>

          <h1 className="text-[clamp(28px,4.5vw,50px)] font-black text-[#111] leading-[1.1] tracking-tight mb-4">
            The Global Intelligence<br />
            Layer <span style={{ color: "#FF5A5F" }}>for AI.</span>
          </h1>

          <p className="text-[15px] text-[#717171] leading-relaxed mb-7 max-w-[460px]">
            One graph connecting companies, founders, investors, products,
            funding and talent.
          </p>

          <div ref={dropdownRef} className="relative max-w-[560px] mb-5">
  <div className="flex items-center gap-3 bg-white border border-[#EBEBEB] rounded-2xl px-4 py-3 shadow-sm hover:border-[#D0D0D0] focus-within:border-[#FF5A5F] focus-within:ring-2 focus-within:ring-[#FF5A5F]/10 transition-all">
    <svg width="17" height="17" fill="none" stroke="#9CA3AF" strokeWidth="1.8" viewBox="0 0 24 24" className="flex-shrink-0">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
    <input
      suppressHydrationWarning
      type="text"
      placeholder="Search companies, founders, investors, products or funding rounds..."
      className="flex-1 outline-none bg-transparent text-[13px] text-[#222] placeholder-[#B0B0B0] min-w-0"
      value={query}
      onChange={e => setQuery(e.target.value)}
      onKeyDown={e => e.key === "Enter" && handleSearch()}
    />
    <button
      suppressHydrationWarning
      className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
      style={{ background: "#FF5A5F" }}
      aria-label="Search"
      onClick={handleSearch}
    >
      <svg width="15" height="15" fill="none" stroke="white" strokeWidth="2.4" viewBox="0 0 24 24">
        <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
      </svg>
    </button>
  </div>

  {showDropdown && (
  <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#E8E8E8] rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] overflow-hidden z-50"
    style={{ animation: "fadeIn 0.15s ease-out" }}>
    {loading && (
      <div className="px-5 py-4 text-[12px] text-[#9CA3AF]">Searching...</div>
    )}
    {!loading && flatResults.length === 0 && (
      <div className="px-5 py-8 text-center">
        <p className="text-[13.5px] font-bold text-[#222]">No results found for &quot;{query}&quot;</p>
        <p className="text-[12px] text-[#717171] mt-1">Double check your spelling or try another keyword.</p>
      </div>
    )}
    {!loading && flatResults.length > 0 && (
      <div className="py-2">
        {flatResults.map((item: any, idx: number) => (
          <div key={idx} onClick={() => handleItemClick(item.url)}
            className="flex items-center justify-between px-4 py-3 cursor-pointer transition-all border-l-[3.5px] border-transparent hover:bg-[#FFF0F2] hover:border-[#FF5A5F]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center flex-shrink-0 overflow-hidden">
                {item.logoUrl ? (
                  <img src={item.logoUrl} alt="" width={32} height={32} style={{ objectFit: "contain" }} />
                ) : (
                  <img src={`https://www.google.com/s2/favicons?sz=64&domain=${item.slug}.com`} alt="" width={20} height={20} style={{ objectFit: "contain" }} />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#222] truncate leading-tight">
                  {item.name ?? item.title}
                </p>
                <p className="text-[11px] text-[#717171] truncate mt-0.5 max-w-[380px]">
                  {item.description ?? item.summary ?? item.category ?? ""}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#9CA3AF] bg-[#F3F4F6] px-2 py-0.5 rounded-full flex-shrink-0 ml-3">
              {item.badge}
            </span>
          </div>
        ))}
      </div>
    )}
  </div>
)}
</div>

          <div className="flex flex-col gap-2.5">
  <span className="text-[12px] font-semibold text-[#9CA3AF]">Most searched</span>
  <div className="flex items-center gap-2 flex-wrap">
    {searchPills.map((pill) => (
      <SearchPill
        key={pill.name}
        name={pill.name}
        website={pill.website}
        label={pill.label}
      />
    ))}
  </div>
</div>
        </div>

        {/* ── RIGHT: orbital diagram ────────────────────────────────── */}
        <div className="relative hidden lg:flex items-center justify-center w-full">
          <div className="relative flex-shrink-0" style={{ width: 360, height: 360 }}>

            {/* ── SVG ── */}
            <svg
              viewBox="0 0 360 360"
              width="360"
              height="360"
              className="absolute inset-0"
              aria-hidden="true"
            >
              <defs>
                {/* Soft outer wash */}
                <radialGradient id="bgWash" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                </radialGradient>
                {/* Multi-layer center glow matching reference */}
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#FF5A5F" stopOpacity="0.30" />
                  <stop offset="35%"  stopColor="#FF5A5F" stopOpacity="0.14" />
                  <stop offset="70%"  stopColor="#FF5A5F" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#FF5A5F" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background wash */}
              <circle cx={CX} cy={CY} r="230" fill="url(#bgWash)" />

              {/* Layered glow — large then medium for depth */}
              <circle cx={CX} cy={CY} r="170" fill="url(#coreGlow)" />
              <circle cx={CX} cy={CY} r="90"  fill="url(#innerGlow)" />

              {/* ── 5 concentric dashed rings ── */}
              {rings.map((r) => (
                <circle
                  key={r}
                  cx={CX} cy={CY} r={r}
                  fill="none"
                  stroke="#FF5A5F"
                  strokeOpacity={r <= 95 ? 0.18 : 0.14}
                  strokeWidth="0.8"
                  strokeDasharray="5 7"
                />
              ))}

              {/* ── Spokes — thin, subtle ── */}
              {angles.map((a, i) => {
                const end = pt(a, 165);
                return (
                  <line
                    key={`spoke-${i}`}
                    x1={CX} y1={CY}
                    x2={end.x} y2={end.y}
                    stroke="#FF5A5F"
                    strokeOpacity="0.19"
                    strokeWidth="0.9"
                  />
                );
              })}

              {/* ── Spoke endpoint dots ── */}
              {angles.map((a, i) => {
                const end = pt(a, 165);
                return (
                  <circle
                    key={`endpoint-${i}`}
                    cx={end.x} cy={end.y}
                    r="4.5"
                    fill="#FF5A5F"
                    fillOpacity="0.75"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* ── Sparse ring dots (reference-style) ── */}
              {ringDots.map(({ r, angles: dotAngles, size, opacity }) =>
                dotAngles.map((a, i) => {
                  const p = pt(a, r);
                  return (
                    <circle
                    key={`dot-${r}-${i}`}
                    cx={parseFloat(p.x.toFixed(4))} cy={parseFloat(p.y.toFixed(4))}
                    r={size}
                      fill="#FF5A5F"
                      fillOpacity={opacity}
                    />
                  );
                })
              )}
            </svg>

            {/* ── Center: rounded hexagon stack (SVG-based for true rounded hex) ── */}
            <div
              className="absolute flex items-center justify-center"
              style={{ left: CX, top: CY, transform: "translate(-50%, -50%)", zIndex: 20, width: 160, height: 160 }}
            >
              <svg width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                <defs>
                  {/* Rounded hexagon paths at 3 sizes, all centered at 80,80 */}

                  {/* Outer hex: r=74, corner radius=14 */}
                  <clipPath id="hexOuter">
                    <path d="
                      M80,6
                      L137,39 L137,105
                      L80,138 L23,105
                      L23,39 Z
                    " />
                  </clipPath>
                </defs>

                {/* Outermost glow halo */}
                <path
                  d="M80 8 L140 43 L140 117 L80 152 L20 117 L20 43 Z"
                  fill="rgba(255,90,95,0.06)"
                  stroke="rgba(255,90,95,0.08)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />

                {/* Outer white hex — smooth rounded corners via strokeLinejoin + large rx trick */}
                <path
                  d="M80 14 L134 46 L134 110 L80 142 L26 110 L26 46 Z"
                  fill="white"
                  stroke="rgba(255,90,95,0.08)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  style={{ filter: "drop-shadow(0 4px 16px rgba(255,90,95,0.10))" }}
                />

                {/* Middle pink-tinted hex */}
                <path
                  d="M80 26 L122 50 L122 98 L80 122 L38 98 L38 50 Z"
                  fill="#FFF3F3"
                  strokeLinejoin="round"
                />

                {/* Inner coral hex */}
                <path
                  d="M80 40 L108 57 L108 91 L80 108 L52 91 L52 57 Z"
                  fill="#FF5A5F"
                  strokeLinejoin="round"
                  style={{ filter: "drop-shadow(0 4px 14px rgba(255,90,95,0.40))" }}
                />

                {/* Logo icon centered at 80,74 */}
                <g transform="translate(67, 62)">
                  <path d="M13 0L0 6.5l13 6.5 13-6.5L13 0z" fill="white" />
                  <path d="M0 19.5l13 6.5 13-6.5M0 13l13 6.5 13-6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </g>
              </svg>
            </div>

            {/* ── Orbital cards ── */}

{HERO_ORB_CARDS.map((card) => (
  <OrbCard
    key={card.slug}
    website={card.website}
    label={card.label}
    slug={card.slug}
    size={card.size ?? 82}
    delay={card.delay}
    style={card.style}
  />
))}
          </div>
        </div>
      </div>

      <style jsx global>{`
  @keyframes floatY {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-4px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; }
  }
`}</style>
    </section>
  );
}