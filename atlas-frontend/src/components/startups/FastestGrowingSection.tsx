"use client";

import Link from "next/link";
import Image from "next/image";
import { FAST_GROWING } from "@/data/startups";

const DOMAINS: Record<string, string> = {
  perplexity: "perplexity.ai",
  cursor:     "cursor.com",
  synthesia:  "synthesia.io",
  windsurf:   "windsurf.com",
  pika:       "pika.art",
  lovable:    "lovable.dev",
  cohere:     "cohere.com",
  elevenlabs: "elevenlabs.io",
  mistral:    "mistral.ai",
  heygen:     "heygen.com",
  decagon:    "decagon.ai",
  runway:     "runwayml.com",
};
const pid = (id: string) => id.replace(/-g\d*$/, "");
const favicon = (id: string) =>
  `https://www.google.com/s2/favicons?domain=${DOMAINS[pid(id)] ?? pid(id) + ".com"}&sz=64`;

const CATS: Record<string, string> = {
  perplexity: "AI Search",      cursor:     "AI Coding",
  synthesia:  "AI Video",       windsurf:   "AI Coding",
  pika:       "AI Video",       lovable:    "AI App Builder",
  cohere:     "AI Infrastructure", elevenlabs: "AI Voice",
  mistral:    "AI Models",      heygen:     "AI Video",
  decagon:    "AI Support",     runway:     "AI Video",
};
const cat = (id: string) => CATS[pid(id)] ?? "AI";

interface WaveProps {
  id: string;
  colors: {
    baseLeft:  string; baseRight: string;
    w1Left:    string; w1Right:   string;
    w2Left:    string; w2Right:   string;
    w3Left:    string; w3Right:   string;
  };
}

