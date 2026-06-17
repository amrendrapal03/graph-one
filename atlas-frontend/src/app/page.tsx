"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import Badge from "@/components/ui/Badge";
import {
  FOUNDERS_SPOTLIGHT, TOP_PRODUCTS, TOP_INVESTORS, TRENDING_INVESTORS,
  NEWS_ITEMS, RESEARCH_PAPERS, LATEST_JOBS, FUNDING_ROUNDS,
  type Founder, type FundingRound,
} from "@/data/homepage";
import { TRENDING_EXTENDED } from "@/data/startups";

// ── Stats ─────────────────────────────────────────────────────
const STATS = [
  {
    value: "32,480+", label: "AI Companies", growth: "+2.7% this month", color: "#FF5A5F",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M9 21V9m6 12V9"/>
      </svg>
    ),
  },
  {
    value: "8,920+", label: "Founders", growth: "+3.1% this month", color: "#3B82F6",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/>
      </svg>
    ),
  },
  {
    value: "6,210+", label: "Investors", growth: "+8.0% this month", color: "#10B981",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/><polyline points="16,7 22,7 22,13"/>
      </svg>
    ),
  },
  {
    value: "$202B+", label: "Funding Tracked", growth: "+75% YoY 2025", color: "#F59E0B",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    value: "18,240+", label: "News & Updates", growth: "+4.2% this month", color: "#8B5CF6",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/>
        <path d="M18 14h-8M18 18h-8M18 10h-8"/>
      </svg>
    ),
  },
  {
    value: "98", label: "Countries Covered", growth: "Global reach", color: "#0EA5E9",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
];

