"use client";
import React from "react";
import Link from "next/link";
import { TRENDING } from "@/data/startups";

const TOP3 = TRENDING.slice(0, 3).map((s, i) => ({
  rank: `0${i + 1}`,
  id: s.id,
  name: s.name,
  category: s.category,
  shortDesc: s.shortDesc,
  trendingNum: s.trendingRank ?? i + 1,
  views: s.trendingViews ?? "",
}));

const RIGHT2 = TRENDING.slice(3, 5).map((s, i) => ({
  rank: `0${i + 4}`,
  id: s.id,
  name: s.name,
  category: s.category,
  views: s.trendingViews ?? "",
}));

// category badge colors — translucent tint matched to each card's palette
const CATEGORY_BADGE_STYLES: React.CSSProperties[] = [
  // slot 1 — violet tint
  { background: "rgba(167,139,250,0.18)", border: "1px solid rgba(167,139,250,0.22)", color: "rgba(196,181,253,0.95)" },
  // slot 2 — teal tint
  { background: "rgba(34,211,238,0.15)",  border: "1px solid rgba(34,211,238,0.20)",  color: "rgba(103,232,249,0.95)" },
  // slot 3 — rose tint
  { background: "rgba(232,121,249,0.15)", border: "1px solid rgba(232,121,249,0.20)", color: "rgba(240,171,252,0.95)" },
];

function CursorArt() {
  return (
    <svg
      viewBox="0 0 420 260"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="cu-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#06030F" />
          <stop offset="60%"  stopColor="#0D0722" />
          <stop offset="100%" stopColor="#130830" />
        </linearGradient>
        <radialGradient id="cu-bloom" cx="78%" cy="44%" r="52%">
          <stop offset="0%"   stopColor="#7C3AED" stopOpacity="0.28" />
          <stop offset="55%"  stopColor="#4C1D95" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#06030F" stopOpacity="0"    />
        </radialGradient>
        <radialGradient id="cu-bloom2" cx="18%" cy="82%" r="40%">
          <stop offset="0%"   stopColor="#3730A3" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#06030F" stopOpacity="0"    />
        </radialGradient>
        <linearGradient id="cu-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="cu-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.00" />
          <stop offset="40%"  stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.00" />
        </linearGradient>
      </defs>
      <rect width="420" height="260" fill="url(#cu-bg)" />
      <rect width="420" height="260" fill="url(#cu-bloom)" />
      <rect width="420" height="260" fill="url(#cu-bloom2)" />
      {[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i => (
        <line key={`v${i}`} x1={30*i} y1="0" x2={30*i} y2="260" stroke="#A78BFA" strokeWidth="0.4" opacity="0.08" />
      ))}
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <line key={`h${i}`} x1="0" y1={30*i} x2="420" y2={30*i} stroke="#A78BFA" strokeWidth="0.4" opacity="0.08" />
      ))}
      {[0,1,2,3,4,5].map(i => (
        <line key={`d${i}`} x1={200+i*38} y1="0" x2={420} y2={220-i*38} stroke="#C4B5FD" strokeWidth="0.5" opacity="0.07" />
      ))}
      {[1,2,3,4,5,6].map(col =>
        [1,2,3,4,5,6,7].map(row => {
          const x = 210 + col * 30;
          const y = row * 30;
          if (x > 420 || y > 260) return null;
          return <circle key={`dot-${col}-${row}`} cx={x} cy={y} r="1.2" fill="#C4B5FD" opacity="0.14" />;
        })
      )}
      <rect x="282" y="60" width="90" height="90" rx="6" fill="url(#cu-card)" stroke="#A78BFA" strokeWidth="0.6" strokeOpacity="0.18" />
      <rect x="282" y="60" width="90" height="1.5" rx="0.75" fill="url(#cu-shine)" />
      <rect x="298" y="76" width="58" height="58" rx="4" fill="none" stroke="#C4B5FD" strokeWidth="0.5" strokeOpacity="0.12" />
      <circle cx="282" cy="60"  r="2" fill="#A78BFA" opacity="0.30" />
      <circle cx="372" cy="60"  r="2" fill="#A78BFA" opacity="0.22" />
      <circle cx="282" cy="150" r="2" fill="#A78BFA" opacity="0.22" />
      <circle cx="372" cy="150" r="2" fill="#A78BFA" opacity="0.30" />
      {[[60,40],[90,190],[150,70],[180,220],[240,30],[240,170],[380,30],[400,180],[410,110],[50,130]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="0.9" fill="white" opacity="0.10" />
      ))}
    </svg>
  );
}

