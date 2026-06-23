// src/components/startups/OpenSourceLeadersSection.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_SOURCE_LEADERS } from "@/data/startups";

function getFaviconUrl(website: string) {
  const domain = website.replace(/^https?:\/\//, "").split("/")[0];
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
}

function CompanyMark({ website, logoInitial, logoBg, logoColor, name }: {
  website: string; logoInitial: string; logoBg: string; logoColor: string; name: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] text-[18px] font-semibold"
        style={{ backgroundColor: logoBg, color: logoColor }}>
        {logoInitial}
      </div>
    );
  }

  return (
    <div className="relative flex h-[40px] w-[40px] shrink-0 items-center justify-center">
      {!loaded && <div className="absolute inset-0 rounded-[12px] animate-pulse bg-white/[0.08]" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getFaviconUrl(website)} alt={`${name} logo`} width={40} height={40}
        className="relative h-[34px] w-[34px] object-contain" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 1.2L9.85 5.6L14.6 6.05L11 9.15L12.05 13.8L8 11.3L3.95 13.8L5 9.15L1.4 6.05L6.15 5.6L8 1.2Z" fill="#FBBF24" />
    </svg>
  );
}

export default function OpenSourceLeadersSection() {
  const companies = OPEN_SOURCE_LEADERS;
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
      <div
        className="relative overflow-hidden rounded-[20px] border border-white/[0.07]"
        style={{
          background:
            "linear-gradient(125deg, #062A1F 0%, #0A4533 22%, #0E6B4E 48%, #14976C 66%, #0A4836 86%, #052017 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.10), inset 0 0 60px rgba(0,0,0,0.12), 0 16px 40px -12px rgba(3,30,21,0.6)",
        }}
      >
        {/* glass sheen — tight diagonal highlight, top-left */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(60% 75% at 8% -20%, rgba(255,255,255,0.16), transparent 55%)" }}
        />
        {/* secondary soft sheen streak */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.06) 0%, transparent 30%)" }}
        />
        {/* warm emerald glow — bottom-right depth */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(50% 80% at 100% 115%, rgba(20,151,108,0.30), transparent 60%)" }}
        />

        <div className="relative flex flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-9 lg:gap-12">
          <div className="shrink-0 leading-tight pr-2">
            <h3 className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-white sm:whitespace-nowrap">
              Open Source AI Leaders
            </h3>
            <p className="mt-1 text-[12.5px] sm:text-[13px] text-white/55 sm:whitespace-nowrap">
              Leading the open source movement.
            </p>
          </div>

          <div className="hidden h-12 w-px shrink-0 bg-white/[0.10] sm:block" />

          <div className="flex items-stretch gap-2 min-w-0">
            <div
              ref={scrollerRef}
              className="flex flex-1 items-stretch overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0"
              style={{ scrollSnapType: "x proximity" }}
            >
              {companies.map((startup, i) => (
                <div key={startup.id} className="flex shrink-0 items-stretch" style={{ scrollSnapAlign: "start" }}>
                  <Link
                    href={`/startups/${startup.slug}`}
                    className="group flex shrink-0 items-center gap-3 px-4 sm:gap-4 sm:px-7 transition-opacity hover:opacity-80 first:pl-0"
                  >
                    <div className="flex h-[44px] w-[44px] sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-transparent transition-transform duration-200 group-hover:scale-[1.04]">
                      <CompanyMark
                        website={startup.website}
                        logoInitial={startup.logoInitial}
                        logoBg={startup.logoBg}
                        logoColor={startup.logoColor}
                        name={startup.name}
                      />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[14px] sm:text-[15px] font-semibold text-white whitespace-nowrap">{startup.name}</p>
                      <p className="mt-1 flex items-center gap-1 text-[12.5px] sm:text-[13px] font-medium text-white/55 whitespace-nowrap">
                        <StarIcon />
                        {startup.githubStars}
                      </p>
                    </div>
                  </Link>
                  {i < companies.length - 1 && <div className="my-2 w-px shrink-0 bg-white/[0.08]" />}
                </div>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:ml-2 sm:gap-2">
              {canScrollLeft && (
                <button
                  type="button"
                  onClick={() => scrollByPage("left")}
                  aria-label="Scroll left"
                  className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#16171D] shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
                >
                  <svg width="13" height="13" className="sm:w-[15px] sm:h-[15px]" viewBox="0 0 16 16" fill="none">
                    <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
              {canScrollRight && (
                <button
                  type="button"
                  onClick={() => scrollByPage("right")}
                  aria-label="Scroll right"
                  className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#16171D] shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
                >
                  <svg width="13" height="13" className="sm:w-[15px] sm:h-[15px]" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}