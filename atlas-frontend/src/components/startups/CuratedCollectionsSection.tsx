// src/components/startups/CuratedCollectionsSection.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COLLECTIONS } from "@/data/startups";

type CardTheme = {
  gradient: string;
  glow: string;
  lineColor: string;
  blobColor: string;
  pattern: (id: string) => JSX.Element;
};

const THEMES: Record<string, CardTheme> = {
  "openai-alumni": {
    gradient: "linear-gradient(135deg, #0B0B0D 0%, #1C1B1F 42%, #2B2730 72%, #121113 100%)",
    glow: "rgba(255,255,255,0.12)",
    lineColor: "#FFFFFF",
    blobColor: "#A8A2FF",
    pattern: (id) => (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 112" fill="none" preserveAspectRatio="none">
        <defs>
          <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="18" /></filter>
        </defs>
        <circle cx="280" cy="100" r="55" fill="#A8A2FF" opacity="0.14" filter={`url(#${id}-blur)`} />
        <g stroke="#FFFFFF" strokeWidth="1" fill="none" opacity="0.16">
          <path d="M150 -10 C 200 20, 200 60, 260 50 S 340 90, 360 60" />
          <path d="M130 0 C 185 35, 180 75, 245 68 S 330 110, 350 80" />
          <path d="M115 15 C 170 50, 165 90, 230 86 S 320 130, 340 100" />
        </g>
      </svg>
    ),
  },
  "ai-agent-leaders": {
    gradient: "linear-gradient(135deg, #1B1730 0%, #2E2557 40%, #463A74 68%, #1E1A38 100%)",
    glow: "rgba(99,102,241,0.20)",
    lineColor: "#E0D9FF",
    blobColor: "#EC4899",
    pattern: (id) => (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 112" fill="none" preserveAspectRatio="none">
        <defs>
          <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="20" /></filter>
        </defs>
        <circle cx="270" cy="20" r="60" fill="#EC4899" opacity="0.16" filter={`url(#${id}-blur)`} />
        <g stroke="#E0D9FF" strokeWidth="1" fill="none" opacity="0.18">
          <path d="M140 130 C 190 90, 185 40, 250 35 S 310 -10, 330 10" />
          <path d="M120 140 C 175 105, 165 55, 235 52 S 300 5, 325 30" />
          <path d="M105 150 C 160 120, 145 70, 220 68 S 290 25, 315 50" />
        </g>
      </svg>
    ),
  },
  "ai-infrastructure-leaders": {
    gradient: "linear-gradient(135deg, #0B1F2B 0%, #123347 40%, #1E5468 68%, #0D232D 100%)",
    glow: "rgba(14,165,233,0.20)",
    lineColor: "#CFF4FF",
    blobColor: "#38BDF8",
    pattern: (id) => (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 112" fill="none" preserveAspectRatio="none">
        <defs>
          <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="20" /></filter>
        </defs>
        <circle cx="290" cy="90" r="58" fill="#38BDF8" opacity="0.16" filter={`url(#${id}-blur)`} />
        <g stroke="#CFF4FF" strokeWidth="1" fill="none" opacity="0.18">
          <path d="M-10 80 C 60 60, 120 95, 190 75 S 300 55, 340 70" />
          <path d="M-10 95 C 65 78, 125 108, 195 92 S 305 72, 340 88" />
          <path d="M-10 110 C 70 96, 130 120, 200 108 S 310 90, 340 104" />
        </g>
      </svg>
    ),
  },
  "most-funded": {
    gradient: "linear-gradient(135deg, #1C130A 0%, #3A2511 40%, #61441F 68%, #1F140A 100%)",
    glow: "rgba(217,148,30,0.22)",
    lineColor: "#FDE9C2",
    blobColor: "#FBBF24",
    pattern: (id) => (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 112" fill="none" preserveAspectRatio="none">
        <defs>
          <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="20" /></filter>
        </defs>
        <circle cx="285" cy="15" r="58" fill="#FBBF24" opacity="0.16" filter={`url(#${id}-blur)`} />
        <g stroke="#FDE9C2" strokeWidth="1" fill="none" opacity="0.2">
          <path d="M-10 100 C 70 95, 110 60, 180 65 S 270 20, 340 10" />
          <path d="M-10 112 C 75 108, 115 75, 190 80 S 280 35, 340 25" />
        </g>
      </svg>
    ),
  },
};

