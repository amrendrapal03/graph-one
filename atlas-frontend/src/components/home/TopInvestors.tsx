"use client";
import { useState } from "react";
import Link from "next/link";
import { INVESTOR_STATS, type Investor, type InvestorStat } from "@/data/homepage";

const DISPLAY_COUNT = 20;

const CARD_GRADIENTS = [
  "linear-gradient(145deg, #052E16 0%, #14532D 60%, #083B20 100%)",
  "linear-gradient(145deg, #050D1A 0%, #0F2444 60%, #071530 100%)",
  "linear-gradient(145deg, #7C2500 0%, #C43D00 50%, #E55A00 100%)",
  "linear-gradient(145deg, #040810 0%, #0D1E36 55%, #081526 100%)",
  "linear-gradient(145deg, #100D00 0%, #2A2000 55%, #1A1500 100%)",
  "linear-gradient(145deg, #0F0100 0%, #3D0800 55%, #1F0400 100%)",
  "linear-gradient(145deg, #000D2B 0%, #00246B 55%, #001845 100%)",
  "linear-gradient(145deg, #1A0030 0%, #3D1060 55%, #250845 100%)",
  "linear-gradient(145deg, #1A0000 0%, #4A0A0A 55%, #300505 100%)",
  "linear-gradient(145deg, #0A1500 0%, #1E3800 55%, #142500 100%)",
];

