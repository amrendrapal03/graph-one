// src/components/startups/StartupsHero.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HERO_CATEGORY_PILLS } from "@/data/companies-home";
import type { Startup } from "@/data/startups";

function PillIcon({ icon }: { icon: string }) {
  const common = { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none" as const };
  switch (icon) {
    case "agents":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.2" stroke="#FF5A5F" strokeWidth="1.8"/>
          <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke="#FF5A5F" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      );
    case "coding":
      return (
        <svg {...common}>
          <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" stroke="#8B5CF6" strokeWidth="1.8"/>
          <path d="M20 20l-4.3-4.3" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="13" height="12" rx="2.5" stroke="#EC4899" strokeWidth="1.8"/>
          <path d="M16 10.5l5-3v9l-5-3" stroke="#EC4899" strokeWidth="1.8" strokeLinejoin="round"/>
        </svg>
      );
    case "voice":
      return (
        <svg {...common}>
          <path d="M4 12h2l2.5-5v10L11 12h2M16 9v6M19 7v10" stroke="#FF5A5F" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      );
    case "infra":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="#0EA5E9" strokeWidth="1.8"/>
          <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="#0EA5E9" strokeWidth="1.8"/>
          <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="#0EA5E9" strokeWidth="1.8"/>
          <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="#0EA5E9" strokeWidth="1.8"/>
        </svg>
      );
    default:
      return null;
  }
}