const DEFAULT_THEME: CardTheme = {
  gradient: "linear-gradient(135deg, #1A1A1F 0%, #26262E 50%, #15151A 100%)",
  glow: "rgba(255,255,255,0.14)",
  lineColor: "#FFFFFF",
  blobColor: "#FFFFFF",
  pattern: (id) => (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 112" fill="none" preserveAspectRatio="none">
      <defs>
        <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <circle cx="280" cy="60" r="55" fill="#FFFFFF" opacity="0.10" filter={`url(#${id}-blur)`} />
    </svg>
  ),
};

export default function CuratedCollectionsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  const scrollByPage = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="w-full px-4 pt-5 sm:px-8 sm:pt-8 lg:px-10">
      {/* Card width is responsive via CSS vars + media queries since flexBasis/minWidth
          are inline styles and can't take Tailwind breakpoint classes directly.
          Phone: ~1.4 cards visible. Tablet: ~2.4 cards visible. Laptop+: your original 4-up math. */}
      <style>{`
        .collections-scroller .collection-card {
          flex-basis: 72%;
          min-width: 220px;
        }
        @media (min-width: 640px) {
          .collections-scroller .collection-card {
            flex-basis: 42%;
            min-width: 230px;
          }
        }
        @media (min-width: 1024px) {
          .collections-scroller .collection-card {
            flex-basis: calc(25% - 12px);
            min-width: 230px;
          }
        }
      `}</style>

      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-[#16171D]">Curated Collections</h3>
          <p className="mt-1 text-[12.5px] sm:text-[13px] text-[#8B8A99]">Handpicked collections for faster discovery.</p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {canScrollLeft && (
            <button type="button" onClick={() => scrollByPage("left")} aria-label="Scroll left"
              className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#16171D] shadow-[0_2px_8px_rgba(17,17,17,0.10)] ring-1 ring-black/[0.05] transition-transform hover:scale-105">
              <svg width="13" height="13" className="sm:w-[14px] sm:h-[14px]" viewBox="0 0 16 16" fill="none">
                <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          {canScrollRight && (
            <button type="button" onClick={() => scrollByPage("right")} aria-label="Scroll right"
              className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#16171D] shadow-[0_2px_8px_rgba(17,17,17,0.10)] ring-1 ring-black/[0.05] transition-transform hover:scale-105">
              <svg width="13" height="13" className="sm:w-[14px] sm:h-[14px]" viewBox="0 0 16 16" fill="none">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="collections-scroller flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: "x proximity" }}
      >
        {COLLECTIONS.map((collection) => {
          const theme = THEMES[collection.id] ?? DEFAULT_THEME;
          return (
            <Link
              key={collection.id}
              href={`/startups/collections/${collection.id}`}
              className="collection-card group relative h-[100px] sm:h-[110px] shrink-0 overflow-hidden rounded-[18px] border border-white/[0.07] transition-transform duration-200 hover:scale-[1.015]"
              style={{
                background: theme.gradient,
                scrollSnapAlign: "start",
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 24px -10px ${theme.glow}`,
              }}
            >
              {/* flowing aurora pattern */}
              {theme.pattern(collection.id)}

              {/* glass sheen — top-left */}
              <div className="pointer-events-none absolute inset-0"
                style={{ background: "radial-gradient(65% 70% at 0% -10%, rgba(255,255,255,0.10), transparent 55%)" }} />

              <div className="relative flex h-full flex-col justify-end p-4 sm:p-5">
                <h4 className="text-[16px] sm:text-[18px] font-bold leading-snug tracking-[-0.015em] text-white">
                  {collection.name}
                </h4>
                <p className="mt-1 text-[12px] sm:text-[12.5px] font-medium text-white/55">
                  {collection.startups.length} {collection.startups.length === 1 ? "company" : "companies"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}