// ── Per-card visual overrides (gradients live in data; patterns + logos stay here) ──
const CARD_VISUALS: Record<string, {
  pattern: (id: string) => React.ReactNode;
  logo: React.ReactNode;
}> = {
  sequoia: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8"/>
            <circle cx="0" cy="0" r="1.5" fill="rgba(255,255,255,0.08)"/>
            <circle cx="28" cy="28" r="1.5" fill="rgba(255,255,255,0.08)"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <line x1="0" y1="152" x2="80" y2="0" stroke="rgba(255,255,255,0.04)" strokeWidth="12"/>
        <line x1="60" y1="152" x2="160" y2="0" stroke="rgba(255,255,255,0.03)" strokeWidth="10"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center gap-2">
        <span style={{ fontSize: 28, fontWeight: 900, color: "white", letterSpacing: "0.08em", lineHeight: 1 }}>SEQUOIA</span>
        <div className="flex items-end gap-[3px]">
          {[8,13,10,16,12].map((h, idx) => (
            <div key={idx} style={{ width: 3.5, height: h, background: "rgba(255,255,255,0.55)", borderRadius: 2 }}/>
          ))}
        </div>
      </div>
    ),
  },
  a16z: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="30" height="26" patternUnits="userSpaceOnUse">
            <path d="M15 2 L28 9.5 L28 16.5 L15 24 L2 16.5 L2 9.5 Z" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="190" cy="20" r="60" fill="rgba(255,255,255,0.025)"/>
        <circle cx="190" cy="20" r="38" fill="rgba(255,255,255,0.025)"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center" style={{ gap: 1 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "white", lineHeight: 1.2, textAlign: "center", letterSpacing: "-0.5px" }}>andreessen.</span>
        <span style={{ fontSize: 22, fontWeight: 700, color: "white", lineHeight: 1.2, textAlign: "center", letterSpacing: "-0.5px" }}>horowitz</span>
      </div>
    ),
  },
  yc: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="20" x2="20" y2="0" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="220" cy="-10" r="100" fill="rgba(255,200,100,0.07)"/>
        <circle cx="220" cy="-10" r="60" fill="rgba(255,200,100,0.06)"/>
        <circle cx="220" cy="-10" r="30" fill="rgba(255,200,100,0.05)"/>
      </svg>
    ),
    logo: (
      <div className="flex items-center gap-4 w-full px-3">
        <div style={{ width: 62, height: 62, borderRadius: 14, background: "rgba(255,255,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ fontSize: 40, fontWeight: 900, color: "white", lineHeight: 1 }}>Y</span>
        </div>
        <div className="flex flex-col">
          <span style={{ fontSize: 16, fontWeight: 800, color: "white", lineHeight: 1.25 }}>Y Combinator</span>
          <span style={{ fontSize: 10, fontWeight: 500, color: "rgba(255,255,255,0.75)" }}>Accelerator</span>
        </div>
      </div>
    ),
  },
  gv: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.07)"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <text x="105" y="130" fontSize="140" fontWeight="900" fill="rgba(255,255,255,0.03)"
          fontFamily="Inter,sans-serif" textAnchor="middle">G</text>
      </svg>
    ),
    logo: (
      <div className="flex items-center gap-3">
        <span style={{ fontSize: 50, fontWeight: 900, color: "white", lineHeight: 1, letterSpacing: "-2px" }}>G/</span>
        <div className="flex flex-col">
          <span style={{ fontSize: 16, fontWeight: 800, color: "white", lineHeight: 1.25 }}>Google</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: "white", lineHeight: 1.25 }}>Ventures</span>
        </div>
      </div>
    ),
  },
  tiger: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 10 Q10 0 20 10 Q30 20 40 10" fill="none" stroke="rgba(212,168,67,0.12)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="200" cy="10" r="70" fill="rgba(212,168,67,0.05)"/>
        <circle cx="200" cy="10" r="40" fill="rgba(212,168,67,0.05)"/>
      </svg>
    ),
    logo: (
      <div className="flex items-center justify-between w-full px-3">
        <div className="flex flex-col">
          <span style={{ fontSize: 30, fontWeight: 900, color: "#D4A843", lineHeight: 1.05, letterSpacing: "0.04em" }}>TIGER</span>
          <span style={{ fontSize: 30, fontWeight: 900, color: "#D4A843", lineHeight: 1.05, letterSpacing: "0.04em" }}>GLOBAL</span>
        </div>
        <div className="flex flex-col items-end gap-[4px]" style={{ opacity: 0.4 }}>
          {[38,26,46,32,42,24].map((w, idx) => (
            <div key={idx} style={{ width: w, height: 2, background: "#D4A843", borderRadius: 1 }}/>
          ))}
        </div>
      </div>
    ),
  },
  lightspeed: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M0 32 L32 0" fill="none" stroke="rgba(255,80,0,0.10)" strokeWidth="0.8"/>
            <path d="M-16 32 L16 0" fill="none" stroke="rgba(255,80,0,0.06)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <ellipse cx="-10" cy="76" rx="120" ry="40" fill="rgba(255,80,0,0.06)"/>
        <ellipse cx="-10" cy="76" rx="70" ry="22" fill="rgba(255,80,0,0.06)"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center gap-2">
        <div style={{ width: 52, height: 52, borderRadius: 12, background: "#FF4B00", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 24, fontWeight: 900, color: "white" }}>LS</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.85)" }}>Lightspeed</span>
      </div>
    ),
  },
  accel: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="8" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="190" cy="20" r="70" fill="rgba(0,82,204,0.12)"/>
        <circle cx="190" cy="20" r="40" fill="rgba(0,82,204,0.10)"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center gap-1">
        <span style={{ fontSize: 38, fontWeight: 900, color: "white", letterSpacing: "-1px", lineHeight: 1 }}>accel</span>
        <div style={{ width: 36, height: 3, background: "#4D8BFF", borderRadius: 2 }}/>
      </div>
    ),
  },
  gc: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M0 0 L30 30 M30 0 L0 30" fill="none" stroke="rgba(160,100,220,0.10)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="200" cy="0" r="90" fill="rgba(160,100,220,0.07)"/>
        <circle cx="200" cy="0" r="50" fill="rgba(160,100,220,0.06)"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center gap-1">
        <span style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: "0.18em", lineHeight: 1 }}>GENERAL</span>
        <span style={{ fontSize: 28, fontWeight: 900, color: "white", letterSpacing: "0.04em", lineHeight: 1 }}>CATALYST</span>
      </div>
    ),
  },
  khosla: {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="10" height="10" fill="rgba(255,255,255,0.025)"/>
            <rect x="10" y="10" width="10" height="10" fill="rgba(255,255,255,0.025)"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="0" cy="152" r="110" fill="rgba(231,76,60,0.08)"/>
        <circle cx="0" cy="152" r="65" fill="rgba(231,76,60,0.07)"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center gap-1">
        <span style={{ fontSize: 26, fontWeight: 900, color: "white", letterSpacing: "0.06em", lineHeight: 1 }}>KHOSLA</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.6)", letterSpacing: "0.12em" }}>VENTURES</span>
      </div>
    ),
  },
  "nvidia-nv": {
    pattern: (id) => (
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={id} x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M0 14 L14 0 L28 14 L14 28 Z" fill="none" stroke="rgba(118,185,0,0.12)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
        <circle cx="200" cy="10" r="80" fill="rgba(118,185,0,0.07)"/>
        <circle cx="200" cy="10" r="46" fill="rgba(118,185,0,0.06)"/>
      </svg>
    ),
    logo: (
      <div className="flex flex-col items-center gap-2">
        <span style={{ fontSize: 26, fontWeight: 900, color: "#76B900", letterSpacing: "0.08em", lineHeight: 1 }}>NVIDIA</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: "0.15em" }}>VENTURES</span>
      </div>
    ),
  },
};