function PerplexityArt() {
  return (
    <svg
      viewBox="0 0 420 260"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="pe-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#020810" />
          <stop offset="55%"  stopColor="#041525" />
          <stop offset="100%" stopColor="#051E35" />
        </linearGradient>
        <radialGradient id="pe-bloom1" cx="72%" cy="46%" r="56%">
          <stop offset="0%"   stopColor="#22D3EE" stopOpacity="0.22" />
          <stop offset="45%"  stopColor="#0891B2" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#020810" stopOpacity="0"    />
        </radialGradient>
        <radialGradient id="pe-bloom2" cx="22%" cy="20%" r="38%">
          <stop offset="0%"   stopColor="#38BDF8" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#020810" stopOpacity="0"    />
        </radialGradient>
      </defs>
      <rect width="420" height="260" fill="url(#pe-bg)" />
      <rect width="420" height="260" fill="url(#pe-bloom1)" />
      <rect width="420" height="260" fill="url(#pe-bloom2)" />
      {[28,50,74,100,128,158,190,224].map((r,i) => (
        <circle key={i} cx="302" cy="120" r={r} fill="none" stroke="#22D3EE" strokeWidth="0.6" opacity={0.13-i*0.012} />
      ))}
      <line x1="302" y1="0"   x2="302" y2="260" stroke="#22D3EE" strokeWidth="0.4" opacity="0.06" />
      <line x1="0"   y1="120" x2="420" y2="120" stroke="#22D3EE" strokeWidth="0.4" opacity="0.06" />
      <line x1="302" y1="120" x2="420" y2="2"   stroke="#67E8F9" strokeWidth="0.4" opacity="0.07" />
      <line x1="302" y1="120" x2="184" y2="2"   stroke="#67E8F9" strokeWidth="0.4" opacity="0.07" />
      <line x1="302" y1="120" x2="420" y2="238" stroke="#67E8F9" strokeWidth="0.4" opacity="0.07" />
      <line x1="302" y1="120" x2="184" y2="238" stroke="#67E8F9" strokeWidth="0.4" opacity="0.07" />
      <circle cx="302" cy="46"  r="2.2" fill="#67E8F9" opacity="0.40" />
      <circle cx="376" cy="120" r="2.2" fill="#22D3EE" opacity="0.35" />
      <circle cx="302" cy="194" r="2.2" fill="#67E8F9" opacity="0.30" />
      <circle cx="228" cy="120" r="2.2" fill="#38BDF8" opacity="0.30" />
      <circle cx="354" cy="68"  r="1.6" fill="#A5F3FC" opacity="0.25" />
      <circle cx="354" cy="172" r="1.6" fill="#A5F3FC" opacity="0.20" />
      <circle cx="250" cy="68"  r="1.6" fill="#A5F3FC" opacity="0.20" />
      <circle cx="250" cy="172" r="1.6" fill="#A5F3FC" opacity="0.18" />
      <circle cx="302" cy="120" r="3.5" fill="#67E8F9" opacity="0.18" />
      <circle cx="302" cy="120" r="1.5" fill="#A5F3FC" opacity="0.45" />
      {[[30,50],[48,130],[60,210],[110,30],[140,240],[180,80],[180,195]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="0.9" fill="white" opacity="0.09" />
      ))}
    </svg>
  );
}

