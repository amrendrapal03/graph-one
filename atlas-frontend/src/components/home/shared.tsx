"use client";
import { useState, useRef } from "react";
import Link from "next/link";

// ── HScroll ────────────────────────────────────────────────────
export function HScroll({ children, cardWidth = 320 }: { children: React.ReactNode; cardWidth?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  return (
    <div className="relative group -mx-2 px-2">
      <div ref={ref} className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
        {children}
      </div>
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

// ── SectionHead ────────────────────────────────────────────────
export function SectionHead({ title, href, label = "View all" }: { title: string; href: string; label?: string }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-[18px] font-bold text-[#111]">{title}</h2>
      <Link href={href} className="text-[13px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>{label}</Link>
    </div>
  );
}

// ── WhiteLogo ──────────────────────────────────────────────────
export function WhiteLogo({ name, website, initial, size = 40 }: { name: string; website: string; initial: string; size?: number }) {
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

// ── VerifiedBadge ──────────────────────────────────────────────
export function VerifiedBadge() {
  return (
    <div className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)", boxShadow: "0 1px 4px rgba(59,130,246,0.45)" }}>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <polyline points="2.5,5 4,6.5 7.5,3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}