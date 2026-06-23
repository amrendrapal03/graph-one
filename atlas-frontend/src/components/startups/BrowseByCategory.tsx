"use client";

import { useRef } from "react";
import Link from "next/link";
import { CATEGORIES, ALL_STARTUPS } from "@/data/startups";

// ── Real counts: match s.category === cat.name ───────────────
function buildCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const s of ALL_STARTUPS) {
    counts[s.category] = (counts[s.category] || 0) + 1;
  }
  return counts;
}
const RAW_COUNTS = buildCounts();

// ── Icons ─────────────────────────────────────────────────────
function CategoryIcon({ id, color }: { id: string; color: string }) {
  const p = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (id) {
    case "ai-agents":
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M4 20c0-3.5 3.5-6.5 8-6.5s8 3 8 6.5" />
          <circle cx="18.5" cy="8.5" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    case "ai-coding":
      return (
        <svg {...p}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case "ai-search":
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
          <path d="M8.5 11h5M11 8.5v5" strokeWidth={1.6} />
        </svg>
      );
    case "ai-video":
      return (
        <svg {...p}>
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <path d="M16 9.5l6-3.5v12l-6-3.5V9.5z" />
        </svg>
      );
    case "ai-voice":
      return (
        <svg {...p}>
          <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      );
    case "ai-infrastructure":
      return (
        <svg {...p}>
          <rect x="2" y="3" width="20" height="4" rx="1" />
          <rect x="2" y="10" width="20" height="4" rx="1" />
          <rect x="2" y="17" width="20" height="4" rx="1" />
          <circle cx="6" cy="5" r="1" fill={color} stroke="none" />
          <circle cx="6" cy="12" r="1" fill={color} stroke="none" />
          <circle cx="6" cy="19" r="1" fill={color} stroke="none" />
        </svg>
      );
    case "ai-healthcare":
      return (
        <svg {...p}>
          <path d="M22 12h-4l-3 9L9 3 6 12H2" />
        </svg>
      );
    case "ai-robotics":
      return (
        <svg {...p}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
          <circle cx="12" cy="12" r="2" fill={color} stroke="none" />
        </svg>
      );
    default:
      return <svg {...p}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

// ── Component ─────────────────────────────────────────────────
export default function BrowseByCategory() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    // scroll by one card width + gap (cards are now <a> links, not <button>)
    const cardW = scrollRef.current.querySelector("a")?.offsetWidth ?? 120;
    scrollRef.current.scrollBy({ left: dir === "right" ? cardW + 12 : -(cardW + 12), behavior: "smooth" });
  };

  return (
    <section className="px-4 sm:px-5 lg:px-6 py-6 sm:py-7 lg:py-8">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4 sm:mb-5">
        <div>
          <h2 className="text-[15px] sm:text-[16px] lg:text-[17px] font-bold text-[#222] leading-tight">
            Browse by Category
          </h2>
          <p className="text-[11.5px] sm:text-[12px] text-[#717171] mt-0.5">
            Explore companies by what they&apos;re building.
          </p>
        </div>
      </div>

      {/* Cards row + arrow */}
      <div className="relative">
        {/*
          Below lg: flex scroll row, each card fixed min-width, horizontal scroll-snap.
          Desktop (lg+): grid 8 equal cols — fills full width, no scroll.
        */}
        <div
          ref={scrollRef}
          className="
            flex lg:grid lg:grid-cols-8
            gap-2.5 sm:gap-3
            overflow-x-auto lg:overflow-visible
            scrollbar-hide
            -mx-4 px-4 sm:mx-0 sm:px-0
          "
          style={{ scrollSnapType: "x mandatory" }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} cat={cat} rawCounts={RAW_COUNTS} />
          ))}
        </div>

        {/* Scroll arrow — only visible on small/medium screens when cards overflow */}
        <button
          onClick={() => scroll("right")}
          className="
            lg:hidden
            absolute -right-2 sm:-right-3 top-1/2 -translate-y-1/2 z-10
            w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#EBEBEB] shadow-md
            flex items-center justify-center text-[#484848]
            hover:bg-[#F7F7F7] active:scale-95 transition-all
          "
          aria-label="Scroll right"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

// ── Card ──────────────────────────────────────────────────────
function CategoryCard({
  cat,
  rawCounts,
}: {
  cat: typeof CATEGORIES[number];
  rawCounts: Record<string, number>;
}) {
  const { id, name, color, bgColor } = cat;

  // Real count: match on category name string from startups.ts
  const count = rawCounts[name] ?? 0;
  const label = count === 1 ? "1 company" : `${count.toLocaleString()} companies`;

  return (
    <Link
      href={`/startups/category/${id}`}
      className="
        flex flex-col items-center justify-center gap-2 sm:gap-2.5
        rounded-2xl border border-[#EBEBEB]
        hover:border-[#D0D0D0] hover:shadow-md
        transition-all duration-200 cursor-pointer group
        py-4 sm:py-5 px-2
        flex-shrink-0
        min-w-[96px] sm:min-w-[110px] lg:min-w-0 lg:w-full
        no-underline
      "
      style={{
        scrollSnapAlign: "start",
        background: `linear-gradient(155deg, ${bgColor} 0%, rgba(255,255,255,0) 55%), #ffffff`,
      }}
    >
      {/* Icon pill */}
      <div
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center
                   transition-transform duration-200 group-hover:scale-110"
        style={{
          background: bgColor,
          boxShadow: `0 2px 8px ${color}30`,
        }}
      >
        <CategoryIcon id={id} color={color} />
      </div>

      {/* Label */}
      <div className="text-center">
        <p className="text-[11px] sm:text-[12px] font-semibold text-[#222] leading-tight whitespace-nowrap">
          {name}
        </p>
        <p className="text-[10px] sm:text-[10.5px] text-[#717171] mt-0.5 leading-tight">
          {label}
        </p>
      </div>
    </Link>
  );
}