function MidjourneyArt() {
  return (
    <svg
      viewBox="0 0 420 260"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="mj-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#080208" />
          <stop offset="55%"  stopColor="#140610" />
          <stop offset="100%" stopColor="#220A1A" />
        </linearGradient>
        <radialGradient id="mj-bloom1" cx="80%" cy="28%" r="50%">
          <stop offset="0%"   stopColor="#E879F9" stopOpacity="0.22" />
          <stop offset="50%"  stopColor="#A21CAF" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#080208" stopOpacity="0"    />
        </radialGradient>
        <radialGradient id="mj-bloom2" cx="50%" cy="90%" r="45%">
          <stop offset="0%"   stopColor="#FB923C" stopOpacity="0.16" />
          <stop offset="60%"  stopColor="#9A3412" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#080208" stopOpacity="0"    />
        </radialGradient>
        <linearGradient id="mj-wash" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#D946EF" stopOpacity="0.12" />
          <stop offset="40%"  stopColor="#9333EA" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#080208" stopOpacity="0"    />
        </linearGradient>
        <pattern id="mj-grain" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#F0ABFC" strokeWidth="0.35" opacity="0.06" />
        </pattern>
      </defs>
      <rect width="420" height="260" fill="url(#mj-bg)" />
      <rect width="420" height="260" fill="url(#mj-bloom1)" />
      <rect width="420" height="260" fill="url(#mj-bloom2)" />
      <rect width="420" height="260" fill="url(#mj-wash)" />
      <rect width="420" height="260" fill="url(#mj-grain)" />
      <polygon points="200,0 420,0 420,260 320,260" fill="#D946EF" opacity="0.04" />
      <polygon points="270,0 420,0 420,180"          fill="#FB923C" opacity="0.05" />
      <polygon points="340,0 420,0 420,90"           fill="#A855F7" opacity="0.07" />
      <line x1="200" y1="0" x2="320" y2="260" stroke="#F0ABFC" strokeWidth="0.6" opacity="0.10" />
      <line x1="270" y1="0" x2="420" y2="180" stroke="#FCA5A5" strokeWidth="0.5" opacity="0.08" />
      <line x1="340" y1="0" x2="420" y2="90"  stroke="#E879F9" strokeWidth="0.5" opacity="0.09" />
      {[20,40,60,80,100,120,140,160,180,200,220,240].map((y,i) => (
        <line key={i} x1="0" y1={y} x2={160+(i%3)*12} y2={y} stroke="#F0ABFC" strokeWidth="0.4" opacity={0.04+(i%2)*0.02} />
      ))}
      <path d="M320 0 Q380 0 420 40 L420 0 Z" fill="white" opacity="0.04" />
      <circle cx="345" cy="28" r="2.0" fill="#F0ABFC" opacity="0.40" />
      <circle cx="388" cy="72" r="1.5" fill="#FCA5A5" opacity="0.35" />
      <circle cx="410" cy="32" r="1.2" fill="#E879F9" opacity="0.45" />
      {[[30,40],[55,180],[90,90],[120,230],[160,50],[60,130],[180,160]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="0.9" fill="white" opacity="0.08" />
      ))}
    </svg>
  );
}