// ── Horizontal scroll ─────────────────────────────────────────
function HScroll({ children, cardWidth = 320 }: { children: React.ReactNode; cardWidth?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  return (
    <div className="relative group -mx-2 px-2">
      <div
ref={ref}
className="
flex gap-3 sm:gap-4
overflow-x-auto
snap-x snap-mandatory
no-scrollbar
pb-2
"
>{children}</div>
      <button suppressHydrationWarning onClick={() => scroll(-1)}
        className="absolute left-[-18px] top-1/2 -translate-y-1/2 w-9 h-9 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 hidden md:flex hover:shadow-lg">
        <svg width="14" height="14" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button suppressHydrationWarning onClick={() => scroll(1)}
        className="absolute right-[-18px] top-1/2 -translate-y-1/2 w-9 h-9 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 hidden md:flex hover:shadow-lg">
        <svg width="14" height="14" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  );
}

function SectionHead({ title, href, label = "View all" }: { title: string; href: string; label?: string }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-[18px] font-bold text-[#111]">{title}</h2>
      <Link href={href} className="text-[13px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>{label}</Link>
    </div>
  );
}

function WhiteLogo({ name, website, initial, size = 40 }: { name: string; website: string; initial: string; size?: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const radius = Math.round(size * 0.28);
  return (
    <div className="flex items-center justify-center flex-shrink-0 border border-[#F0F0F0]"
      style={{ width: size, height: size, borderRadius: radius, background: "#fff", overflow: "hidden" }}>
      {!imgFailed ? (
        <img src={`https://www.google.com/s2/favicons?sz=64&domain=${website}`}
          alt={name} width={size * 0.55} height={size * 0.55}
          onError={() => setImgFailed(true)} style={{ objectFit: "contain" }}/>
      ) : (
        <span className="font-bold text-[#484848]" style={{ fontSize: size * 0.36 }}>{initial}</span>
      )}
    </div>
  );
}

function VerifiedBadge() {
  return (
    <div className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)", boxShadow: "0 1px 4px rgba(59,130,246,0.45)" }}>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <polyline points="2.5,5 4,6.5 7.5,3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

// ── Founder card ──────────────────────────────────────────────
function FounderCard({ founder }: { founder: Founder }) {
  const [src, setSrc] = useState(founder.photo);
  const [attempt, setAttempt] = useState(0);
  const [hovered, setHovered] = useState(false);
  const fallbacks = [
    founder.photo,
    `https://ui-avatars.com/api/?name=${encodeURIComponent(founder.name)}&size=400&background=${founder.initBg.replace("#", "")}&color=fff&bold=true&font-size=0.35`,
  ];
  const handleError = () => {
    const next = attempt + 1;
    if (next < fallbacks.length) { setAttempt(next); setSrc(fallbacks[next]); }
  };
  const domainMap: Record<string, string> = {
    "OpenAI": "openai.com","Anthropic": "anthropic.com","NVIDIA": "nvidia.com",
    "Google DeepMind": "deepmind.com","Perplexity": "perplexity.ai",
    "Scale AI": "scale.com","Mistral AI": "mistral.ai",
    "Databricks": "databricks.com","World Labs": "worldlabs.ai","xAI": "x.ai",
  };
  return (
    <Link href={`/startups/${founder.companySlug}`}
      className="flex-shrink-0 w-[160px]
sm:w-[185px] rounded-2xl overflow-hidden border border-[#EBEBEB] bg-white hover:shadow-lg hover:border-[#D0D0D0] transition-all duration-300 cursor-pointer"
      style={{ display: "block" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "3/4", background: "#F5F5F5" }}>
        <img src={src} alt={founder.name}
          className="w-full h-full object-cover object-top transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
          onError={handleError}/>
        <div className="absolute inset-0 transition-opacity duration-300"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 40%, transparent 65%)", opacity: hovered ? 1 : 0.85 }}/>
        <div className="absolute bottom-3 left-3 w-8 h-8 rounded-xl border-2 border-white shadow-lg flex items-center justify-center bg-white overflow-hidden">
          <img src={`https://www.google.com/s2/favicons?sz=64&domain=${domainMap[founder.company] ?? "google.com"}`}
            alt={founder.company} width={50} height={50} style={{ objectFit: "contain" }}/>
        </div>
        <div className="absolute bottom-3 right-3 transition-all duration-300"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(4px)" }}>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
            <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="text-[9px] text-white/90 font-medium whitespace-nowrap">{founder.location}</span>
          </div>
        </div>
      </div>
      <div className="p-3.5">
        <div className="flex items-center gap-1.5 mb-0.5">
          <p className="text-[13px] font-bold text-[#111] leading-tight truncate">{founder.name}</p>
          {founder.verified && <VerifiedBadge />}
        </div>
        <p className="text-[11px] text-[#717171] mb-2 leading-snug">{founder.role}</p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg"
            style={{ background: "rgba(255,90,95,0.08)", color: "#FF5A5F" }}>
            {founder.company}
          </span>
        </div>
      </div>
    </Link>
  );
}

// ── Funding card ──────────────────────────────────────────────
function FundingCard({ r }: { r: FundingRound }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const waveId = `wave-${r.id}`;
  return (
    <Link href={`/startups/${r.slug}`}
      className="flex-shrink-0 w-[180px]
sm:w-[200px] rounded-2xl relative flex flex-col justify-between p-5 hover:scale-[1.02] min-h-[170px]
sm:min-h-[185px] transition-transform duration-200 overflow-hidden"
      style={{ background: `linear-gradient(150deg, ${r.accentColor} 0%, #080808 100%)` }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 55%)" }}/>
      <svg className="absolute bottom-0 left-0 w-full pointer-events-none" height="80" viewBox="0 0 200 80"
        preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={waveId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </linearGradient>
        </defs>
        <path d="M0 55 Q25 35 50 50 Q75 65 100 45 Q125 25 150 40 Q175 55 200 35 L200 80 L0 80 Z" fill={`url(#${waveId})`}/>
        <path d="M0 65 Q30 50 60 62 Q90 74 120 58 Q150 42 180 55 Q195 62 200 55 L200 80 L0 80 Z" fill="rgba(255,255,255,0.05)"/>
      </svg>
      <div className="flex items-center gap-2.5 relative z-10">
        <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center" style={{ background: "transparent" }}>
          {!logoFailed ? (
            <img src={`https://www.google.com/s2/favicons?sz=64&domain=${r.website}`}
              alt={r.company} width={50} height={50} onError={() => setLogoFailed(true)} style={{ objectFit: "contain" }}/>
          ) : (
            <span className="text-white font-bold text-[13px]">{r.logoInitial}</span>
          )}
        </div>
        <div>
          <p className="text-[13px] font-semibold text-white leading-tight">{r.company}</p>
          <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.45)" }}>{r.round}</p>
        </div>
      </div>
      <div className="relative z-10 mt-5">
        <p className="text-[30px] font-black text-white leading-none tracking-tight mb-1.5">{r.amount}</p>
        <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.5)" }}>
          Led by <span className="font-semibold text-white">{r.leadInvestor}</span>
        </p>
        <p className="text-[10px] mt-1.5" style={{ color: "rgba(255,255,255,0.28)" }}>{r.timeAgo}</p>
      </div>
    </Link>
  );
}

// ── Fluid art SVG backgrounds for product cards ───────────────
// Each returns a unique organic flowing mesh — matches p1.png exactly
const FLUID_ARTS = [
  // 0 — green teal (ChatGPT)
  <svg key="0" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg0a" cx="20%" cy="30%" r="70%"><stop offset="0%" stopColor="#A8F5D0"/><stop offset="100%" stopColor="#C8FAE8" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg0b" cx="80%" cy="70%" r="60%"><stop offset="0%" stopColor="#5EE8A8"/><stop offset="100%" stopColor="#A8F5D0" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#D4FAE8"/>
    <ellipse cx="60" cy="40" rx="140" ry="90" fill="url(#fg0a)" opacity="0.9"/>
    <ellipse cx="220" cy="90" rx="120" ry="70" fill="url(#fg0b)" opacity="0.7"/>
    <path d="M0 80 Q70 40 140 70 Q210 100 280 50 L280 120 L0 120 Z" fill="rgba(94,232,168,0.25)"/>
  </svg>,
  // 1 — warm orange (Claude)
  <svg key="1" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg1a" cx="30%" cy="40%" r="65%"><stop offset="0%" stopColor="#FFD4A8"/><stop offset="100%" stopColor="#FFE8C8" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg1b" cx="75%" cy="65%" r="55%"><stop offset="0%" stopColor="#FFAA70"/><stop offset="100%" stopColor="#FFD4A8" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#FFE8D0"/>
    <ellipse cx="80" cy="45" rx="150" ry="85" fill="url(#fg1a)" opacity="0.9"/>
    <ellipse cx="210" cy="85" rx="110" ry="65" fill="url(#fg1b)" opacity="0.8"/>
    <path d="M0 90 Q60 55 140 75 Q200 90 280 45 L280 120 L0 120 Z" fill="rgba(255,170,112,0.2)"/>
  </svg>,
  // 2 — blue (GitHub Copilot)
  <svg key="2" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg2a" cx="25%" cy="35%" r="70%"><stop offset="0%" stopColor="#C0D8FF"/><stop offset="100%" stopColor="#D8ECFF" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg2b" cx="78%" cy="72%" r="58%"><stop offset="0%" stopColor="#7AB8FF"/><stop offset="100%" stopColor="#C0D8FF" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#D8ECFF"/>
    <ellipse cx="65" cy="42" rx="145" ry="88" fill="url(#fg2a)" opacity="0.9"/>
    <ellipse cx="225" cy="88" rx="115" ry="68" fill="url(#fg2b)" opacity="0.7"/>
    <path d="M0 85 Q80 45 160 68 Q220 85 280 42 L280 120 L0 120 Z" fill="rgba(122,184,255,0.22)"/>
  </svg>,
  // 3 — pink rose (Gemini)
  <svg key="3" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg3a" cx="35%" cy="30%" r="68%"><stop offset="0%" stopColor="#FFB8D4"/><stop offset="100%" stopColor="#FFD4E8" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg3b" cx="70%" cy="75%" r="60%"><stop offset="0%" stopColor="#FF80B0"/><stop offset="100%" stopColor="#FFB8D4" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#FFD4E8"/>
    <ellipse cx="90" cy="38" rx="155" ry="82" fill="url(#fg3a)" opacity="0.9"/>
    <ellipse cx="215" cy="88" rx="118" ry="66" fill="url(#fg3b)" opacity="0.75"/>
    <path d="M0 88 Q65 50 140 72 Q205 92 280 48 L280 120 L0 120 Z" fill="rgba(255,128,176,0.2)"/>
  </svg>,
  // 4 — lavender (Cursor)
  <svg key="4" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg4a" cx="28%" cy="38%" r="65%"><stop offset="0%" stopColor="#D8C8FF"/><stop offset="100%" stopColor="#EAE0FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg4b" cx="72%" cy="68%" r="58%"><stop offset="0%" stopColor="#A888FF"/><stop offset="100%" stopColor="#D8C8FF" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#EAE0FF"/>
    <ellipse cx="72" cy="44" rx="148" ry="86" fill="url(#fg4a)" opacity="0.9"/>
    <ellipse cx="218" cy="86" rx="112" ry="62" fill="url(#fg4b)" opacity="0.72"/>
    <path d="M0 82 Q75 42 155 66 Q215 86 280 46 L280 120 L0 120 Z" fill="rgba(168,136,255,0.2)"/>
  </svg>,
  // 5 — sky cyan (Perplexity)
  <svg key="5" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg5a" cx="22%" cy="32%" r="70%"><stop offset="0%" stopColor="#B8EDFF"/><stop offset="100%" stopColor="#D0F5FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg5b" cx="76%" cy="70%" r="56%"><stop offset="0%" stopColor="#60D4F8"/><stop offset="100%" stopColor="#B8EDFF" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#D0F5FF"/>
    <ellipse cx="58" cy="38" rx="142" ry="85" fill="url(#fg5a)" opacity="0.9"/>
    <ellipse cx="222" cy="86" rx="118" ry="66" fill="url(#fg5b)" opacity="0.72"/>
    <path d="M0 84 Q68 46 148 68 Q212 86 280 44 L280 120 L0 120 Z" fill="rgba(96,212,248,0.22)"/>
  </svg>,
  // 6 — lime green (Midjourney)
  <svg key="6" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg6a" cx="30%" cy="36%" r="68%"><stop offset="0%" stopColor="#C8F0A8"/><stop offset="100%" stopColor="#DFF5C8" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg6b" cx="74%" cy="68%" r="58%"><stop offset="0%" stopColor="#88D840"/><stop offset="100%" stopColor="#C8F0A8" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#DFF5C8"/>
    <ellipse cx="76" cy="42" rx="146" ry="84" fill="url(#fg6a)" opacity="0.9"/>
    <ellipse cx="216" cy="84" rx="114" ry="64" fill="url(#fg6b)" opacity="0.7"/>
    <path d="M0 86 Q72 48 152 70 Q214 88 280 46 L280 120 L0 120 Z" fill="rgba(136,216,64,0.2)"/>
  </svg>,
  // 7 — peach gold (Runway)
  <svg key="7" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg7a" cx="26%" cy="34%" r="66%"><stop offset="0%" stopColor="#FFE4B8"/><stop offset="100%" stopColor="#FFF0D0" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg7b" cx="74%" cy="70%" r="56%"><stop offset="0%" stopColor="#FFBE60"/><stop offset="100%" stopColor="#FFE4B8" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#FFF0D0"/>
    <ellipse cx="68" cy="40" rx="145" ry="85" fill="url(#fg7a)" opacity="0.9"/>
    <ellipse cx="218" cy="84" rx="112" ry="62" fill="url(#fg7b)" opacity="0.75"/>
    <path d="M0 88 Q66 50 146 72 Q210 90 280 48 L280 120 L0 120 Z" fill="rgba(255,190,96,0.2)"/>
  </svg>,
  // 8 — pink magenta (Grok)
  <svg key="8" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg8a" cx="32%" cy="38%" r="65%"><stop offset="0%" stopColor="#FFB8E4"/><stop offset="100%" stopColor="#FFD4F0" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg8b" cx="72%" cy="66%" r="55%"><stop offset="0%" stopColor="#FF70C0"/><stop offset="100%" stopColor="#FFB8E4" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#FFD4F0"/>
    <ellipse cx="82" cy="44" rx="150" ry="82" fill="url(#fg8a)" opacity="0.9"/>
    <ellipse cx="212" cy="84" rx="110" ry="60" fill="url(#fg8b)" opacity="0.76"/>
    <path d="M0 84 Q70 44 150 68 Q212 86 280 42 L280 120 L0 120 Z" fill="rgba(255,112,192,0.2)"/>
  </svg>,
  // 9 — mint aqua (Devin)
  <svg key="9" width="100%" height="100%" viewBox="0 0 280 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="fg9a" cx="24%" cy="34%" r="68%"><stop offset="0%" stopColor="#B8F5EC"/><stop offset="100%" stopColor="#D0FAF4" stopOpacity="0"/></radialGradient>
      <radialGradient id="fg9b" cx="76%" cy="70%" r="58%"><stop offset="0%" stopColor="#50E0C8"/><stop offset="100%" stopColor="#B8F5EC" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="280" height="120" fill="#D0FAF4"/>
    <ellipse cx="62" cy="38" rx="143" ry="86" fill="url(#fg9a)" opacity="0.9"/>
    <ellipse cx="222" cy="86" rx="116" ry="64" fill="url(#fg9b)" opacity="0.72"/>
    <path d="M0 86 Q70 46 150 70 Q216 90 280 46 L280 120 L0 120 Z" fill="rgba(80,224,200,0.22)"/>
  </svg>,
];

// ── Main page ─────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>

        {/* ── HERO ── */}
        <HeroSection/>

        {/* ── STATS ── */}
        <section className="px-4 sm:px-6 lg:px-10 py-5 border-y border-[#F0F0F0] mb-10">
          <div className=" flex
        overflow-x-auto
        lg:grid
        lg:grid-cols-6
        no-scrollbar gap-0 xl:divide-x divide-[#F0F0F0]">
            {STATS.map((s, i) => (
              <div key={s.label}
                className={`flex items-center gap-3 px-4 py-3 ${i === 0 ? "pl-0" : ""} ${i === STATS.length - 1 ? "pr-0" : ""}`}>
                <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${s.color}14`, color: s.color }}>
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[17px] font-black text-[#111] leading-tight tracking-tight">{s.value}</p>
                  <p className="text-[10px] text-[#9CA3AF] leading-tight truncate mt-0.5">{s.label}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <svg width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                      style={{ color: s.color, flexShrink: 0 }}>
                      <polyline points="18 15 12 9 6 15"/>
                    </svg>
                    <p className="text-[9px] font-semibold leading-tight truncate" style={{ color: s.color }}>{s.growth}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 max-w-[1600px] mx-auto">

          {/* ══════════════════════════════════════════════════
              TRENDING STARTUPS — exact replica of s2.png
          ══════════════════════════════════════════════════ */}
          <section
 className="mb-12 relative"
 style={{
   background:
     "radial-gradient(circle at top center, rgba(255,90,95,.04), transparent 55%)"
 }}
>
            {/* Header */}
            <div className="
flex
flex-col
md:flex-row
gap-4
md:gap-0
items-start
justify-between
mb-4
">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold mb-2 tracking-wide"
                  style={{ background: "rgba(255,90,95,0.08)", color: "#FF5A5F" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] inline-block"/>
                  TRENDING NOW
                </div>
                <h2 className="text-[clamp(22px,3vw,32px)] font-black text-[#111] leading-tight">Trending AI Startups</h2>
                <p className="text-[13px] text-[#9CA3AF] mt-1">Discover the fastest-growing AI companies making waves right now.</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 mt-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#10B981] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block animate-pulse"/>
                  Updated just now
                </div>
                <Link href="/startups/all?sort=Trending"
                  className="text-[12px] font-bold px-4 py-2 rounded-xl border hover:shadow-sm transition-all"
                  style={{ color: "#FF5A5F", borderColor: "#FF5A5F" }}>
                  View all startups →
                </Link>
              </div>
            </div>

            {/* Grid */}
            {(() => {
              const items = TRENDING_EXTENDED.slice(0, 7);
              const featured = items[0];
              const rest = items.slice(1);

              // Pastel card backgrounds — exact from s2.png
              // Glassmorphism card backgrounds — matching s2.png exactly
              // Row 1: Anthropic=amber, Perplexity=mint, Cursor=blue
// Row 2: ElevenLabs=purple, xAI=sky, Mistral=pink
const cardBgs = [
  "linear-gradient(135deg, #FFF8EE 0%, #FFF0D6 100%)", // Anthropic — amber
  "linear-gradient(135deg, #EDFFF8 0%, #D0F7EB 100%)", // Perplexity — mint
  "linear-gradient(135deg, #EEF4FF 0%, #D8E8FF 100%)", // Cursor — blue

  "linear-gradient(135deg, #F4EEFF 0%, #E8D8FF 100%)", // ElevenLabs — purple
  "linear-gradient(135deg, #EEF8FF 0%, #D8EEFF 100%)", // xAI — sky
  "linear-gradient(135deg, #FFF0F5 0%, #FFD8E8 100%)", // Mistral — pink
];

const statColors = [
  "#F59E0B", // Anthropic
  "#10B981", // Perplexity
  "#3B82F6", // Cursor

  "#8B5CF6", // ElevenLabs
  "#0EA5E9", // xAI
  "#EC4899", // Mistral
];

              return (
                <div className="
grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-[1.3fr_repeat(3,1fr)]
gap-4
mt-8
">

                  {/* ── Featured large card — left, spans 2 rows ── */}
                  <Link
  href={`/startups/${featured.slug}`}
  className="
lg:row-span-2
rounded-[24px] lg:rounded-[32px]
overflow-hidden
flex flex-col relative group
hover:scale-[1.015]
transition-all duration-300
min-h-[420px]
md:min-h-[500px]
lg:min-h-[620px]
"
  style={{
    background: `
  linear-gradient(
    180deg,
    rgba(255,255,255,.82) 0%,
    rgba(255,255,255,.88) 100%
  ),
  linear-gradient(
    135deg,
    #FFECEF 0%,
    #FFF3F5 45%,
    #FFF8F9 100%
  )
`,
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    border: "1px solid rgba(255,255,255,.9)",
    boxShadow:
  "0 24px 60px rgba(255,90,95,.08), 0 4px 20px rgba(255,90,95,.04)",
  }}
>
  <div
  className="absolute inset-0 pointer-events-none"
  style={{
    background:
      "radial-gradient(circle at 50% 25%, rgba(255,90,95,.10) 0%, rgba(255,90,95,.04) 35%, transparent 70%)"
  }}
/>
                    {/* Logo podium area */}
                    <div
  className="
flex items-center justify-center relative
h-[220px]
sm:h-[280px]
md:h-[320px]
lg:h-[340px]
"
>
                      <svg
  className="absolute inset-0 w-full h-full opacity-70"
  viewBox="0 0 600 400"
>
  <path
    d="M80 200C160 60 420 80 520 220"
    stroke="#FFE8EA"
    strokeWidth="3"
    fill="none"
    strokeLinecap="round"
  />
  <path
    d="M60 260C200 360 440 330 550 150"
    stroke="#FFF0F2"
    strokeWidth="2"
    fill="none"
  />
</svg>
                      {/* Decorative dots */}
                      <div className="absolute top-6 left-6 w-2 h-2 rounded-full bg-[#FF5A5F] opacity-20"/>
                      <div className="absolute top-12 right-8 w-1.5 h-1.5 rounded-full bg-[#FF5A5F] opacity-15"/>
                      <div className="absolute bottom-10 left-10 w-1 h-1 rounded-full bg-[#FF5A5F] opacity-10"/>
                      <div className="absolute top-8 right-16 w-1 h-1 rounded-full bg-[#FF5A5F] opacity-12"/>
                      {/* Logo + podium */}
                      {/* Logo + podium — matching s2.png exactly */}
                      <div className="flex flex-col items-center gap-0">
                        <div
  className="relative flex items-center justify-center z-20"
  style={{
    marginBottom: "-30px"
  }}
>
                        {/* Glow ring behind logo */}
                        <div className="relative flex items-center justify-center">
                          <div className="absolute w-[160px] h-[160px] rounded-full opacity-20"
                            style={{ background: "radial-gradient(circle, #FF5A5F 0%, transparent 70%)" }}/>
                          <div
  className=" rounded-[30px] bg-white flex items-center justify-center overflow-hidden relative z-10"
  style={{
    border: "1px solid rgba(255,255,255,.9)",
    boxShadow: "0 25px 60px rgba(255,90,95,.12)"
  }}
>
                            <img src={`https://www.google.com/s2/favicons?sz=128&domain=${featured.website}`}
                              alt={featured.name} width={105} height={105} style={{ objectFit: "contain" }}/>
                          </div>
                          </div>
                        </div>
                        {/* 3D Podium — matching s2.png pink tiered base */}
                        {/* Premium 3D Podium */}
<div
  className="relative w-[280px] h-[140px]"
  style={{
    marginTop: "-10px"
  }}
>

  {/* Soft floor glow */}
  <div
    className="absolute left-1/2 bottom-0 -translate-x-1/2
               w-[260px] h-[80px] rounded-full"
    style={{
      background:
        "radial-gradient(circle, rgba(255,90,95,.10) 0%, rgba(255,90,95,.04) 45%, transparent 75%)",
      filter: "blur(16px)"
    }}
  />

  <svg
    width="280"
    height="140"
    viewBox="0 0 280 140"
    className="absolute inset-0"
  >
    <defs>

  {/* Top surface */}
  <linearGradient id="topSurface" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#FFFFFF" />
    <stop offset="100%" stopColor="#FFFDFD" />
  </linearGradient>

  {/* Front wall */}
  <linearGradient id="frontWall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#FFF7F8" />
    <stop offset="100%" stopColor="#FFEDEE" />
  </linearGradient>

  {/* White ring */}
  <linearGradient id="ringGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#FFFFFF" />
    <stop offset="100%" stopColor="#FFFDFD" />
  </linearGradient>

  {/* Center podium */}
  <linearGradient id="innerPlatform" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#FFF0F2" />
    <stop offset="100%" stopColor="#FFE4E7" />
  </linearGradient>

</defs>

    {/* Base shadow */}
    <ellipse
      cx="140"
      cy="110"
      rx="100"
      ry="28"
      fill="#FFCDD2"
      opacity=".18"
      filter="url(#softShadow)"
    />

    {/* Main cylinder front wall */}
    <path
      d="
      M55 72
      C75 58 205 58 225 72
      L225 96
      C205 112 75 112 55 96
      Z
      "
      fill="url(#frontWall)"
    />

    {/* Main cylinder top */}
    <ellipse
      cx="140"
      cy="72"
      rx="85"
      ry="24"
      fill="url(#topSurface)"
    />

    {/* White ring cylinder */}
    <path
      d="
      M85 66
      C98 58 182 58 195 66
      L195 78
      C182 86 98 86 85 78
      Z
      "
      fill="#FDEBED"
      opacity=".55"
    />

    <ellipse
      cx="140"
      cy="66"
      rx="55"
      ry="16"
      fill="url(#ringGrad)"
    />

    {/* Pink center podium */}
    <path
      d="
      M108 63
      C118 57 162 57 172 63
      L172 72
      C162 78 118 78 108 72
      Z
      "
      fill="#FFC8CD"
      opacity=".9"
    />

    <ellipse
      cx="140"
      cy="63"
      rx="32"
      ry="10"
      fill="url(#innerPlatform)"
    />

  </svg>
</div>
                      </div>
                    </div>
                    {/* Info */}
                    <div
  className="px-5 pb-5"
  style={{
    marginTop: "-60px",
    position: "relative",
    zIndex: 30
  }}
>
                      <h3
  className="text-center text-[#111] font-extrabold
text-[24px]
sm:text-[28px]
md:text-[32px]
lg:text-[34px] "
  style={{
    fontWeight: 800,
    lineHeight: 1,
    marginBottom: "12px"
  }}
>{featured.name}</h3>
                      <div
  className="flex justify-center"
  style={{
    marginBottom: "36px"
  }}
>
  <span
  className="px-4 py-1.5 rounded-full"
  style={{
    fontSize: "13px",
    fontWeight: 600,
    color: "#FF5A5F",
    background: "#FFF6F6",
    border: "1px solid rgba(255,90,95,.25)"
  }}
>
    {featured.category}
  </span>
</div>
                      {/* 3 stats */}
                      <div className="grid grid-cols-3 gap-2 mt-2 mb-6">
                        {[
                          { label: "Funding", value: featured.totalFunding ?? "$13B+" },
                          { label: "Employees", value: featured.employees ?? "4,000+" },
                          { label: "Open Jobs", value: "125" },
                        ].map((stat, si) => (
                          <div key={stat.label} className="text-center">
                            <div className="w-7 h-7 rounded-lg mx-auto mb-1 flex items-center justify-center"
                              style={{ background: "rgba(255,90,95,0.08)" }}>
                              <svg width="12" height="12" fill="none" stroke="#FF5A5F" strokeWidth="2" viewBox="0 0 24 24">
                                {si === 0 && <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>}
                                {si === 1 && <><circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></>}
                                {si === 2 && <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2"/></>}
                              </svg>
                            </div>
                            <p className="text-[13px] font-black text-[#111]">{stat.value}</p>
                            <p className="text-[9px] text-[#9CA3AF]">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                     <div
  className="
    w-full
    flex
    items-center
    justify-center
    gap-2
    py-4
    rounded-2xl
    text-[14px]
    font-bold
    transition-all
    duration-300
    group-hover:bg-white/60
  "
  style={{
    color: "#FF5A5F",
    background: "rgba(255,255,255,0.35)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,.75)",
    boxShadow: "0 8px 24px rgba(255,90,95,.06)"
  }}
>
  View company profile →
</div>
                    </div>
                 </Link>

                  {/* ── 6 small pastel cards — 2 rows × 3 cols ── */}
                  {/* ── 6 glassmorphism cards — vertical centered layout matching s2.png ── */}
                  {rest.map((s, i) => (
                    <Link key={s.id} href={`/startups/${s.slug}`}
                      className="rounded-3xl overflow-hidden hover:shadow-xl hover:scale-[1.015] transition-all duration-300 flex flex-col relative"
                      style={{
  background: `
    linear-gradient(
      180deg,
      rgba(255,255,255,.88),
      rgba(255,255,255,.72)
    ),
    ${cardBgs[i]}
  `,
  minHeight: 210,
  border: "1px solid rgba(255,255,255,.85)",
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  boxShadow: "0 18px 45px rgba(0,0,0,.04)"
}}>
                      {/* Glassmorphism radial glow behind logo */}
                      <div className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `radial-gradient(ellipse 80% 60% at 50% 30%, ${statColors[i]}22 0%, transparent 70%)`,
                        }}/>
                        <svg
 className="absolute inset-0 w-full h-full opacity-50"
 viewBox="0 0 300 220"
>
 <path
  d="M20 110C80 40 220 50 280 120"
  stroke="white"
  strokeWidth="2"
  fill="none"
/>

 <path
  d="M10 160C100 200 200 180 290 90"
  stroke="white"
  strokeWidth="1.5"
  fill="none"
/>
</svg>
                        
                      {/* Decorative dots */}
                      <div className="absolute top-4 right-5 w-2 h-2 rounded-full opacity-30"
                        style={{ background: statColors[i] }}/>
                      <div className="absolute top-8 left-6 w-1.5 h-1.5 rounded-full opacity-20"
                        style={{ background: statColors[i] }}/>

                      {/* TOP: centered logo + name + badge */}
                      <div className="flex flex-col items-center pt-5 pb-3 px-4 flex-1 relative z-10">
                        {/* Large logo square */}
                        <div className="w-[60px] h-[60px] rounded-2xl bg-white shadow-lg flex items-center justify-center overflow-hidden mb-4"
                          style={{ border: `1.5px solid ${statColors[i]}20` }}>
                          <img
                            src={`https://www.google.com/s2/favicons?sz=128&domain=${s.website}`}
                            alt={s.name}
                            width={60}
                            height={60}
                            style={{ objectFit: "contain" }}
                          />
                        </div>
                        {/* Company name centered */}
                        <p className="text-[15px] font-bold text-[#111] text-center leading-tight mb-2">{s.name}</p>
                        {/* Category badge centered */}
                        <span className="inline-block text-[10px] font-bold px-3 py-1 rounded-full"
                          style={{ background: `${statColors[i]}18`, color: statColors[i] }}>
                          {s.category}
                        </span>
                      </div>

                      {/* BOTTOM: 3 stat columns */}
                      <div
  className="grid grid-cols-3 mx-3 mb-5 relative z-10"
  style={{
    borderTop: `1px solid ${statColors[i]}15`,
    paddingTop: "18px"
  }}
>
                        {[
                          { label: "Funding",   value: s.totalFunding ?? "$1B+",
                            icon: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></> },
                          { label: "Employees", value: s.employees ?? "500+",
                            icon: <><circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></> },
                          { label: "Open Jobs", value: "20",
                            icon: <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2"/></> },
                        ].map((stat, si) => (
                          <div key={stat.label} className="flex flex-col items-center py-2.5 gap-1"
                            style={{ borderRight: si < 2 ? `1px solid ${statColors[i]}20` : "none" }}>
                            <div className="w-7 h-7 rounded-full flex items-center justify-center"
                              style={{ background: `${statColors[i]}18` }}>
                              <svg width="12" height="12" fill="none" stroke={statColors[i]} strokeWidth="2" viewBox="0 0 24 24">
                                {stat.icon}
                              </svg>
                            </div>
                            <p className="text-[13px] font-black text-[#111] leading-none">{stat.value}</p>
                            <p className="text-[9px] text-[#9CA3AF] leading-none">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              );
            })()}

            {/* CTA banner */}
            <div
 className="mt-6 flex
flex-col
md:flex-row
gap-4
md:gap-0
items-start
md:items-center
justify-between px-6 py-5 rounded-[28px]"
 style={{
   background:
     "linear-gradient(180deg,#FFFFFF 0%,#FFF7F8 100%)",
   border:
     "1px solid rgba(255,255,255,.9)",
   boxShadow:
     "0 12px 40px rgba(255,90,95,.05)"
 }}
>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#FF5A5F" }}>
                  <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24">
                    <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/><polyline points="16,7 22,7 22,13"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#111]">Want deeper insights?</p>
                  <p className="text-[11px] text-[#9CA3AF]">Explore detailed company profiles, funding rounds, investors, and hiring trends.</p>
                </div>
              </div>
              <Link href="/startups"
                className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-[12px] font-bold text-white hover:opacity-90 transition-opacity"
                style={{ background: "#FF5A5F" }}>
                Explore all startups →
              </Link>
            </div>
          </section>

          {/* ── FUNDING ROUNDS ────────────────────────────────────── */}
          <section className="mb-12">
            <SectionHead title="Latest Funding Rounds" href="/startups/all?sort=Most+Funded" label="View all funding →"/>
            <HScroll cardWidth={210}>
              {FUNDING_ROUNDS.map(r => <FundingCard key={r.id} r={r}/>)}
            </HScroll>
          </section>

          {/* ── FOUNDER SPOTLIGHT ─────────────────────────────────── */}
          <section className="mb-12">
            <SectionHead title="Founder Spotlight" href="/founders" label="View all founders →"/>
            <HScroll cardWidth={195}>
              {FOUNDERS_SPOTLIGHT.map(f => <FounderCard key={f.id} founder={f}/>)}
            </HScroll>
          </section>

          {/* ── TOP AI PRODUCTS ───────────────────────────────────── */}
          <section className="mb-12">
            <SectionHead title="Top AI Products" href="/products" label="View all products →"/>
            <HScroll cardWidth={160}>
              {TOP_PRODUCTS.map(p => (
                <Link key={p.id} href={`/startups/${p.companySlug}`}
                  className="flex-shrink-0 w-[135px]
sm:w-[148px] bg-white border border-[#EBEBEB] rounded-2xl p-4 hover:shadow-md hover:border-[#D0D0D0] transition-all duration-200 flex flex-col items-center text-center gap-3">
                  <WhiteLogo name={p.name} website={p.website} initial={p.logoInitial} size={44}/>
                  <div className="flex-1 w-full">
                    <p className="text-[12px] font-bold text-[#111] leading-tight">{p.name}</p>
                    <p className="text-[10px] text-[#9CA3AF] mt-0.5">{p.company}</p>
                    <p className="text-[11px] text-[#717171] mt-1.5 line-clamp-2 leading-relaxed">{p.description}</p>
                  </div>
                  <Badge label={p.category} color={p.categoryColor as any} size="xs"/>
                </Link>
              ))}
            </HScroll>
          </section>


            {/* ── TWO-COLUMN: INVESTORS + NEWS ─────────────────────── */}
<section className="grid grid-cols-1
xl:grid-cols-[4.5fr_7.5fr] gap-10 mb-12">

  {/* Investors */}
  <div>
    <SectionHead
      title="Top Investors in AI"
      href="/investors"
      label="View all investors →"
    />

    <div className="space-y-2">
      {TOP_INVESTORS.slice(0, 6).map(inv => (
        <div
          key={inv.id}
          className="flex items-center gap-3 px-3 py-2.5 bg-white border border-[#F0F0F0] rounded-xl hover:border-[#E0E0E0] hover:shadow-sm transition-all cursor-pointer group"
        >
          <div
  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden border border-[#F0F0F0]"
  style={{ background: "#fff" }}
>
            <img
  src={`https://www.google.com/s2/favicons?sz=64&domain=${inv.website}`}
  alt={inv.name}
  width={50}
  height={50}
  style={{
    objectFit: "contain",
  }}
  onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                const p = (e.target as HTMLImageElement).parentElement;
                if (p) {
                  p.textContent = inv.logoInitial;
                  p.style.color = inv.logoColor;
                  p.style.fontWeight = "800";
                  p.style.fontSize = "15px";
                }
              }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-[#111] leading-tight truncate group-hover:text-[#FF5A5F] transition-colors">
              {inv.name}
            </p>
            <p className="text-[10px] text-[#9CA3AF] leading-tight">
              {inv.type}
            </p>
          </div>

          <div className="flex gap-5 text-right flex-shrink-0">
            <div>
              <p className="text-[9px] text-[#9CA3AF]">AI Investments</p>
              <p className="text-[15px] font-black text-[#111]">
                {inv.aiInvestments}
              </p>
              <p className="text-[9px] text-[#C0C0C0]">Portfolio</p>
            </div>

            <div>
              <p className="text-[9px] text-[#9CA3AF]">Total Raised</p>
              <p className="text-[15px] font-black text-[#111]">
                {inv.totalRaised}
              </p>
              <p className="text-[9px] text-[#C0C0C0] truncate max-w-[68px]">
                {inv.notable.split(",")[0]}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* News */}
  <div>
    <SectionHead
      title="News & Insights"
      href="/news"
      label="View all news →"
    />

    <div className="grid grid-cols-1
md:grid-cols-2
lg:grid-cols-[1.7fr_1fr] gap-5">

      {/* Featured News */}
      <div>
        {NEWS_ITEMS.filter(n => n.featured)
          .slice(0, 1)
          .map(n => (
            <div
              key={n.id}
              className="rounded-2xl overflow-hidden border border-[#F0F0F0] hover:shadow-md transition-shadow group cursor-pointer h-full"
            >
              <div className="relative h-[220px]
sm:h-[260px]
md:h-[300px]
lg:h-[330px] overflow-hidden">
                <img
                  src={n.featuredImage}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,.75) 0%, rgba(0,0,0,.15) 60%, transparent 100%)",
                  }}
                />

                <span
                  className="absolute top-4 left-4 text-[10px] font-bold px-3 py-1 rounded-full"
                  style={{
                    background: "#FF5A5F",
                    color: "#fff",
                  }}
                >
                  Featured
                </span>
              </div>

              <div className="p-5">
                <p className="text-[18px] font-bold text-[#111] leading-snug mb-3 line-clamp-2">
                  {n.title}
                </p>

                <div className="flex items-center justify-between">
                  <p className="text-[12px] text-[#9CA3AF]">
                    {n.source} · {n.date}
                  </p>

                  <Link
                    href="/news"
                    className="text-[12px] font-semibold hover:underline"
                    style={{ color: "#FF5A5F" }}
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* News Sidebar */}
      <div className="flex flex-col gap-3">
        {NEWS_ITEMS.filter(n => !n.featured)
          .slice(0, 4)
          .map(n => {
            const tagColors: Record<string, string> = {
              green: "#10B981",
              coral: "#FF5A5F",
              blue: "#3B82F6",
              purple: "#8B5CF6",
            };

            return (
              <div
                key={n.id}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F9F9F9] transition-colors cursor-pointer"
              >
                <div
  className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden border border-[#F0F0F0]"
  style={{ background: "#fff" }}
>
                  <img
  src={`https://www.google.com/s2/favicons?sz=64&domain=${n.sourceLogo}`}
  width={50}
  height={50}
  style={{ objectFit: "contain" }}
/>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-[9px] font-bold uppercase"
                      style={{
                        color: tagColors[n.tagColor] ?? "#9CA3AF",
                      }}
                    >
                      {n.tag}
                    </span>

                    <span className="text-[9px] text-[#9CA3AF]">
                      {n.date}
                    </span>
                  </div>

                  <p className="text-[13px] font-semibold text-[#222] leading-snug line-clamp-3">
                    {n.title}
                  </p>
                </div>
              </div>
            );
          })}
      </div>

    </div>
  </div>

</section>


          {/* ── TWO-COLUMN: JOBS + RESEARCH ──────────────────────── */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">

            {/* Jobs */}
            <div>
              <SectionHead title="Latest AI Jobs" href="/jobs" label="View all jobs →"/>
              <div className="grid
grid-cols-1
sm:grid-cols-2 gap-2.5">
                {LATEST_JOBS.slice(0, 6).map(job => (
                  <div key={job.id} className="p-3.5 bg-white border border-[#F0F0F0] rounded-2xl hover:border-[#E0E0E0] hover:shadow-sm transition-all cursor-pointer">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <WhiteLogo name={job.company} website={job.website} initial={job.logoInitial} size={30}/>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-[#111] leading-tight truncate">{job.title}</p>
                        <p className="text-[10px] text-[#9CA3AF] truncate">{job.company}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[#9CA3AF] mb-2">
                      <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span className="truncate">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-md bg-[#F5F5F5] text-[#484848]">{job.type}</span>
                      {job.isNew && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>New</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Research — 4 papers */}
            <div>
              <SectionHead title="Latest Research Papers" href="/research" label="View all research →"/>
              <div className="space-y-2.5">
                {RESEARCH_PAPERS.slice(0, 4).map(p => (
                  <div key={p.id} className="flex items-start gap-3 group cursor-pointer p-2.5 rounded-xl hover:bg-[#F9F9F9] transition-colors">
                    <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-white border border-[#F0F0F0] flex items-center justify-center">
                      <img src={`https://www.google.com/s2/favicons?sz=64&domain=${p.orgLogo}`}
                        alt={p.org} width={24} height={24} style={{ objectFit: "contain" }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                          const parent = (e.target as HTMLImageElement).parentElement;
                          if (parent) { parent.style.background = p.orgBg; parent.style.color = "#fff"; parent.style.fontWeight = "700"; parent.style.fontSize = "14px"; parent.textContent = p.orgInitial; }
                        }}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[9px] font-bold uppercase tracking-wide text-[#9CA3AF]">{p.tag}</span>
                        <span className="text-[9px] text-[#DEDEDE]">·</span>
                        <span className="text-[9px] text-[#9CA3AF]">{p.date}</span>
                      </div>
                      <p className="text-[12px] font-semibold text-[#222] leading-snug line-clamp-2 group-hover:text-[#FF5A5F] transition-colors">{p.title}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-[10px] text-[#C0C0C0]">
                        <span className="flex items-center gap-1">
                          <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
                          </svg>
                          {p.likes.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                          </svg>
                          {p.bookmarks}
                        </span>
                        <span className="text-[#B0B0B0]">{p.org}</span>
                      </div>
                    </div>
                    <button suppressHydrationWarning className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
                      <svg width="13" height="13" fill="none" stroke="#C0C0C0" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── FOOTER CTA ────────────────────────────────────────── */}
          <section className="rounded-3xl overflow-hidden mb-10 relative"
            style={{ background: "linear-gradient(135deg, #FF5A5F 0%, #C0392B 55%, #7B0000 100%)" }}>
            <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" aria-hidden="true">
              <defs><pattern id="ctadots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="white"/>
              </pattern></defs>
              <rect width="100%" height="100%" fill="url(#ctadots)"/>
            </svg>
            <div className="relative z-10 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-[clamp(22px,3.5vw,36px)] font-black text-white leading-tight mb-3">
                  Stay ahead in<br/>the AI economy.
                </h2>
                <p className="text-[14px] mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
                  Join thousands of founders, investors and researchers who rely on GraphOne for real-time AI insights.
                </p>
                <Link href="/auth/signup"
                  className="inline-flex items-center gap-2 bg-white text-[13px] font-bold px-6 py-3 rounded-xl hover:bg-[#F5F5F5] transition-colors"
                  style={{ color: "#FF5A5F" }}>
                  Create account
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { label: "Real-time Data",   desc: "Live updates on funding, companies and markets.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
                  { label: "Advanced Filters", desc: "Powerful search and custom analytics.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/></svg> },
                  { label: "Global Coverage",  desc: "Comprehensive data across 98 countries.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
                  { label: "Save & Track",     desc: "Bookmark and get alerts on what matters.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> },
                ].map(f => (
                  <div key={f.label}>
                    <span className="mb-1.5 block">{f.icon}</span>
                    <p className="text-[12px] font-bold text-white mb-1">{f.label}</p>
                    <p className="text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>
      <Footer />
    </div>
  );
}