"use client";
import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/data/homepage";

const PRODUCT_CARD_ARTS = [
  <svg key="chatgpt" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f0"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f0s"><feGaussianBlur stdDeviation="12"/></filter>
      <linearGradient id="cg-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C8F5EB"/><stop offset="100%" stopColor="#E8FBF6"/>
      </linearGradient>
      <linearGradient id="fade0" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#cg-base)"/>
    <ellipse cx="20" cy="15" rx="180" ry="120" fill="#A7F3D0" fillOpacity="0.45" filter="url(#f0)"/>
    <ellipse cx="260" cy="95" rx="140" ry="100" fill="#D1FAE5" fillOpacity="0.4" filter="url(#f0)"/>
    <ellipse cx="10" cy="8" rx="100" ry="70" fill="white" fillOpacity="0.55" filter="url(#f0s)"/>
    <ellipse cx="150" cy="55" rx="160" ry="80" fill="white" fillOpacity="0.12" filter="url(#f0)"/>
    <rect width="300" height="110" fill="url(#fade0)"/>
  </svg>,
  <svg key="claude" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f1"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f1s"><feGaussianBlur stdDeviation="11"/></filter>
      <linearGradient id="fade1" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
  <svg key="midjourney" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f3"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f3s"><feGaussianBlur stdDeviation="12"/></filter>
      <linearGradient id="fade2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="#EEF5FF"/>
    <ellipse cx="50" cy="20" rx="200" ry="130" fill="#BFDBFE" fillOpacity="0.38" filter="url(#f3)"/>
    <ellipse cx="250" cy="90" rx="160" ry="110" fill="#BAE6FD" fillOpacity="0.3" filter="url(#f3)"/>
    <ellipse cx="160" cy="0" rx="130" ry="80" fill="#DBEAFE" fillOpacity="0.35" filter="url(#f3)"/>
    <ellipse cx="20" cy="10" rx="90" ry="55" fill="white" fillOpacity="0.6" filter="url(#f3s)"/>
    <ellipse cx="260" cy="30" rx="80" ry="50" fill="white" fillOpacity="0.4" filter="url(#f3s)"/>
    <ellipse cx="150" cy="60" rx="150" ry="60" fill="white" fillOpacity="0.2" filter="url(#f3)"/>
    <rect width="300" height="110" fill="url(#fade2)"/>
  </svg>,
  <svg key="gemini" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f3g"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="f3gs"><feGaussianBlur stdDeviation="13"/></filter>
      <linearGradient id="fade3" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
  <svg key="sora" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f4"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f4s"><feGaussianBlur stdDeviation="11"/></filter>
      <radialGradient id="f4orb" cx="45%" cy="38%" r="55%">
        <stop offset="0%" stopColor="white" stopOpacity="0.9"/><stop offset="100%" stopColor="#FF8FAB" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="fade4" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
  <svg key="copilot" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f6"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="f6s"><feGaussianBlur stdDeviation="9"/></filter>
      <linearGradient id="gh-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E2EAFF"/><stop offset="100%" stopColor="#D4DFFF"/>
      </linearGradient>
      <linearGradient id="fade6" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
  <svg key="elevenlabs" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f7"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f7s"><feGaussianBlur stdDeviation="10"/></filter>
      <linearGradient id="fade7" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
  <svg key="runway" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f8"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="f8s"><feGaussianBlur stdDeviation="11"/></filter>
      <linearGradient id="rw-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EDE8FF"/><stop offset="100%" stopColor="#E2DAFF"/>
      </linearGradient>
      <linearGradient id="fade8" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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
  <svg key="perplexity" width="100%" height="100%" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id="f9"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="f9s"><feGaussianBlur stdDeviation="10"/></filter>
      <linearGradient id="px-base" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D8F5F8"/><stop offset="100%" stopColor="#C2EEF2"/>
      </linearGradient>
      <linearGradient id="fade9" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0"/><stop offset="48%" stopColor="white" stopOpacity="0"/>
        <stop offset="78%" stopColor="white" stopOpacity="0.6"/><stop offset="100%" stopColor="white" stopOpacity="1"/>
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

const CATEGORY_FILTERS = [
  { label: "All", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg> },
  { label: "Chat", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
  { label: "Code", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
  { label: "Image", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> },
  { label: "Video", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg> },
  { label: "Voice", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg> },
  { label: "Multimodal", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg> },
  { label: "Search", icon: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> },
];

export default function HottestProducts({ products }: { products: Product[] }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const hottestProducts = products
  .filter(p => p.isHottest)
  .sort((a, b) => (a.hottestRank ?? 99) - (b.hottestRank ?? 99));

const filtered = activeFilter === "All"
  ? hottestProducts
  : hottestProducts.filter(p => p.category === activeFilter);

  return (
    <section className="mb-12">
      {/* Header */}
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

      {/* Filter pills */}
      <div className="flex items-center gap-2 mb-6 mt-5 overflow-x-auto no-scrollbar pb-1">
        {CATEGORY_FILTERS.map(({ label, icon }) => {
          const active = activeFilter === label;
          return (
            <button suppressHydrationWarning key={label} onClick={() => setActiveFilter(label)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[13px] font-semibold border transition-all whitespace-nowrap"
              style={active
                ? { background: "rgba(255,90,95,0.07)", color: "#FF5A5F", borderColor: "#FF5A5F", borderWidth: "1.5px" }
                : { background: "white", color: "#484848", borderColor: "#E5E7EB", borderWidth: "1px" }}>
              {icon}{label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-12 sm:py-16 text-center rounded-2xl border border-dashed border-[#E5E7EB] mb-1">
          <p className="text-[14px] font-semibold text-[#6B7280]">No {activeFilter} products yet</p>
          <p className="text-[12px] text-[#9CA3AF] mt-1">Check back soon, or explore another category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {filtered.slice(0, 10).map((p) => {
            const i = hottestProducts.findIndex(tp => tp.id === p.id);
            const art = PRODUCT_CARD_ARTS[i] ?? PRODUCT_CARD_ARTS[0];
            return (
              <Link key={p.id} href={`/products/${p.id}`}
                className="rounded-2xl border bg-white hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col group"
                style={{ borderColor: "#F0F0F0" }}>
                <div className="relative w-full overflow-hidden flex-shrink-0" style={{ height: 100 }}>
                  {art}
                  <div className="absolute left-[18px] top-[25px] z-10 w-18 h-18 rounded-xl bg-white border border-gray-100 shadow-md flex items-center justify-center overflow-hidden">
                    <img src={`https://www.google.com/s2/favicons?sz=128&domain=${p.website}`} alt={p.name} width={60} height={60} style={{ objectFit: "contain" }}/>
                  </div>
                </div>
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
      )}

      {/* CTA bar */}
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
  );
}