function RightCardArt({ variant }: { variant: "runway" | "synthesia" }) {
  if (variant === "runway") {
    return (
      <svg viewBox="0 0 240 130" width="100%" height="100%"
        style={{ position: "absolute", inset: 0 }}
        preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rw-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#f8f9ff" />
            <stop offset="40%"  stopColor="#eef0f8" />
            <stop offset="100%" stopColor="#e4e8f5" />
          </linearGradient>
          <radialGradient id="rw-sh1" cx="80%" cy="25%" r="55%">
            <stop offset="0%"   stopColor="#94a3b8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0"    />
          </radialGradient>
          <radialGradient id="rw-sh2" cx="90%" cy="85%" r="45%">
            <stop offset="0%"   stopColor="#7dd3fc" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#f0f4ff" stopOpacity="0"    />
          </radialGradient>
          <linearGradient id="rw-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="white" stopOpacity="0.55" />
            <stop offset="100%" stopColor="white" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="rw-texture" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#bfdbfe" stopOpacity="0.25" />
            <stop offset="50%"  stopColor="#93c5fd" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="240" height="130" fill="url(#rw-bg)" />
        <rect width="240" height="130" fill="url(#rw-sh1)" />
        <rect width="240" height="130" fill="url(#rw-sh2)" />
        {[0,18,36,54,72,90,108,126,144,162,180,198,216].map((x,i) => (
          <line key={i} x1={x} y1="0" x2={x-60} y2="130" stroke="#94a3b8" strokeWidth="0.4" opacity="0.06" />
        ))}
        <rect x="140" y="-10" width="120" height="100" rx="12"
          fill="url(#rw-glass)" stroke="white" strokeWidth="0.8" strokeOpacity="0.60"
          transform="rotate(-8,200,40)" />
        <rect x="148" y="-4" width="102" height="40" rx="8"
          fill="white" fillOpacity="0.22"
          transform="rotate(-8,200,40)" />
        <rect x="150" y="20" width="100" height="80" rx="10"
          fill="url(#rw-texture)" stroke="#bfdbfe" strokeWidth="0.6" strokeOpacity="0.40"
          transform="rotate(4,200,60)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 130" width="100%" height="100%"
      style={{ position: "absolute", inset: 0 }}
      preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sy-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#fff8f8" />
          <stop offset="40%"  stopColor="#fef0f0" />
          <stop offset="100%" stopColor="#fde8e8" />
        </linearGradient>
        <radialGradient id="sy-sh1" cx="82%" cy="22%" r="52%">
          <stop offset="0%"   stopColor="#f9a8d4" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fff0f0" stopOpacity="0"    />
        </radialGradient>
        <radialGradient id="sy-sh2" cx="88%" cy="90%" r="42%">
          <stop offset="0%"   stopColor="#fb7185" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fef0f0" stopOpacity="0"    />
        </radialGradient>
        <linearGradient id="sy-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="white" stopOpacity="0.60" />
          <stop offset="100%" stopColor="white" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="sy-texture" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#fda4af" stopOpacity="0.22" />
          <stop offset="50%"  stopColor="#fb7185" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#fecdd3" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <rect width="240" height="130" fill="url(#sy-bg)" />
      <rect width="240" height="130" fill="url(#sy-sh1)" />
      <rect width="240" height="130" fill="url(#sy-sh2)" />
      {[0,18,36,54,72,90,108,126,144,162,180,198,216].map((x,i) => (
        <line key={i} x1={x} y1="0" x2={x-60} y2="130" stroke="#f9a8d4" strokeWidth="0.4" opacity="0.07" />
      ))}
      <rect x="138" y="-8" width="118" height="95" rx="12"
        fill="url(#sy-glass)" stroke="white" strokeWidth="0.8" strokeOpacity="0.65"
        transform="rotate(-6,200,40)" />
      <rect x="145" y="-2" width="100" height="38" rx="8"
        fill="white" fillOpacity="0.25"
        transform="rotate(-6,200,40)" />
      <rect x="152" y="22" width="98" height="78" rx="10"
        fill="url(#sy-texture)" stroke="#fda4af" strokeWidth="0.6" strokeOpacity="0.35"
        transform="rotate(5,200,62)" />
    </svg>
  );
}

function TrendBadge({ num }: { num: number }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: "rgba(0,0,0,0.38)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.10)",
      borderRadius: 100,
      padding: "3px 9px 3px 4px",
    }}>
      <div style={{
        width: 16, height: 16, borderRadius: "50%",
        background: "radial-gradient(circle at 38% 32%, #fb923c, #ea580c)",
        boxShadow: "0 0 7px rgba(251,146,60,0.90)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 8, flexShrink: 0,
      }}>🔥</div>
      <span style={{ fontSize: 10.5, fontWeight: 600, color: "rgba(255,255,255,0.90)" }}>
        Trending #{num}
      </span>
    </div>
  );
}

const CARD_ARTS = [<CursorArt key="art-0" />, <PerplexityArt key="art-1" />, <MidjourneyArt key="art-2" />];