const INVESTOR_TYPE_MAP: Record<string, string[]> = {
  "All Investors":   ["VC Firm", "Accelerator", "Angel", "Hedge Fund / VC", "Corporate VC"],
  "VC Firms":        ["VC Firm"],
  "Angel Investors": ["Angel"],
  "Corporate VCs":   ["Corporate VC"],
  "Accelerators":    ["Accelerator"],
  "Family Offices":  ["Family Office"],
};

const FILTERS = ["All Investors", "VC Firms", "Angel Investors", "Corporate VCs", "Accelerators", "Family Offices"];


function StatIcon({ type }: { type: InvestorStat["iconType"] }) {
  const props = { width: 18, height: 18, fill: "none" as const, stroke: "#FF5A5F", strokeWidth: 1.8, viewBox: "0 0 24 24" };
  if (type === "people")   return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
  if (type === "dollar")   return <svg {...props}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
  if (type === "trending") return <svg {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>;
  if (type === "globe")    return <svg {...props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
  return <svg {...props}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>;
}

export default function TopInvestors({ investors }: { investors: Investor[] }) {
    const [activeFilter, setActiveFilter] = useState("All Investors");
    const trendingInvestors = investors.slice(0, 15);

  const allowedTypes = INVESTOR_TYPE_MAP[activeFilter];
  const filteredBase = activeFilter === "All Investors"
  ? investors
  : investors.filter((c) => allowedTypes.includes(c.type));

  const filteredCards = filteredBase.slice(0, DISPLAY_COUNT);

  return (
    <section className="mb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold mb-2"
            style={{ background: "rgba(255,90,95,0.08)", color: "#FF5A5F" }}>
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/>
            </svg>
            INVESTOR INTELLIGENCE
          </div>
          <h2 className="text-[clamp(22px,3vw,36px)] font-black text-[#111] leading-tight">Top Investors in AI</h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1 max-w-[500px]">
            Discover and connect with the most active investors backing the future of artificial intelligence.
          </p>
        </div>
        <Link href="/investors"
          className="flex-shrink-0 text-[12px] font-bold px-5 py-2.5 rounded-xl border hover:shadow-sm transition-all self-start sm:mt-2"
          style={{ color: "#FF5A5F", borderColor: "#FF5A5F" }}>
          Explore all investors →
        </Link>
      </div>

      {/* Stats bar */}
      <div className="flex items-stretch bg-white border border-[#EBEBEB] rounded-2xl mb-5 overflow-x-auto no-scrollbar">
        {INVESTOR_STATS.map((stat, i) => (
          <div key={stat.label} className="flex items-center gap-3 flex-1 min-w-[140px]"
            style={{ padding: "16px 20px", borderLeft: i === 0 ? "none" : "1px solid #F0F0F0" }}>
            <div className="flex-shrink-0 rounded-xl flex items-center justify-center"
              style={{ width: 38, height: 38, background: "rgba(255,90,95,0.08)" }}>
              <StatIcon type={stat.iconType} />
            </div>
            <div className="flex flex-col">
              <p className="font-black text-[#111] leading-none" style={{ fontSize: 20 }}>{stat.value}</p>
              <p className="leading-tight mt-[3px]" style={{ fontSize: 10, color: "#9CA3AF" }}>{stat.label}</p>
              {stat.growth && <p className="font-semibold mt-[3px]" style={{ fontSize: 9.5, color: "#FF5A5F" }}>{stat.growth}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto no-scrollbar pb-1">
        {FILTERS.map((f) => (
          <button suppressHydrationWarning key={f} onClick={() => setActiveFilter(f)}
            className="flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold border transition-all"
            style={activeFilter === f
              ? { background: "#FF5A5F", color: "white", borderColor: "#FF5A5F" }
              : { background: "white", color: "#484848", borderColor: "#EBEBEB" }}>
            {f}
          </button>
        ))}
      </div>

      {/* Cards scroll */}
      <div className="relative group mb-5">
        <div id="investor-scroll" className="flex gap-[12px] overflow-x-auto no-scrollbar pb-2">
          {filteredCards.length === 0 ? (
            <div className="flex items-center justify-center w-full py-16">
              <p className="text-[13px]" style={{ color: "#9CA3AF" }}>No investors found for this category.</p>
            </div>
          ) : filteredCards.map((inv: Investor, idx) => {
            const visualKeys = Object.keys(CARD_VISUALS);
            const visual = CARD_VISUALS[visualKeys[idx % visualKeys.length]];
            const patternId = `pat-${visualKeys[idx % visualKeys.length]}-${idx}`;
            const gradient = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
            return (
              <Link key={`${inv.id}-${idx}`} href={`/investors/${inv.id}`}
  className="flex-shrink-0 flex flex-col overflow-hidden hover:scale-[1.015] hover:shadow-lg transition-all duration-200 cursor-pointer w-[210px] sm:w-[224px] lg:w-[clamp(200px,calc((100vw-250px-48px)/5),236px)]"
  style={{ borderRadius: 16, border: "1px solid #E2E2E2", background: "white", textDecoration: "none" }}>
                <div className="relative flex items-center justify-center overflow-hidden" style={{ background: gradient, height: 152 }}>
                  {visual?.pattern(patternId)}
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 35%, transparent 65%)" }}/>
                  <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: 60, background: "linear-gradient(to top, rgba(0,0,0,0.22) 0%, transparent 100%)" }}/>
                  <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.20) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.20) 60%, transparent)" }}/>
                  <div className="relative z-10 flex flex-col items-center justify-center gap-3 w-full px-5">
  {(inv as any).logoUrl ? (
    <img
      src={(inv as any).logoUrl}
      alt={inv.name}
      width={56}
      height={56}
      style={{ objectFit: "contain", borderRadius: 12, background: "rgba(255,255,255,0.15)", padding: 4 }}
    />
  ) : null}
  <div style={{ textAlign: "center" }}>
    {inv.name.split(" ").length === 1 ? (
      <span style={{ fontSize: 32, fontWeight: 900, color: "white", letterSpacing: "0.06em", lineHeight: 1 }}>
        {inv.name.toUpperCase()}
      </span>
    ) : inv.name.length > 16 ? (
      <div className="flex flex-col items-center">
        {inv.name.split(" ").map((word, wi) => (
          <span key={wi} style={{ fontSize: wi === 0 && inv.name.split(" ").length > 2 ? 11 : 18, fontWeight: wi === 0 && inv.name.split(" ").length > 2 ? 600 : 900, color: wi === 0 && inv.name.split(" ").length > 2 ? "rgba(255,255,255,0.7)" : "white", letterSpacing: "0.04em", lineHeight: 1.15 }}>
            {word.toUpperCase()}
          </span>
        ))}
      </div>
    ) : (
      <span style={{ fontSize: 22, fontWeight: 900, color: "white", letterSpacing: "0.04em", lineHeight: 1.2 }}>
        {inv.name}
      </span>
    )}
  </div>
</div>
                  <div className="absolute bottom-3 left-3 z-10">
                    <span className="text-[10px] font-bold px-3 py-[3px] rounded-full"
                      style={{ background: "rgba(255,255,255,0.92)", color: "#FF5A5F", border: "1px solid rgba(255,255,255,0.6)", letterSpacing: "0.02em" }}>
                      {inv.type}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col bg-white">
                  <div className="grid grid-cols-2 divide-x divide-[#F0F0F0]" style={{ borderBottom: "1px solid #F0F0F0" }}>
                    <div style={{ padding: "10px 14px" }}>
                      <p className="font-black text-[#111] leading-none" style={{ fontSize: 20 }}>{(inv.aiInvestments ?? 0).toLocaleString()}</p>
                      <p className="text-[#9CA3AF] mt-0.5" style={{ fontSize: 9 }}>Investments</p>
                    </div>
                    <div style={{ padding: "10px 14px" }}>
                      <p className="font-black text-[#111] leading-none" style={{ fontSize: 20 }}>{inv.totalRaised}</p>
                      <p className="text-[#9CA3AF] mt-0.5" style={{ fontSize: 9 }}>Deployed</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2">
                    {(inv.portfolio ?? []).map((co, pi) => (
                      <div key={co.name} className="flex items-center gap-2"
                        style={{ padding: "8px 14px", borderBottom: pi < 2 ? "1px solid #F5F5F5" : "none", borderRight: pi % 2 === 0 ? "1px solid #F5F5F5" : "none" }}>
                        <div className="flex-shrink-0" style={{ width: 18, height: 18, background: "#F3F4F6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img src={`https://www.google.com/s2/favicons?sz=32&domain=${co.domain}`} alt={co.name} width={16} height={16} style={{ objectFit: "contain" }}/>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "#222" }} className="truncate">{co.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Scroll arrows — now target by id */}
        <button suppressHydrationWarning
          className="absolute left-[-14px] top-[76px] w-8 h-8 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 hidden md:flex"
          onClick={() => { document.getElementById("investor-scroll")?.scrollBy({ left: -250, behavior: "smooth" }); }}>
          <svg width="13" height="13" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button suppressHydrationWarning
          className="absolute right-[-14px] top-[76px] w-8 h-8 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 hidden md:flex"
          onClick={() => { document.getElementById("investor-scroll")?.scrollBy({ left: 250, behavior: "smooth" }); }}>
          <svg width="13" height="13" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>

      {/* Bottom two panels — unchanged */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* LEFT — Unlock deeper */}
        <div className="rounded-2xl border border-[#F5DCDC] overflow-hidden"
          style={{ background: "linear-gradient(145deg, #FFF5F5 0%, #FEF0F0 50%, #FFF8F3 100%)", position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: "inherit" }}>
            <div style={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,90,95,0.13) 0%, rgba(255,90,95,0) 70%)", top: -80, right: -60 }}/>
            <div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,140,100,0.10) 0%, rgba(255,140,100,0) 70%)", bottom: -50, left: 20 }}/>
          </div>
          <div className="relative flex flex-col md:flex-row md:h-full" style={{ padding: "22px 16px 22px 22px", gap: 14 }}>
            <div className="flex flex-col items-start justify-between flex-shrink-0 w-full md:w-[192px] md:h-full">
              <h3 className="text-[15px] font-bold text-[#111] mb-2 leading-snug">Unlock deeper investor intelligence</h3>
              <p className="text-[11.5px] leading-relaxed" style={{ color: "#9CA3AF" }}>Explore investment theses, portfolio companies, and funding patterns.</p>
              <div className="flex flex-col items-start gap-3 mt-5 w-full">
                <Link href="/investors"
                  className="inline-flex items-center gap-2 text-[12.5px] font-bold text-white hover:opacity-90 transition-opacity w-fit"
                  style={{ background: "#FF5A5F", padding: "9px 20px", borderRadius: 10 }}>
                  Go deeper →
                </Link>
                <div className="flex items-center justify-start w-full">
                  {[{ img: "1" }, { img: "2" }, { img: "3" }].map((a, j) => (
                    <div key={a.img} className="rounded-full border-[2.5px] border-white overflow-hidden flex-shrink-0"
                      style={{ width: 26, height: 26, marginLeft: j === 0 ? 0 : -8, zIndex: 3 - j }}>
                      <img src={`https://i.pravatar.cc/40?img=${a.img}`} alt="" className="w-full h-full object-cover"/>
                    </div>
                  ))}
                  <div className="rounded-full border-[2.5px] border-white flex items-center justify-center font-black text-white flex-shrink-0"
                    style={{ width: 26, height: 26, marginLeft: -8, background: "#FF5A5F", fontSize: 12 }}>+</div>
                  <span className="text-[10px] ml-2" style={{ color: "#9CA3AF" }}>{INVESTOR_STATS[0].value} investors</span>
                </div>
              </div>
            </div>
            <div className="hidden md:flex md:flex-row items-stretch ml-auto rounded-2xl"
              style={{ background: "rgba(255,255,255,0.85)", border: "1px solid #F0E8E8", padding: "14px 12px", gap: 0, width: "min(100%, 300px)" }}>
              <div className="flex flex-col items-center justify-center flex-shrink-0" style={{ width: 128, paddingRight: 8 }}>
                <div className="relative" style={{ width: 106, height: 106 }}>
                  <svg width="106" height="106" viewBox="0 0 90 90">
                    <circle cx="45" cy="45" r="34" fill="none" stroke="#F5E5E5" strokeWidth="9"/>
                    <circle cx="45" cy="45" r="34" fill="none" stroke="#FF5A5F" strokeWidth="9"
                      strokeDasharray="174 40" strokeDashoffset="43" strokeLinecap="round" transform="rotate(-90 45 45)"/>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p style={{ fontSize: 11, fontWeight: 900, color: "#111", lineHeight: 1 }}>{INVESTOR_STATS[1].value}</p>
                    <p style={{ fontSize: 6.5, color: "#9CA3AF", textAlign: "center", lineHeight: 1.3, marginTop: 2 }}>Capital<br/>Deployed</p>
                  </div>
                </div>
              </div>
              <div style={{ width: 1, background: "#F0EDED", alignSelf: "stretch", flexShrink: 0 }}/>
              <div className="flex flex-col flex-1" style={{ paddingLeft: 12 }}>
                <div className="flex flex-col justify-center" style={{ paddingBottom: 10 }}>
                  <p style={{ fontSize: 8.5, color: "#9CA3AF", lineHeight: 1.3, marginBottom: 3 }}>AI Companies Backed</p>
                  <div className="flex items-baseline gap-1">
                    <p style={{ fontSize: 22, fontWeight: 900, color: "#111", lineHeight: 1 }}>{INVESTOR_STATS[2].value}</p>
                    <span style={{ fontSize: 9, fontWeight: 700, color: "#FF5A5F" }}>{INVESTOR_STATS[2].growth.split(" ")[0]}</span>
                  </div>
                  <p style={{ fontSize: 8, color: "#9CA3AF", marginTop: 2 }}>vs last 30 days</p>
                </div>
                <div style={{ height: 1, background: "#F0EDED", flexShrink: 0 }}/>
                <div className="flex flex-col flex-1" style={{ paddingTop: 8 }}>
                  <p style={{ fontSize: 8.5, color: "#9CA3AF", marginBottom: 4 }}>Investments Over Time</p>
                  <div style={{ flex: 1, minHeight: 52 }}>
                    <svg width="100%" height="100%" viewBox="0 0 150 52" preserveAspectRatio="none" fill="none">
                      <defs>
                        <linearGradient id="sp-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.18"/>
                          <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0"/>
                        </linearGradient>
                      </defs>
                      <path d="M0 46 L10 40 L18 44 L28 32 L36 38 L46 26 L54 30 L64 18 L72 24 L84 12 L94 20 L104 8 L114 16 L124 4 L134 10 L144 2 L150 4 L150 52 L0 52 Z" fill="url(#sp-grad)"/>
                      <polyline points="0,46 10,40 18,44 28,32 36,38 46,26 54,30 64,18 72,24 84,12 94,20 104,8 114,16 124,4 134,10 144,2 150,4"
                        fill="none" stroke="#FF5A5F" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
                      <circle cx="150" cy="4" r="2.5" fill="#FF5A5F"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Trending investors */}
        <div className="rounded-2xl border border-[#EBEBEB] bg-white" style={{ padding: "20px 24px" }}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 17 }}>🔥</span>
              <h3 className="text-[15px] font-bold text-[#111]">Trending Investors</h3>
            </div>
            <Link href="/investors" className="text-[11px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>View all →</Link>
          </div>
          <div className="relative group/trending">
            <div id="trending-inv-scroll" className="flex items-start overflow-x-auto no-scrollbar" style={{ paddingTop: 12, gap: 0 }}>
              {trendingInvestors.map((inv, idx) => (
                <div key={inv.id} className="flex-shrink-0"
                  style={{ borderLeft: idx === 0 ? "none" : "1px solid #ECECEC", width: 100, minWidth: 100, maxWidth: 100 }}>
                  <Link href={`/investors/${inv.id}`}
                    className="flex flex-col items-center gap-2 group/inv"
                    style={{ textDecoration: "none", padding: "0 16px" }}>
                    <div className="flex flex-col items-center gap-2 w-full px-1 py-2 rounded-xl transition-all duration-200 group-hover/inv:bg-[#F7F7F7]">
                      <div className="rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover/inv:scale-105"
                        style={{ width: 58, height: 58, background: "white", border: "1.5px solid #E0E0E0", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                        <img src={`https://www.google.com/s2/favicons?sz=64&domain=${(inv as any).websiteUrl ?? inv.website}`} alt={inv.name}
                          width={58} height={58} style={{ objectFit: "contain", width: "100%", height: "100%" }}
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                            const par = (e.target as HTMLImageElement).parentElement;
                            if (par) { par.textContent = inv.logoInitial; Object.assign(par.style, { color: "#111", fontWeight: "900", fontSize: "16px" }); }
                          }}/>
                      </div>
                      <p className="text-[11px] font-semibold text-[#111] text-center leading-tight truncate" style={{ maxWidth: 80 }}>{inv.name}</p>
                      <div className="flex items-center gap-0.5">
                        <span style={{ fontSize: 11, color: "#FF5A5F" }}>↑</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#FF5A5F" }}>
  {(inv as any).growth ?? `${inv.aiInvestments} deals`}
</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
            {/* Scroll arrows */}
            <button
              className="absolute left-[-12px] top-[40px] w-7 h-7 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover/trending:opacity-100 transition-all z-10 hidden md:flex"
              onClick={() => document.getElementById("trending-inv-scroll")?.scrollBy({ left: -200, behavior: "smooth" })}>
              <svg width="11" height="11" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button
              className="absolute right-[-12px] top-[40px] w-7 h-7 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover/trending:opacity-100 transition-all z-10 hidden md:flex"
              onClick={() => document.getElementById("trending-inv-scroll")?.scrollBy({ left: 200, behavior: "smooth" })}>
              <svg width="11" height="11" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}