function HeroIllustration() {
  return (
    <div className="relative w-full h-full pointer-events-none select-none" aria-hidden="true">
      <svg viewBox="0 0 480 420" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
          <filter id="glowPink" x="-120%" y="-120%" width="340%" height="340%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#FF4D8D" floodOpacity="0.35"/>
          </filter>
          <filter id="glowPurple" x="-120%" y="-120%" width="340%" height="340%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#7C5CFC" floodOpacity="0.32"/>
          </filter>
          <filter id="glowOrange" x="-120%" y="-120%" width="340%" height="340%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#FF6A3D" floodOpacity="0.35"/>
          </filter>
          <filter id="glowCoral" x="-120%" y="-120%" width="340%" height="340%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#FF5A5F" floodOpacity="0.35"/>
          </filter>

          <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3D77" />
            <stop offset="100%" stopColor="#FF9466" />
          </linearGradient>
          <linearGradient id="searchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6C5CE7" />
            <stop offset="100%" stopColor="#B19CFF" />
          </linearGradient>
          <linearGradient id="gmarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A1F" />
            <stop offset="100%" stopColor="#FF9466" />
          </linearGradient>
          {/* userSpaceOnUse + explicit coords -- default objectBoundingBox
              produces an invisible gradient on thin tall line paths in some renderers */}
          <linearGradient id="waveGrad" gradientUnits="userSpaceOnUse" x1="451" y1="333" x2="503" y2="375">
            <stop offset="0%" stopColor="#FF5A5F" />
            <stop offset="100%" stopColor="#FF9466" />
          </linearGradient>

          <linearGradient id="cardSheenPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFE3EC" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="cardSheenOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFE7D8" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="cardSheenPurple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EEE8FF" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="cardSheenCoral" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFE0DD" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        {/* ---- scattered background texture dots ---- */}
        <g fill="#FF5A5F">
          <circle cx="40" cy="60" r="2" opacity="0.3"/>
          <circle cx="430" cy="90" r="2.2" opacity="0.28"/>
          <circle cx="60" cy="180" r="1.8" opacity="0.25"/>
          <circle cx="410" cy="210" r="2.4" opacity="0.3"/>
          <circle cx="250" cy="30" r="1.8" opacity="0.26"/>
          <circle cx="270" cy="340" r="2.2" opacity="0.25"/>
          <circle cx="380" cy="360" r="2" opacity="0.24"/>
          <circle cx="30" cy="300" r="1.8" opacity="0.22"/>
          <circle cx="160" cy="30" r="1.6" opacity="0.22"/>
          <circle cx="440" cy="320" r="2" opacity="0.26"/>
          <circle cx="90" cy="380" r="1.8" opacity="0.22"/>
          <circle cx="200" cy="385" r="2" opacity="0.24"/>
          <circle cx="350" cy="140" r="1.8" opacity="0.22"/>
          <circle cx="130" cy="150" r="1.6" opacity="0.2"/>
          <circle cx="440" cy="40" r="1.8" opacity="0.28"/>
          <circle cx="18" cy="180" r="1.8" opacity="0.24"/>
        </g>
        <circle cx="75" cy="200" r="5" fill="#FF5A5F" opacity="0.45"/>
        <circle cx="395" cy="40" r="4.5" fill="#FF6A3D" opacity="0.4"/>
        <circle cx="400" cy="330" r="4" fill="#7C5CFC" opacity="0.35"/>
        <circle cx="220" cy="180" r="3.5" fill="#FF5A5F" opacity="0.3"/>
        <circle cx="300" cy="30" r="3" fill="#FF6A3D" opacity="0.32"/>
        <circle cx="60" cy="340" r="3" fill="#7C5CFC" opacity="0.3"/>

        {/* ---- curved dotted connector lines -- web linking cards + accent dots ---- */}
        <g stroke="#FF9E8C" strokeWidth="1.3" strokeDasharray="2.5 5" fill="none" opacity="0.6">
          <path d="M140,110 Q240,40 340,70" />
          <path d="M140,110 Q80,180 110,260" />
          <path d="M110,260 Q210,310 330,250" />
          <path d="M330,250 Q400,160 340,70" />
          <path d="M340,70 Q370,50 395,40" />
          <path d="M140,110 Q100,150 75,200" />
          <path d="M110,260 Q80,300 60,340" />
          <path d="M330,250 Q370,290 400,330" />
          <path d="M340,70 Q320,45 300,30" />
        </g>

        {/* Card: sparkle (pink glass) -- center (140,110), scale 1.05 */}
        <g filter="url(#glowPink)" transform="translate(-70,-147.25) scale(1.05) rotate(-8 200 245)">
          <rect x="156" y="201" width="88" height="88" rx="22" fill="url(#cardSheenPink)" stroke="#FF5A5F" strokeOpacity="0.2" strokeWidth="1"/>
          <rect x="156" y="201" width="88" height="40" rx="22" fill="#ffffff" opacity="0.55"/>
          <path d="M200 221 L208 239 L226 247 L208 255 L200 273 L192 255 L174 247 L192 239 Z" fill="url(#sparkleGrad)"/>
          <path d="M224 224 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5-5.5 -5.5-2.5 5.5-2.5z" fill="url(#sparkleGrad)" opacity="0.85"/>
        </g>

        {/* Card: sunburst "G" mark (orange glass) -- center (340,70), scale 1.05 */}
        <g filter="url(#glowOrange)" transform="translate(-161.9,-92.75) scale(1.05) rotate(7 478 155)">
          <rect x="434" y="111" width="88" height="88" rx="22" fill="url(#cardSheenOrange)" stroke="#FF6A3D" strokeOpacity="0.2" strokeWidth="1"/>
          <rect x="434" y="111" width="88" height="40" rx="22" fill="#ffffff" opacity="0.55"/>
          <circle cx="478" cy="155" r="20" fill="none" stroke="url(#gmarkGrad)" strokeWidth="1.8" strokeDasharray="2.6 3.4"/>
          <circle cx="478" cy="155" r="13" fill="none" stroke="url(#gmarkGrad)" strokeWidth="2.6"/>
          <text x="478" y="161" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FF5A1F" fontFamily="Inter, sans-serif">G</text>
          <circle cx="494" cy="143" r="1.8" fill="#FF6A3D"/>
        </g>

        {/* Card: search (purple glass) -- center (110,260), scale 1.05 */}
        <g filter="url(#glowPurple)" transform="translate(-158.8,-135.85) scale(1.05) rotate(-5 256 377)">
          <rect x="212" y="333" width="88" height="88" rx="22" fill="url(#cardSheenPurple)" stroke="#7C5CFC" strokeOpacity="0.2" strokeWidth="1"/>
          <rect x="212" y="333" width="88" height="40" rx="22" fill="#ffffff" opacity="0.55"/>
          <circle cx="251" cy="372" r="15" fill="none" stroke="url(#searchGrad)" strokeWidth="3.8"/>
          <line x1="262" y1="383" x2="276" y2="397" stroke="url(#searchGrad)" strokeWidth="3.8" strokeLinecap="round"/>
        </g>

        {/* Card: soundwave (coral glass) -- center (330,250), scale 1.05.
            Each bar's stroke is set directly (not inherited from a group) -- see waveGrad note above. */}
        <g filter="url(#glowCoral)" transform="translate(-171.9,-124.85) scale(1.05) rotate(6 478 357)">
          <rect x="434" y="313" width="88" height="88" rx="22" fill="url(#cardSheenCoral)" stroke="#FF5A5F" strokeOpacity="0.2" strokeWidth="1"/>
          <rect x="434" y="313" width="88" height="40" rx="22" fill="#ffffff" opacity="0.55"/>
          <circle cx="451" cy="357" r="2" fill="url(#waveGrad)"/>
          <path d="M464 369v-24" stroke="url(#waveGrad)" strokeWidth="3.6" strokeLinecap="round" fill="none"/>
          <path d="M477 375v-36" stroke="url(#waveGrad)" strokeWidth="3.6" strokeLinecap="round" fill="none"/>
          <path d="M490 365v-16" stroke="url(#waveGrad)" strokeWidth="3.6" strokeLinecap="round" fill="none"/>
          <path d="M503 371v-28" stroke="url(#waveGrad)" strokeWidth="3.6" strokeLinecap="round" fill="none"/>
        </g>
      </svg>
    </div>
  );
}