export default function TrendingSection() {
  return (
    <section className="px-4 pt-6 pb-7 sm:px-6" style={{ borderBottom: "1px solid #f0f0f0" }}>

      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <div className="font-normal" style={{ fontSize: 18, fontWeight: 700, color: "#0f0f0f" }}>Trending AI Companies</div>
          <div style={{ fontSize: 11.5, color: "#9ca3af", marginTop: 1 }}>The most searched, viewed and discussed AI companies right now.</div>
        </div>
        <Link href="/startups/all" style={{ fontSize: 12, color: "#6b7280", textDecoration: "none", whiteSpace: "nowrap" }}>View all</Link>
      </div>

      {/* Grid — stacks on mobile, 2-up on tablet, original 4-col layout from lg up */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[0.8fr_0.8fr_0.8fr_1fr]" style={{ gap: 10 }}>

        {TOP3.map((card, i) => (
          <Link key={card.id} href={`/startups/${card.id}`} style={{ textDecoration: "none" }}>
            <div
              style={{
                borderRadius: 14, height: 252,
                position: "relative", overflow: "hidden", cursor: "pointer",
                boxShadow: "0 2px 20px rgba(0,0,0,0.20)",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 14px 40px rgba(0,0,0,0.32)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 20px rgba(0,0,0,0.20)";
              }}
            >
              {CARD_ARTS[i]}

              {/* Bottom scrim */}
              <div style={{
                position: "absolute", inset: 0, zIndex: 2,
                background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.38) 30%, transparent 58%)",
              }} />

              {/* ── Rank pill — top left ── */}
              <div style={{
                position: "absolute", top: 12, left: 12, zIndex: 3,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                background: "rgba(255,255,255,0.10)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 100,
                padding: "2px 8px",
                fontSize: 9.5, fontWeight: 700, letterSpacing: "0.06em",
                color: "rgba(255,255,255,0.65)",
              }}>{card.rank}</div>

              {/* ── Company name — upper-mid ── */}
              <div style={{ position: "absolute", top: 48, left: 14, zIndex: 3 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 8 }}>
                  {card.name}
                </div>
                {/* ── Category badge pill ── */}
                <div style={{
                  display: "inline-flex", alignItems: "center",
                  borderRadius: 100,
                  padding: "3px 10px",
                  fontSize: 10.5, fontWeight: 600, letterSpacing: "0.03em",
                  ...CATEGORY_BADGE_STYLES[i],
                }}>
                  {card.category}
                </div>
              </div>

              {/* ── Description ── */}
              <div style={{ position: "absolute", top: 158, left: 14, right: 14, zIndex: 3 }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.68)", lineHeight: 1.5 }}>
                  {card.shortDesc}
                </div>
              </div>

              {/* ── Badge + views — bottom ── */}
              <div style={{
                position: "absolute", bottom: 14, left: 14, right: 14, zIndex: 3,
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <TrendBadge num={card.trendingNum} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{card.views}</span>
              </div>
            </div>
          </Link>
        ))}

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {RIGHT2.map((rc, i) => (
            <Link key={rc.id} href={`/startups/${rc.id}`} style={{ textDecoration: "none", flex: 1, display: "flex" }}>
              <div
                style={{
                  flex: 1, borderRadius: 14, minHeight: 122,
                  position: "relative", overflow: "hidden", cursor: "pointer",
                  border: i === 0
                    ? "1px solid rgba(148,163,184,0.30)"
                    : "1px solid rgba(251,113,133,0.22)",
                  boxShadow: "0 1px 10px rgba(0,0,0,0.06)",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.10)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 10px rgba(0,0,0,0.06)";
                }}
              >
                <RightCardArt variant={i === 0 ? "runway" : "synthesia"} />

                <div style={{
                  position: "absolute", inset: 0, padding: "12px 13px",
                  display: "flex", flexDirection: "column", justifyContent: "space-between",
                  zIndex: 2,
                }}>
                  {/* ── Rank pill — right cards ── */}
                  <div style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    alignSelf: "flex-start",
                    background: "rgba(0,0,0,0.07)",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: 100,
                    padding: "2px 8px",
                    fontSize: 9.5, fontWeight: 700, letterSpacing: "0.05em",
                    color: i === 0 ? "rgba(71,85,105,0.55)" : "rgba(159,18,57,0.48)",
                  }}>{rc.rank}</div>

                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 3 }}>{rc.name}</div>
                    <div style={{ fontSize: 11, fontWeight: 500, color: "#6b7280" }}>{rc.category}</div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 10, color: "#9ca3af" }}>{rc.views}</span>
                    {/* ── Arrow pill — white ── */}
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%",
                      background: "#ffffff",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                        <path d="M2 4.5h5M4.5 2L7 4.5 4.5 7" stroke="#374151" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}