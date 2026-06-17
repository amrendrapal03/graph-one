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


const PRODUCT_CARD_ARTS = [
  /* 0 — ChatGPT */
  <svg key="chatgpt" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f0"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f0s"><feGaussianBlur stdDeviation="12"/></filter>
      <linearGradient id="cg-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C8F5EB"/>
        <stop offset="100%" stopColor="#E8FBF6"/>
      </linearGradient>
      <linearGradient id="fade0" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#cg-base)"/>
    <ellipse cx="20" cy="15" rx="180" ry="120" fill="#A7F3D0" fillOpacity="0.45" filter="url(#f0)"/>
    <ellipse cx="260" cy="95" rx="140" ry="100" fill="#D1FAE5" fillOpacity="0.4" filter="url(#f0)"/>
    <ellipse cx="10" cy="8" rx="100" ry="70" fill="white" fillOpacity="0.55" filter="url(#f0s)"/>
    <ellipse cx="150" cy="55" rx="160" ry="80" fill="white" fillOpacity="0.12" filter="url(#f0)"/>
    <rect width="300" height="110" fill="url(#fade0)"/>
  </svg>,

  /* 1 — Claude 3.5 */
  <svg key="claude" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f1"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f1s"><feGaussianBlur stdDeviation="11"/></filter>
      <linearGradient id="fade1" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#FFFCF8"/>
    <ellipse cx="310" cy="-15" rx="170" ry="130" fill="#FDBA74" fillOpacity="0.65" filter="url(#f1)"/>
    <ellipse cx="270" cy="10" rx="120" ry="90" fill="#FCA57A" fillOpacity="0.45" filter="url(#f1)"/>
    <ellipse cx="230" cy="55" rx="100" ry="80" fill="#FEE2C8" fillOpacity="0.4" filter="url(#f1)"/>
    <ellipse cx="30" cy="90" rx="130" ry="80" fill="white" fillOpacity="0.7" filter="url(#f1s)"/>
    <ellipse cx="60" cy="20" rx="80" ry="60" fill="white" fillOpacity="0.4" filter="url(#f1s)"/>
    <rect width="300" height="110" fill="url(#fade1)"/>
  </svg>,

  /* 2 — Midjourney: near-white cool grey-blue */
  <svg key="midjourney" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f3"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f3s"><feGaussianBlur stdDeviation="12"/></filter>
      <linearGradient id="fade2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#EEF5FF"/>
    <ellipse cx="50" cy="20" rx="200" ry="130" fill="#BFDBFE" fillOpacity="0.38" filter="url(#f3)"/>
    <ellipse cx="250" cy="90" rx="160" ry="110" fill="#BAE6FD" fillOpacity="0.3" filter="url(#f3)"/>
    <ellipse cx="160" cy="0" rx="130" ry="80" fill="#DBEAFE" fillOpacity="0.35" filter="url(#f3)"/>
    {/* Bright white highlights — these are what creates the "lighter areas" */}
    <ellipse cx="20" cy="10" rx="90" ry="55" fill="white" fillOpacity="0.6" filter="url(#f3s)"/>
    <ellipse cx="260" cy="30" rx="80" ry="50" fill="white" fillOpacity="0.4" filter="url(#f3s)"/>
    <ellipse cx="150" cy="60" rx="150" ry="60" fill="white" fillOpacity="0.2" filter="url(#f3)"/>
    <rect width="300" height="110" fill="url(#fade2)"/>
  </svg>,

  /* 3 — Gemini 1.5 Pro: 4-corner pastel holographic */
  <svg key="gemini" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f3g"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="f3gs"><feGaussianBlur stdDeviation="13"/></filter>
      <linearGradient id="fade3" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#FDFAFF"/>
    <ellipse cx="-30" cy="-20" rx="210" ry="140" fill="#B8AAFF" fillOpacity="0.5" filter="url(#f3g)"/>
    <ellipse cx="330" cy="-20" rx="210" ry="140" fill="#FFB0C8" fillOpacity="0.45" filter="url(#f3g)"/>
    <ellipse cx="-20" cy="130" rx="200" ry="130" fill="#C8E87A" fillOpacity="0.38" filter="url(#f3g)"/>
    <ellipse cx="330" cy="130" rx="200" ry="130" fill="#FFB885" fillOpacity="0.35" filter="url(#f3g)"/>
    <ellipse cx="150" cy="55" rx="140" ry="80" fill="white" fillOpacity="0.58" filter="url(#f3gs)"/>
    <ellipse cx="150" cy="55" rx="80" ry="45" fill="white" fillOpacity="0.4" filter="url(#f3gs)"/>
    <rect width="300" height="110" fill="url(#fade3)"/>
  </svg>,

  /* 4 — Sora: blush pink, soft orb top-right */
  <svg key="sora" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f4"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f4s"><feGaussianBlur stdDeviation="11"/></filter>
      <radialGradient id="f4orb" cx="45%" cy="38%" r="55%">
        <stop offset="0%" stopColor="white" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#FF8FAB" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="fade4" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#FFF8FA"/>
    <ellipse cx="290" cy="0" rx="160" ry="120" fill="#FDA4AF" fillOpacity="0.38" filter="url(#f4)"/>
    <ellipse cx="240" cy="30" rx="120" ry="90" fill="#FECDD3" fillOpacity="0.45" filter="url(#f4)"/>
    <circle cx="255" cy="22" r="55" fill="url(#f4orb)"/>
    <circle cx="262" cy="16" r="30" fill="white" fillOpacity="0.45" filter="url(#f4s)"/>
    <ellipse cx="30" cy="85" rx="120" ry="70" fill="white" fillOpacity="0.55" filter="url(#f4s)"/>
    <rect width="300" height="110" fill="url(#fade4)"/>
  </svg>,

  /* 5 — DALL·E 3: mint, pale glass sphere */
  <svg key="dalle" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f5"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f5s"><feGaussianBlur stdDeviation="10"/></filter>
      <radialGradient id="f5sphere" cx="32%" cy="28%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1"/>
        <stop offset="18%" stopColor="#ECFDF5" stopOpacity="0.95"/>
        <stop offset="45%" stopColor="#86EFAC" stopOpacity="0.85"/>
        <stop offset="78%" stopColor="#4ADE80" stopOpacity="0.7"/>
        <stop offset="100%" stopColor="#22C55E" stopOpacity="0.6"/>
      </radialGradient>
      <linearGradient id="fade5" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#F0FFF8"/>
    <ellipse cx="30" cy="30" rx="190" ry="130" fill="#6EE7B7" fillOpacity="0.18" filter="url(#f5)"/>
    <ellipse cx="100" cy="90" rx="160" ry="100" fill="#A7F3D0" fillOpacity="0.2" filter="url(#f5)"/>
    <ellipse cx="10" cy="5" rx="100" ry="60" fill="white" fillOpacity="0.55" filter="url(#f5s)"/>
    <ellipse cx="160" cy="40" rx="140" ry="60" fill="white" fillOpacity="0.15" filter="url(#f5)"/>
    <circle cx="228" cy="82" r="30" fill="url(#f5sphere)"/>
    <circle cx="228" cy="82" r="30" fill="#86EFAC" fillOpacity="0.15" filter="url(#f5s)"/>
    <ellipse cx="218" cy="70" rx="13" ry="10" fill="white" fillOpacity="0.92"/>
    <ellipse cx="221" cy="72" rx="6" ry="5" fill="white"/>
    <ellipse cx="234" cy="96" rx="6" ry="3" fill="white" fillOpacity="0.35"/>
    <rect width="300" height="110" fill="url(#fade5)"/>
  </svg>,

  /* 6 — GitHub Copilot: periwinkle blue */
  <svg key="copilot" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f6"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="f6s"><feGaussianBlur stdDeviation="9"/></filter>
      <linearGradient id="gh-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E2EAFF"/>
        <stop offset="100%" stopColor="#D4DFFF"/>
      </linearGradient>
      <linearGradient id="fade6" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#gh-base)"/>
    <ellipse cx="-10" cy="90" rx="200" ry="130" fill="#93AEFF" fillOpacity="0.42" filter="url(#f6)"/>
    <ellipse cx="120" cy="-15" rx="180" ry="100" fill="#A5B4FC" fillOpacity="0.35" filter="url(#f6)"/>
    <ellipse cx="290" cy="50" rx="150" ry="100" fill="#818CF8" fillOpacity="0.22" filter="url(#f6)"/>
    <ellipse cx="100" cy="15" rx="160" ry="70" fill="white" fillOpacity="0.48" filter="url(#f6s)"/>
    <ellipse cx="0" cy="0" rx="90" ry="55" fill="white" fillOpacity="0.42" filter="url(#f6s)"/>
    <rect width="300" height="110" fill="url(#fade6)"/>
  </svg>,

  /* 7 — ElevenLabs: light peach, subtle waveform */
  <svg key="elevenlabs" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f7"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f7s"><feGaussianBlur stdDeviation="10"/></filter>
      <linearGradient id="fade7" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#FFF8F2"/>
    <ellipse cx="150" cy="55" rx="210" ry="100" fill="#FDBA74" fillOpacity="0.2" filter="url(#f7)"/>
    <ellipse cx="20" cy="20" rx="130" ry="90" fill="#FED7AA" fillOpacity="0.18" filter="url(#f7)"/>
    <ellipse cx="280" cy="85" rx="120" ry="80" fill="#FCA5A5" fillOpacity="0.12" filter="url(#f7)"/>
    <ellipse cx="150" cy="55" rx="180" ry="80" fill="white" fillOpacity="0.45" filter="url(#f7s)"/>
    {([
      [10,10],[22,17],[34,28],[46,40],[58,52],[70,44],[82,60],[94,50],
      [106,66],[118,56],[130,72],[142,62],[154,76],[166,63],[178,72],
      [190,58],[202,48],[214,38],[226,30],[238,22],[250,17],[262,13],[274,10],[286,8]
    ] as [number,number][]).map(([x, h], idx) => (
      <rect key={idx} x={x} y={(110 - h) / 2} width="5" height={h} rx="2.5"
        fill="#FDBA74" fillOpacity={Number((0.14 + Math.sin(idx * 0.9) * 0.04).toFixed(3))}/>
    ))}
    <rect width="300" height="110" fill="url(#fade7)"/>
  </svg>,

  /* 8 — Runway Gen-3: soft uniform lavender */
  <svg key="runway" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f8"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f8s"><feGaussianBlur stdDeviation="11"/></filter>
      <linearGradient id="rw-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EDE8FF"/>
        <stop offset="100%" stopColor="#E2DAFF"/>
      </linearGradient>
      <linearGradient id="fade8" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#rw-base)"/>
    <ellipse cx="50" cy="20" rx="220" ry="140" fill="#C4B5FD" fillOpacity="0.38" filter="url(#f8)"/>
    <ellipse cx="280" cy="100" rx="190" ry="130" fill="#BBA8FC" fillOpacity="0.32" filter="url(#f8)"/>
    <ellipse cx="160" cy="55" rx="170" ry="100" fill="#D8D0FF" fillOpacity="0.3" filter="url(#f8)"/>
    <ellipse cx="50" cy="20" rx="130" ry="75" fill="white" fillOpacity="0.42" filter="url(#f8s)"/>
    <ellipse cx="0" cy="0" rx="80" ry="50" fill="white" fillOpacity="0.38" filter="url(#f8s)"/>
    <rect width="300" height="110" fill="url(#fade8)"/>
  </svg>,

  /* 9 — Perplexity AI: medium teal-cyan */
  <svg key="perplexity" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f9"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="f9s"><feGaussianBlur stdDeviation="10"/></filter>
      <linearGradient id="px-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D8F5F8"/>
        <stop offset="100%" stopColor="#C2EEF2"/>
      </linearGradient>
      <linearGradient id="fade9" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/>
        <stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#px-base)"/>
    <ellipse cx="50" cy="-10" rx="220" ry="120" fill="#67E8F9" fillOpacity="0.42" filter="url(#f9)"/>
    <ellipse cx="200" cy="110" rx="200" ry="110" fill="#5EEAD4" fillOpacity="0.38" filter="url(#f9)"/>
    <ellipse cx="-10" cy="50" rx="170" ry="100" fill="#A5F3FC" fillOpacity="0.35" filter="url(#f9)"/>
    <ellipse cx="290" cy="40" rx="140" ry="90" fill="#22D3EE" fillOpacity="0.22" filter="url(#f9)"/>
    <ellipse cx="40" cy="20" rx="110" ry="65" fill="white" fillOpacity="0.42" filter="url(#f9s)"/>
    <ellipse cx="0" cy="0" rx="70" ry="45" fill="white" fillOpacity="0.38" filter="url(#f9s)"/>
    <rect width="300" height="110" fill="url(#fade9)"/>
  </svg>,
];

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
  const [activeFilter, setActiveFilter] = useState("All");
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
min-h-[380px]
md:min-h-[440px]
lg:min-h-[520px]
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
    border: "1px solid rgba(255,90,95,.18)",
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
    mt-4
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
  border: `1px solid ${statColors[i]}40`,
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