function WaveSVG({ id, colors: c }: WaveProps) {
  const b  = `wbase-${id}`;
  const w1 = `ww1-${id}`;
  const w2 = `ww2-${id}`;
  const w3 = `ww3-${id}`;
  const fm = `wfm-${id}`;

  return (
    <svg
      viewBox="0 0 300 130"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id={b} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={c.baseLeft}  stopOpacity="0.55" />
          <stop offset="100%" stopColor={c.baseRight} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={w1} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={c.w1Left} />
          <stop offset="100%" stopColor={c.w1Right} />
        </linearGradient>
        <linearGradient id={w2} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={c.w2Left} />
          <stop offset="100%" stopColor={c.w2Right} />
        </linearGradient>
        <linearGradient id={w3} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={c.w3Left} />
          <stop offset="100%" stopColor={c.w3Right} />
        </linearGradient>
        <linearGradient id={fm} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="white" stopOpacity="0"   />
          <stop offset="100%" stopColor="white" stopOpacity="0.0" />
        </linearGradient>
        <linearGradient id={`wup-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="white" stopOpacity="1"   />
          <stop offset="55%"  stopColor="white" stopOpacity="0"   />
          <stop offset="100%" stopColor="white" stopOpacity="0"   />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="300" height="130" fill={`url(#${b})`} />

      <path
        d="M0 124 C30 124 55 123 80 121 C110 118 135 114 160 107 C185 100 205 90 225 78 C245 65 265 48 285 32 C292 26 296 22 300 18 L300 130 L0 130 Z"
        fill={`url(#${w3})`}
        opacity="0.92"
      />

      <path
        d="M0 126 C35 125 70 124 105 121 C140 117 170 112 195 102 C220 92 245 78 265 58 C282 44 292 35 300 28 L300 130 L0 130 Z"
        fill={`url(#${w2})`}
        opacity="0.72"
      />

      <path
        d="M0 128 C40 127 85 126 130 122 C180 117 220 110 255 92 C275 82 290 68 300 55 L300 130 L0 130 Z"
        fill={`url(#${w1})`}
        opacity="0.55"
      />

      <rect x="0" y="0" width="300" height="130" fill={`url(#wup-${id})`} />
    </svg>
  );
}

interface CompanyColors {
  base: [string, string];
  w1:   [string, string];
  w2:   [string, string];
  w3:   [string, string];
}

const COLORS: Record<string, CompanyColors> = {
  lovable: {
    base: ["#F9A8D4", "#C4B5FD"],
    w1:   ["#FBCFE8", "#DDD6FE"],
    w2:   ["#F472B6", "#A78BFA"],
    w3:   ["#EC4899", "#8B5CF6"],
  },
  cohere: {
    base: ["#FED7AA", "#FBCFE8"],
    w1:   ["#FDBA74", "#F9A8D4"],
    w2:   ["#FB923C", "#F472B6"],
    w3:   ["#EA580C", "#E879A1"],
  },
  elevenlabs: {
    base: ["#99F6E4", "#67E8F9"],
    w1:   ["#6EE7B7", "#A5F3FC"],
    w2:   ["#34D399", "#22D3EE"],
    w3:   ["#10B981", "#06B6D4"],
  },
  pika: {
    base: ["#FED7AA", "#FECACA"],
    w1:   ["#FDBA74", "#FCA5A5"],
    w2:   ["#FB923C", "#F87171"],
    w3:   ["#EA580C", "#EF4444"],
  },
  mistral: {
    base: ["#C7D2FE", "#DDD6FE"],
    w1:   ["#A5B4FC", "#C4B5FD"],
    w2:   ["#818CF8", "#A78BFA"],
    w3:   ["#6366F1", "#8B5CF6"],
  },
  perplexity: {
    base: ["#99F6E4", "#6EE7B7"],
    w1:   ["#5EEAD4", "#86EFAC"],
    w2:   ["#2DD4BF", "#4ADE80"],
    w3:   ["#14B8A6", "#22C55E"],
  },
  cursor: {
    base: ["#E5E7EB", "#D1D5DB"],
    w1:   ["#D1D5DB", "#9CA3AF"],
    w2:   ["#9CA3AF", "#6B7280"],
    w3:   ["#6B7280", "#4B5563"],
  },
  synthesia: {
    base: ["#DDD6FE", "#C4B5FD"],
    w1:   ["#C4B5FD", "#A78BFA"],
    w2:   ["#A78BFA", "#8B5CF6"],
    w3:   ["#8B5CF6", "#7C3AED"],
  },
  windsurf: {
    base: ["#BAE6FD", "#93C5FD"],
    w1:   ["#7DD3FC", "#93C5FD"],
    w2:   ["#38BDF8", "#60A5FA"],
    w3:   ["#0EA5E9", "#3B82F6"],
  },
  heygen: {
    base: ["#FBCFE8", "#FCA5A5"],
    w1:   ["#F9A8D4", "#FCA5A5"],
    w2:   ["#F472B6", "#F87171"],
    w3:   ["#EC4899", "#EF4444"],
  },
};

function getColors(id: string): CompanyColors {
  return COLORS[pid(id)] ?? {
    base: ["#E5E7EB", "#D1D5DB"],
    w1:   ["#D1D5DB", "#9CA3AF"],
    w2:   ["#9CA3AF", "#6B7280"],
    w3:   ["#6B7280", "#4B5563"],
  };
}

// ── Card is a Link → redirects to /startups/[slug] ─────────
// Mobile/tablet: fixed-width snap-scroll item. Desktop (lg+): equal-width flex item.
function GrowthCard({ company, index }: { company: (typeof FAST_GROWING)[number]; index: number }) {
  const colors = getColors(company.id);
  const waveId = `card-${index}`;
  const slug = pid(company.id);

  return (
    <Link
      href={`/startups/${slug}`}
      className="snap-start shrink-0 w-[132px] sm:w-[150px] lg:w-auto lg:shrink lg:flex-1 lg:min-w-0
                 flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white
                 cursor-pointer no-underline text-inherit
                 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.09)]"
    >
      {/* Top: logo + name + category */}
      <div className="flex-none px-3 pt-3 pb-1">
        <div
          style={{
            width: 40, height: 40,
            borderRadius: 8, overflow: "hidden",
            marginBottom: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "#F9FAFB",
            border: "1px solid #F0F0F0",
          }}
        >
          <Image
            src={favicon(company.id)}
            alt={company.name}
            width={40} height={40}
            style={{ width: 40, height: 40, objectFit: "contain" }}
            unoptimized
          />
        </div>
        <div className="mb-[2px] truncate text-[14px] sm:text-[15px] font-bold leading-[1.8] text-[#111827]">
          {company.name}
        </div>
        <div className="truncate text-[10.5px] font-medium text-[#9CA3AF]">
          {cat(company.id)}
        </div>
      </div>

      {/* Wave — color rises up from bottom and disperses into card bg */}
      <div style={{ height: 90, overflow: "hidden", flex: "0 0 60px", marginTop: 0 }}>
        <WaveSVG id={waveId} colors={{
          baseLeft:  colors.base[0], baseRight: colors.base[1],
          w1Left:    colors.w1[0],   w1Right:   colors.w1[1],
          w2Left:    colors.w2[0],   w2Right:   colors.w2[1],
          w3Left:    colors.w3[0],   w3Right:   colors.w3[1],
        }} />
      </div>
    </Link>
  );
}