export default function StartupsHero({ allStartups }: { allStartups: Startup[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const suggestions = query.trim().length >= 1
    ? allStartups
        .filter(s =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.category.toLowerCase().includes(query.toLowerCase()) ||
          s.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
          s.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
        )
        .slice(0, 6)
    : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setShowDropdown(false);
    router.push(`/startups/all?q=${encodeURIComponent(q)}`);
  }
  
  return (
    <section
  className="relative overflow-visible px-4 pt-6 pb-4 sm:px-6 sm:pt-7 lg:px-12 lg:pt-8 lg:pb-5"
      style={{
        background:
          "radial-gradient(ellipse 620px 460px at 82% 8%, rgba(255,178,153,0.22) 0%, rgba(255,178,153,0) 70%), " +
          "radial-gradient(ellipse 560px 480px at 64% 46%, rgba(255,90,95,0.10) 0%, rgba(255,90,95,0) 70%), " +
          "radial-gradient(ellipse 480px 380px at 28% 90%, rgba(201,182,255,0.15) 0%, rgba(201,182,255,0) 70%)",
      }}
    >
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-2">
        <div className="shrink-0 w-full" style={{ maxWidth: 800 }}>
          {/* Eyebrow pill */}
          <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mb-4 sm:mb-5"
          style={{ background: "#FFE7ED", color: "#FF385C" }}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#FF385C" }} />
          AI COMPANIES
        </div>

          {/* Headline — line breaks only enforced from lg up, where the fixed
              two-column layout needs them; below lg it wraps naturally. */}
          <h1
            className="font-bold text-[#0F172A] tracking-[-0.04em] mb-3 sm:mb-4 text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.1] lg:leading-[1.06]"
            style={{ maxWidth: 430 }}
          >
            <span className="lg:hidden">Discover the world&apos;s most innovative AI companies</span>
            <span className="hidden lg:inline">Discover the world&apos;s<br />most innovative<br />AI companies</span>
          </h1>

          {/* Subtext */}
          <p className="text-[14px] sm:text-[15px] text-[#6B7280] mb-6 sm:mb-7 leading-[24px] sm:leading-[28px] font-normal" style={{ maxWidth: 460 }}>
            Explore AI startups, unicorns, frontier labs, and emerging companies
            shaping the future of artificial intelligence.
          </p>

          {/* Search bar */}
          {/* Search bar */}
          <div ref={wrapperRef} className="relative mb-4 sm:mb-5 w-full" style={{ maxWidth: 480 }}>
            <form
              onSubmit={handleSearch}
              className="flex items-center bg-white rounded-full pl-4 pr-1.5 py-1.5 sm:pl-5 w-full"
              style={{ border: "1px solid #EBEBEB", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mr-2 sm:mr-3">
                <circle cx="11" cy="11" r="7" stroke="#9B9B9B" strokeWidth="2"/>
                <path d="M21 21l-4.3-4.3" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setShowDropdown(true); }}
                onFocus={() => setShowDropdown(true)}
                placeholder="Search companies, founders, investors..."
                className="flex-1 text-[13px] text-[#222222] placeholder-[#9B9B9B] bg-transparent outline-none min-w-0"
                suppressHydrationWarning
              />
              {query && (
                <button
                  type="button"
                  onClick={() => { setQuery(""); setShowDropdown(false); }}
                  className="shrink-0 mr-1 text-[#9CA3AF] hover:text-[#484848] transition-colors"
                  suppressHydrationWarning
                >
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
              <button
                type="submit"
                aria-label="Search"
                className="shrink-0 flex items-center justify-center rounded-full transition-opacity hover:opacity-90 w-[30px] h-[30px] sm:w-[34px] sm:h-[34px]"
                style={{ background: "#FF5A5F" }}
                suppressHydrationWarning
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2.2"/>
                  <path d="M21 21l-4.3-4.3" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              </button>
            </form>

            {/* Dropdown */}
            {showDropdown && suggestions.length > 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 z-50 bg-white rounded-2xl border border-[#EBEBEB] shadow-xl overflow-hidden">
                {suggestions.map(s => (
                  <Link
                    key={s.id}
                    href={`/startups/${s.slug}`}
                    onClick={() => { setShowDropdown(false); setQuery(""); }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[#F7F7F7] transition-colors"
                  >
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${s.website}&sz=64`}
                      alt={s.name}
                      width={28}
                      height={28}
                      className="rounded-lg object-contain shrink-0"
                      style={{ background: s.logoBg }}
                      onError={(e) => {
                        const el = e.currentTarget as HTMLImageElement;
                        el.style.display = "none";
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-[#222] truncate">{s.name}</p>
                      <p className="text-[11px] text-[#9CA3AF] truncate">{s.category}</p>
                    </div>
                    <svg width="12" height="12" fill="none" stroke="#C0C0C0" strokeWidth="2" viewBox="0 0 24 24">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </Link>
                ))}
                <button
                  type="button"
                  onMouseDown={(e) => { e.preventDefault(); handleSearch(e as any); }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border-t border-[#F0F0F0] text-[12.5px] font-semibold text-[#FF5A5F] hover:bg-[#FFF5F5] transition-colors"
                >
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                  Search all results for &ldquo;{query}&rdquo;
                </button>
              </div>
            )}
          </div>

          {/* Category pills -- single row, slightly bigger than before */}
          <div className="flex flex-wrap items-center gap-1.5">
            {HERO_CATEGORY_PILLS.map((p) => (
             <a 
                key={p.id}
                href={`/startups/category/${p.id}`}
                className="flex items-center gap-1.5 px-3 py-[6px] sm:px-3.5 sm:py-[7px] rounded-full text-[12px] sm:text-[12.5px] font-medium bg-white hover:border-[#D9D9D9] transition-colors whitespace-nowrap"
                style={{ border: "1px solid #EBEBEB", color: "#484848" }}
              >
                <PillIcon icon={p.icon} />
                {p.label}
              </a>
            ))}
            <a href="/startups/all"
              className="flex items-center gap-1 px-3 py-[6px] sm:px-3.5 sm:py-[7px] rounded-full text-[12px] sm:text-[12.5px] font-medium bg-white hover:border-[#D9D9D9] transition-colors whitespace-nowrap"
              style={{ border: "1px solid #EBEBEB", color: "#484848" }}
            >
              More
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#717171" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Illustration column */}
        <div className="relative hidden lg:block shrink-0 pointer-events-none" style={{ width: 480, height: 420, marginLeft: -60 }}>
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}