{/* ══ HOTTEST AI PRODUCTS ══ */}
<section className="mb-12">
  {/* Header — stacks on mobile, side-by-side from sm up */}
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-2">
    <div>
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold mb-2 tracking-wide"
        style={{ background: "rgba(239,68,68,0.08)", color: "#EF4444" }}>
        🔥 HOT
      </div>
      <h2 className="text-[clamp(24px,3.5vw,40px)] font-black text-[#0A0A0A] leading-tight tracking-tight">Hottest AI Products</h2>
      <p className="text-[13px] sm:text-[14px] text-[#9CA3AF] mt-1.5 max-w-md">Explore the most popular and game-changing AI products across top companies and categories.</p>
    </div>
    <Link href="/products"
      className="self-start sm:self-auto flex-shrink-0 text-[13px] font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border-2 hover:bg-red-50 transition-all sm:mt-1"
      style={{ color: "#FF5A5F", borderColor: "#FF5A5F" }}>
      View all products →
    </Link>
  </div>

  {/* Category filter pills — horizontal scroll on mobile, drives the grid below */}
  <div className="flex items-center gap-2 mb-6 mt-5 overflow-x-auto no-scrollbar pb-1">
    {[
      { label: "All", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg> },
      { label: "Chat", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
      { label: "Code", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
      { label: "Image", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> },
      { label: "Video", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg> },
      { label: "Voice", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg> },
      { label: "Multimodal", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg> },
      { label: "Search", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> },
    ].map(({ label, icon }) => {
      const active = activeFilter === label;
      return (
        <button
          suppressHydrationWarning
          key={label}
          onClick={() => setActiveFilter(label)}
          className="flex-shrink-0 flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[13px] font-semibold border transition-all whitespace-nowrap"
          style={active
            ? { background: "rgba(255,90,95,0.07)", color: "#FF5A5F", borderColor: "#FF5A5F", borderWidth: "1.5px" }
            : { background: "white", color: "#484848", borderColor: "#E5E7EB", borderWidth: "1px" }}
        >
          {icon}{label}
        </button>
      );
    })}
  </div>

  {/* Grid — filtered by activeFilter, responsive columns/gaps/card sizing */}
  {(() => {
    const filtered = activeFilter === "All"
      ? TOP_PRODUCTS
      : TOP_PRODUCTS.filter(p => p.category === activeFilter);

    if (filtered.length === 0) {
      return (
        <div className="py-12 sm:py-16 text-center rounded-2xl border border-dashed border-[#E5E7EB] mb-1">
          <p className="text-[14px] font-semibold text-[#6B7280]">No {activeFilter} products yet</p>
          <p className="text-[12px] text-[#9CA3AF] mt-1">Check back soon, or explore another category.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
        {filtered.slice(0, 10).map((p) => {
          const i = TOP_PRODUCTS.findIndex(tp => tp.id === p.id);
          return (
            <Link key={p.id} href={`/startups/${p.companySlug}`}
              className="rounded-2xl border bg-white hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col group"
              style={{ borderColor: "#F0F0F0" }}>

              {/* Art header — shorter on mobile, logo scales and shifts inward to match */}
              <div className="relative w-full overflow-hidden flex-shrink-0" style={{ height: 100 }}>
                {PRODUCT_CARD_ARTS[i]}

                <div
                  className="absolute left-[18px] top-[25px] z-10 w-18 h-18 rounded-xl bg-white border border-gray-100 shadow-md flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={`https://www.google.com/s2/favicons?sz=128&domain=${p.website}`}
                    alt={p.name}
                    width={60}
                    height={60}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>

              {/* Info — starts fresh below the art, no negative margin needed */}
              <div className="px-3 sm:px-3.5 pt-3 pb-3.5 sm:pb-4 flex flex-col flex-1 min-w-0">
                <p className="text-[13px] sm:text-[14px] font-bold text-[#111] leading-tight truncate">{p.name}</p>
                <p className="text-[10.5px] sm:text-[11px] text-[#9CA3AF] mt-0.5 mb-2 truncate">{p.company}</p>
                <p className="text-[11.5px] sm:text-[12px] text-[#6B7280] leading-relaxed line-clamp-3 flex-1">{p.description}</p>
                <div className="mt-3">
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: `${p.categoryColor}18`, color: p.categoryColor }}>
                    {p.category}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    );
  })()}

  {/* CTA bar — stacks on mobile, link no longer hidden */}
  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-2xl border border-[#EBEBEB] bg-[#FAFAFA]">
    <div className="flex items-center gap-3 min-w-0">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#FF5A5F" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5z" fill="white"/>
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2"/>
        </svg>
      </div>
      <div className="min-w-0">
        <p className="text-[13px] font-bold text-[#111]">Stay ahead of the curve</p>
        <p className="text-[11px] text-[#9CA3AF]">Discover new AI products daily and never miss what&apos;s next.</p>
      </div>
    </div>
    <Link href="/products" className="flex-shrink-0 text-[13px] font-semibold hover:underline self-start sm:self-auto" style={{ color: "#FF5A5F" }}>
      Explore new products →
    </Link>
  </div>
</section>

{/* ══════════════════════════════════════════════════
              TOP INVESTORS — pixel-perfect match to screenshot
          ══════════════════════════════════════════════════ */}
<section className="mb-12">        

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
  {[
    {
      icon: (
        <svg width="18" height="18" fill="none" stroke="#FF5A5F" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      value: "2,341", label: "Active Investors", growth: "↑ 12% vs last 30 days",
    },
    {
      icon: (
        <svg width="18" height="18" fill="none" stroke="#FF5A5F" strokeWidth="1.8" viewBox="0 0 24 24">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
      value: "$48.7B", label: "Capital Deployed", growth: "↑ 18% vs last 30 days",
    },
    {
      icon: (
        <svg width="18" height="18" fill="none" stroke="#FF5A5F" strokeWidth="1.8" viewBox="0 0 24 24">
          <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/>
          <polyline points="16,7 22,7 22,13"/>
        </svg>
      ),
      value: "1,284", label: "AI Companies Backed", growth: "↑ 15% vs last 30 days",
    },
    {
      icon: (
        <svg width="18" height="18" fill="none" stroke="#FF5A5F" strokeWidth="1.8" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
      value: "45", label: "Countries Represented", growth: "",
    },
    {
      icon: (
        <svg width="18" height="18" fill="none" stroke="#FF5A5F" strokeWidth="1.8" viewBox="0 0 24 24">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ),
      value: "28", label: "Global Unicorns Backed", growth: "",
    },
  ].map((stat, i) => (
    <div key={stat.label}
      className="flex items-center gap-3 flex-1 min-w-[140px]"
      style={{
        padding: "16px 20px",
        borderLeft: i === 0 ? "none" : "1px solid #F0F0F0",
      }}>
      {/* Icon circle */}
      <div className="flex-shrink-0 rounded-xl flex items-center justify-center"
        style={{ width: 38, height: 38, background: "rgba(255,90,95,0.08)" }}>
        {stat.icon}
      </div>
      {/* Text */}
      <div className="flex flex-col">
        <p className="font-black text-[#111] leading-none" style={{ fontSize: 20 }}>{stat.value}</p>
        <p className="leading-tight mt-[3px]" style={{ fontSize: 10, color: "#9CA3AF" }}>{stat.label}</p>
        {stat.growth && (
          <p className="font-semibold mt-[3px]" style={{ fontSize: 9.5, color: "#FF5A5F" }}>{stat.growth}</p>
        )}
      </div>
    </div>
  ))}
</div>

{/* Filter pills — interactive */}
{(() => {
  const FILTERS = ["All Investors", "VC Firms", "Angel Investors", "Corporate VCs", "Accelerators", "Family Offices"];
  const [activeFilter, setActiveFilter] = useState("All Investors");

  const INVESTOR_TYPE_MAP: Record<string, string[]> = {
    "All Investors":  ["VC Firm", "Accelerator", "Angel"],
    "VC Firms":       ["VC Firm"],
    "Angel Investors":["Angel"],
    "Corporate VCs":  ["Corporate VC"],
    "Accelerators":   ["Accelerator"],
    "Family Offices": ["Family Office"],
  };

  return (
    <>
      {/* Pills */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto no-scrollbar pb-1">
        {FILTERS.map((f) => (
          <button
            suppressHydrationWarning
            key={f}
            onClick={() => setActiveFilter(f)}
            className="flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold border transition-all"
            style={
              activeFilter === f
                ? { background: "#FF5A5F", color: "white", borderColor: "#FF5A5F" }
                : { background: "white", color: "#484848", borderColor: "#EBEBEB" }
            }>
            {f}
          </button>
        ))}
      </div>

      {/* Investor cards — filtered */}
      <div className="relative group mb-5">
        <div className="flex gap-[12px] overflow-x-auto no-scrollbar pb-2">
          {(() => {
            const INVESTOR_CARDS = [
              {
                id: "sequoia", name: "Sequoia Capital", type: "VC Firm",
                investments: 156, deployed: "$18B+",
                topGradient: "linear-gradient(145deg, #052E16 0%, #14532D 60%, #083B20 100%)",
                pattern: (id: string) => (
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
                portfolio: [
                  { name: "OpenAI", domain: "openai.com" }, { name: "Stripe", domain: "stripe.com" },
                  { name: "NVIDIA", domain: "nvidia.com" }, { name: "Discord", domain: "discord.com" },
                ],
              },
              {
                id: "a16z", name: "Andreessen Horowitz", type: "VC Firm",
                investments: 212, deployed: "$7.2B+",
                topGradient: "linear-gradient(145deg, #050D1A 0%, #0F2444 60%, #071530 100%)",
                pattern: (id: string) => (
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
                portfolio: [
                  { name: "Anthropic", domain: "anthropic.com" }, { name: "Airbnb", domain: "airbnb.com" },
                  { name: "Notion", domain: "notion.so" }, { name: "Pinterest", domain: "pinterest.com" },
                ],
              },
              {
                id: "yc", name: "Y Combinator", type: "Accelerator",
                investments: 4812, deployed: "$8B+",
                topGradient: "linear-gradient(145deg, #7C2500 0%, #C43D00 50%, #E55A00 100%)",
                pattern: (id: string) => (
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
                portfolio: [
                  { name: "OpenAI", domain: "openai.com" }, { name: "GitHub", domain: "github.com" },
                  { name: "Brex", domain: "brex.com" }, { name: "Rippling", domain: "rippling.com" },
                ],
              },
              {
                id: "gv", name: "Google Ventures", type: "VC Firm",
                investments: 87, deployed: "$3.6B+",
                topGradient: "linear-gradient(145deg, #040810 0%, #0D1E36 55%, #081526 100%)",
                pattern: (id: string) => (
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
                portfolio: [
                  { name: "Waymo", domain: "waymo.com" }, { name: "Character.AI", domain: "character.ai" },
                  { name: "Figma", domain: "figma.com" }, { name: "Looker", domain: "looker.com" },
                ],
              },
              {
                id: "tiger", name: "Tiger Global", type: "VC Firm",
                investments: 98, deployed: "$6B+",
                topGradient: "linear-gradient(145deg, #100D00 0%, #2A2000 55%, #1A1500 100%)",
                pattern: (id: string) => (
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
                portfolio: [
                  { name: "Coinbase", domain: "coinbase.com" }, { name: "Discord", domain: "discord.com" },
                  { name: "Klarna", domain: "klarna.com" }, { name: "Databricks", domain: "databricks.com" },
                ],
              },
              {
                id: "lightspeed", name: "Lightspeed VP", type: "VC Firm",
                investments: 112, deployed: "$9B+",
                topGradient: "linear-gradient(145deg, #0F0100 0%, #3D0800 55%, #1F0400 100%)",
                pattern: (id: string) => (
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
                portfolio: [
                  { name: "Snapchat", domain: "snapchat.com" }, { name: "Affirm", domain: "affirm.com" },
                  { name: "Epic Games", domain: "epicgames.com" }, { name: "Abridge", domain: "abridge.com" },
                ],
              },
            ];

            const allowedTypes = INVESTOR_TYPE_MAP[activeFilter];
            const filtered = allowedTypes.includes("VC Firm") && allowedTypes.includes("Accelerator") && allowedTypes.includes("Angel")
              ? INVESTOR_CARDS
              : INVESTOR_CARDS.filter(c => allowedTypes.includes(c.type));

            if (filtered.length === 0) {
              return (
                <div className="flex items-center justify-center w-full py-16">
                  <p className="text-[13px]" style={{ color: "#9CA3AF" }}>No investors found for this category.</p>
                </div>
              );
            }

            return filtered.map((inv) => (
              <div key={inv.id}
                className="flex-shrink-0 flex flex-col overflow-hidden hover:scale-[1.015] transition-all duration-200 cursor-pointer w-[210px] sm:w-[224px] lg:w-[clamp(200px,calc((100vw-250px-48px)/5),236px)]"
                style={{ borderRadius: 16, border: "1px solid #E2E2E2", background: "white" }}>

                {/* TOP: glassmorphism gradient + SVG pattern */}
                <div className="relative flex items-center justify-center overflow-hidden"
                  style={{ background: inv.topGradient, height: 152 }}>

                  {inv.pattern(`pat-${inv.id}`)}

                  {/* Glass shine */}
                  <div className="absolute inset-0 pointer-events-none" style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 35%, transparent 65%)",
                  }}/>

                  {/* Bottom vignette */}
                  <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{
                    height: 60,
                    background: "linear-gradient(to top, rgba(0,0,0,0.22) 0%, transparent 100%)",
                  }}/>

                  {/* Top edge shimmer */}
                  <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{
                    height: 1,
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.20) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.20) 60%, transparent)",
                  }}/>

                  {/* Logo */}
                  <div className="relative z-10 flex items-center justify-center w-full">
                    {inv.logo}
                  </div>

                  {/* Badge */}
                  <div className="absolute bottom-3 left-3 z-10">
                    <span className="text-[10px] font-bold px-3 py-[3px] rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.92)",
                        color: "#FF5A5F",
                        border: "1px solid rgba(255,255,255,0.6)",
                        letterSpacing: "0.02em",
                      }}>
                      {inv.type}
                    </span>
                  </div>
                </div>

                {/* BOTTOM: stats + portfolio */}
                <div className="flex flex-col bg-white">
                  <div className="grid grid-cols-2 divide-x divide-[#F0F0F0]" style={{ borderBottom: "1px solid #F0F0F0" }}>
                    <div style={{ padding: "10px 14px" }}>
                      <p className="font-black text-[#111] leading-none" style={{ fontSize: 20 }}>{inv.investments.toLocaleString()}</p>
                      <p className="text-[#9CA3AF] mt-0.5" style={{ fontSize: 9 }}>Investments</p>
                    </div>
                    <div style={{ padding: "10px 14px" }}>
                      <p className="font-black text-[#111] leading-none" style={{ fontSize: 20 }}>{inv.deployed}</p>
                      <p className="text-[#9CA3AF] mt-0.5" style={{ fontSize: 9 }}>Deployed</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2">
                    {inv.portfolio.map((co, pi) => (
                      <div key={co.name}
                        className="flex items-center gap-2"
                        style={{
                          padding: "8px 14px",
                          borderBottom: pi < 2 ? "1px solid #F5F5F5" : "none",
                          borderRight: pi % 2 === 0 ? "1px solid #F5F5F5" : "none",
                        }}>
                        <div className="flex-shrink-0"
                          style={{ width: 18, height: 18, background: "#F3F4F6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img src={`https://www.google.com/s2/favicons?sz=32&domain=${co.domain}`} alt={co.name} width={16} height={16} style={{ objectFit: "contain" }}/>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "#222" }} className="truncate">{co.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ));
          })()}
        </div>

        {/* Scroll arrows */}
        <button suppressHydrationWarning
          className="absolute left-[-14px] top-[76px] w-8 h-8 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 hidden md:flex"
          onClick={(e) => {
            const el = (e.currentTarget as HTMLElement).parentElement?.querySelector(".overflow-x-auto") as HTMLElement;
            el?.scrollBy({ left: -250, behavior: "smooth" });
          }}>
          <svg width="13" height="13" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button suppressHydrationWarning
          className="absolute right-[-14px] top-[76px] w-8 h-8 bg-white border border-[#E0E0E0] rounded-full shadow-md items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 hidden md:flex"
          onClick={(e) => {
            const el = (e.currentTarget as HTMLElement).parentElement?.querySelector(".overflow-x-auto") as HTMLElement;
            el?.scrollBy({ left: 250, behavior: "smooth" });
          }}>
          <svg width="13" height="13" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </>
  );
})()}

            {/* ── Bottom two panels ── */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">

  {/* LEFT — Unlock deeper */}
  <div className="rounded-2xl border border-[#F5DCDC] overflow-hidden"
    style={{
      background: "linear-gradient(145deg, #FFF5F5 0%, #FEF0F0 50%, #FFF8F3 100%)",
      position: "relative",
    }}>

    {/* Decorative blobs */}
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: "inherit" }}>
      <div style={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,90,95,0.13) 0%, rgba(255,90,95,0) 70%)", top: -80, right: -60 }}/>
      <div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,140,100,0.10) 0%, rgba(255,140,100,0) 70%)", bottom: -50, left: 20 }}/>
    </div>

    {/* OUTER ROW: left text col + right white card */}
    <div className="relative flex flex-col md:flex-row md:h-full" style={{ padding: "22px 16px 22px 22px", gap: 14 }}>

      {/* LEFT COL: title + description + button + avatars */}
      <div className="flex flex-col items-start justify-between flex-shrink-0 w-full md:w-[192px] md:h-full">
        <h3 className="text-[15px] font-bold text-[#111] mb-2 leading-snug">
          Unlock deeper investor intelligence
        </h3>
        <p className="text-[11.5px] leading-relaxed" style={{ color: "#9CA3AF" }}>
          Explore investment theses, portfolio companies, and funding patterns.
        </p>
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
            <span className="text-[10px] ml-2" style={{ color: "#9CA3AF" }}>2,341 investors</span>
          </div>
        </div>
      </div>

      {/* RIGHT COL: white inner card — hidden on mobile, donut LEFT | stats+sparkline stacked RIGHT */}
      <div className="hidden md:flex md:flex-row items-stretch ml-auto rounded-2xl"
        style={{ background: "rgba(255,255,255,0.85)", border: "1px solid #F0E8E8", padding: "14px 12px", gap: 0, width: "min(100%, 300px)" }}>

        {/* Col 1: Donut */}
        <div className="flex flex-col items-center justify-center flex-shrink-0" style={{ width: 128, paddingRight: 8 }}>
          <div className="relative" style={{ width: 106, height: 106 }}>
            <svg width="106" height="106" viewBox="0 0 90 90">
              <circle cx="45" cy="45" r="34" fill="none" stroke="#F5E5E5" strokeWidth="9"/>
              <circle cx="45" cy="45" r="34" fill="none" stroke="#FF5A5F" strokeWidth="9"
                strokeDasharray="174 40" strokeDashoffset="43" strokeLinecap="round"
                transform="rotate(-90 45 45)"/>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p style={{ fontSize: 11, fontWeight: 900, color: "#111", lineHeight: 1 }}>$48.7B</p>
              <p style={{ fontSize: 6.5, color: "#9CA3AF", textAlign: "center", lineHeight: 1.3, marginTop: 2 }}>Capital<br/>Deployed</p>
            </div>
          </div>
        </div>

        {/* Vertical divider */}
        <div style={{ width: 1, background: "#F0EDED", alignSelf: "stretch", flexShrink: 0 }}/>

        {/* Col 2: Stats (top) + horizontal divider + Sparkline (bottom) */}
        <div className="flex flex-col flex-1" style={{ paddingLeft: 12 }}>

          {/* TOP: Stats */}
          <div className="flex flex-col justify-center" style={{ paddingBottom: 10 }}>
            <p style={{ fontSize: 8.5, color: "#9CA3AF", lineHeight: 1.3, marginBottom: 3 }}>AI Companies Backed</p>
            <div className="flex items-baseline gap-1">
              <p style={{ fontSize: 22, fontWeight: 900, color: "#111", lineHeight: 1 }}>1,284</p>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#FF5A5F" }}>↑ 15%</span>
            </div>
            <p style={{ fontSize: 8, color: "#9CA3AF", marginTop: 2 }}>vs last 30 days</p>
          </div>

          {/* Horizontal divider */}
          <div style={{ height: 1, background: "#F0EDED", flexShrink: 0 }}/>

          {/* BOTTOM: Sparkline */}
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
                {/* Multi-peak area fill */}
                <path
                  d="M0 46 L10 40 L18 44 L28 32 L36 38 L46 26 L54 30 L64 18 L72 24 L84 12 L94 20 L104 8 L114 16 L124 4 L134 10 L144 2 L150 4 L150 52 L0 52 Z"
                  fill="url(#sp-grad)"/>
                {/* Multi-peak line */}
                <polyline
                  points="0,46 10,40 18,44 28,32 36,38 46,26 54,30 64,18 72,24 84,12 94,20 104,8 114,16 124,4 134,10 144,2 150,4"
                  fill="none" stroke="#FF5A5F" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
                {/* End dot */}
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
      <Link href="/investors" className="text-[11px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>
        View all →
      </Link>
    </div>
    <div className="flex items-start overflow-x-auto no-scrollbar md:overflow-visible" style={{ paddingTop: 16 }}>
      
      {TRENDING_INVESTORS.map((inv, idx) => (
        <div key={inv.id} className="flex flex-col items-center gap-2 flex-shrink-0 w-[72px] md:w-auto md:flex-1 md:min-w-0"
          style={{ borderLeft: idx === 0 ? "none" : "1px solid #ECECEC", paddingLeft: idx === 0 ? 0 : 14 }}>
          <div className="rounded-full flex items-center justify-center flex-shrink-0 w-11 h-11 md:w-[60px] md:h-[60px]"
            style={{ background: "white", border: "1.5px solid #111", overflow: "hidden" }}>
            <img
              src={`https://www.google.com/s2/favicons?sz=64&domain=${inv.website}`}
              alt={inv.name}
              width={60} height={60}
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                const par = (e.target as HTMLImageElement).parentElement;
                if (par) {
                  par.textContent = inv.logoInitial;
                  Object.assign(par.style, { color: "#111", fontWeight: "900", fontSize: "16px" });
                }
              }}
            />
          </div>
          <p className="text-[9px] md:text-[10px] font-semibold text-[#111] text-center leading-tight w-full px-1 truncate">{inv.name}</p>
          <div className="flex items-center gap-0.5">
            <span style={{ fontSize: 10, color: "#FF5A5F" }}>↑</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#FF5A5F" }}>{inv.growth}</span>
          </div>
        </div>
      ))}
    </div>
  </div>

</div>
          </section>

          {/* ── NEWS ── */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[clamp(20px,2.5vw,28px)] font-black text-[#111]">News & Insights</h2>
              <Link href="/news" className="text-[13px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>View all news →</Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5">
              <div>
                {NEWS_ITEMS.filter(n => n.featured).slice(0, 1).map(n => (
                  <div key={n.id} className="rounded-2xl overflow-hidden border border-[#F0F0F0] hover:shadow-md transition-shadow group cursor-pointer h-full">
                    <div className="relative overflow-hidden" style={{ height: 300 }}>
                      <img src={n.featuredImage} alt=""
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                      <div className="absolute inset-0"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,.75) 0%, rgba(0,0,0,.1) 60%, transparent 100%)" }}/>
                      <span className="absolute top-4 left-4 text-[10px] font-bold px-3 py-1 rounded-full"
                        style={{ background: "#FF5A5F", color: "#fff" }}>Featured</span>
                    </div>
                    <div className="p-5">
                      <p className="text-[18px] font-bold text-[#111] leading-snug mb-3 line-clamp-2">{n.title}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-[12px] text-[#9CA3AF]">{n.source} · {n.date}</p>
                        <Link href="/news" className="text-[12px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>Read more →</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {NEWS_ITEMS.filter(n => !n.featured).slice(0, 4).map(n => {
                  const tagColors: Record<string,string> = { green:"#10B981", coral:"#FF5A5F", blue:"#3B82F6", purple:"#8B5CF6" };
                  return (
                    <div key={n.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F9F9F9] transition-colors cursor-pointer">
                      <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden border border-[#F0F0F0] bg-white">
                        <img src={`https://www.google.com/s2/favicons?sz=64&domain=${n.sourceLogo}`} width={26} height={26} style={{ objectFit: "contain" }}/>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[9px] font-bold uppercase" style={{ color: tagColors[n.tagColor] ?? "#9CA3AF" }}>{n.tag}</span>
                          <span className="text-[9px] text-[#9CA3AF]">{n.date}</span>
                        </div>
                        <p className="text-[13px] font-semibold text-[#222] leading-snug line-clamp-2">{n.title}</p>
                      </div>
                    </div>
                  );
                })}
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