// ── Improved sparkline ────────────────────────────────────────
function CtaSparkline() {
  const pts: [number, number][] = [
    [0,   82],
    [32,  80],
    [68,  76],
    [104, 70],
    [138, 62],
    [170, 51],
    [200, 38],
    [228, 25],
    [256, 13],
    [284, 4],
  ];

  const smoothPath = (() => {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const cpx = (x0 + x1) / 2;
      d += ` C ${cpx} ${y0}, ${cpx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  })();

const areaPath = smoothPath + ` L 284 90 L 0 90 Z`;

  return (
    <svg viewBox="0 0 284 90" width="100%" height="56" fill="none" style={{ display: "block" }}>
      <defs>
        <linearGradient id="cta-area-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#A78BFA" stopOpacity="0.28" />
          <stop offset="70%"  stopColor="#F472B6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F472B6" stopOpacity="0"    />
        </linearGradient>
        <linearGradient id="cta-line-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#8B5CF6" />
          <stop offset="55%"  stopColor="#C084FC" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
        <linearGradient id="cta-glow-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#7C3AED" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <path d={areaPath} fill="url(#cta-area-v)" />

      <path d={smoothPath} stroke="url(#cta-glow-h)" strokeWidth="10"
        strokeLinecap="round" fill="none" />

      <path d={smoothPath} stroke="url(#cta-line-h)" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {pts.filter((_, i) => i % 2 === 0 && i < pts.length - 1).map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="3.5" fill="#A78BFA" fillOpacity="0.12" />
          <circle cx={x} cy={y} r="2"   fill="#A78BFA" fillOpacity="0.55" />
        </g>
      ))}

      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]}
        r="10" fill="#7C3AED" fillOpacity="0.10" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]}
        r="6"  fill="#7C3AED" fillOpacity="0.20" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]}
        r="3.5" fill="#7C3AED" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]}
        r="1.5" fill="white" />
    </svg>
  );
}

// Full width on mobile/tablet (stacked under the cards), fixed 320px on lg+ (sits beside cards)
function ExplorePanel() {
  return (
    <div
      className="w-full lg:w-[320px] lg:flex-shrink-0 self-center"
      style={{
        borderRadius: 14,
        border: "1px solid #DDD6FE",
        background: `
          radial-gradient(circle at top right, rgba(255,255,255,.85), rgba(255,255,255,0) 35%),
          radial-gradient(circle at bottom left, rgba(236,72,153,.18), rgba(236,72,153,0) 45%),
          linear-gradient(135deg, rgba(255,255,255,.95) 0%, rgba(248,245,255,.92) 40%, rgba(240,233,255,.95) 100%)
        `,
        backdropFilter: "blur(24px)",
        boxShadow: "0 8px 40px rgba(139,92,246,.12), inset 0 1px 0 rgba(255,255,255,.8)",
        padding: "16px 18px 14px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 10,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Decorative orb */}
      <div style={{
        position: "absolute", top: -80, right: -80,
        width: 220, height: 220, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(244,114,182,.18), transparent 70%)",
        pointerEvents: "none",
      }} />

      <div>
        <div style={{
          fontSize: 19, fontWeight: 800, color: "#312E81",
          lineHeight: 1.25, letterSpacing: -0.5, marginBottom: 10,
        }}>
          Explore tomorrow&apos;s market leaders today.
        </div>
        <div style={{ fontSize: 11.5, color: "#4B5563", fontWeight: 500, lineHeight: 1.65 }}>
          Discover companies with the highest growth potential across the AI landscape.
        </div>
      </div>


      <div style={{ margin: "8px -18px 4px" }}>
        <CtaSparkline />
      </div>

      {/* Button — full width, matching the card */}
      <button
      suppressHydrationWarning
        style={{
          width: "100%",
          background: "#1E1B4B",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "10px 16px",
          fontSize: 12.5,
          fontWeight: 700,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          letterSpacing: 0.1,
        }}
      >
        <span>Explore Growth Leaders</span>
        <span style={{ fontSize: 16 }}>→</span>
      </button>
    </div>
  );
}

export default function FastestGrowingSection() {
  const companies = FAST_GROWING.slice(0, 5);

  return (
    <section className="px-4 py-4 sm:px-6 sm:py-[18px]">
      <div className="flex flex-col lg:flex-row gap-3 lg:items-stretch">

        {/* LEFT: container */}
        <div
          className="flex-1 min-w-0 flex flex-col gap-1.5 rounded-2xl p-3.5"
          style={{ background: "#FAFAFA", border: "1px solid #EBEBEB" }}
        >
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 5, letterSpacing: -0.2 }}>
                  Fastest Growing AI Companies
                </div>
                <div style={{ fontSize: 12, color: "#9CA3AF" }}>
                  Companies showing strong momentum across key growth signals.
                </div>
              </div>
            </div>
            <Link
              href="/startups?filter=fastest-growing"
              className="whitespace-nowrap pt-[2px] text-[11px] text-[#9CA3AF] no-underline"
            >
              View all
            </Link>
          </div>

          {/* Cards — snap-scroll on mobile/tablet, equal-width row on desktop */}
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 snap-x snap-mandatory scrollbar-hide lg:mx-0 lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0 lg:snap-none">
            {companies.map((company, i) => (
              <GrowthCard key={company.id} company={company} index={i} />
            ))}
          </div>
        </div>

        {/* RIGHT: CTA panel */}
        <ExplorePanel />
      </div>
    </section>
  );
}