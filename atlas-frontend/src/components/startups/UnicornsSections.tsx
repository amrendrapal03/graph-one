// src/components/startups/UnicornsSection.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { UNICORNS } from "@/data/startups";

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
      {!loaded && <div className="absolute inset-0 rounded-[14px] animate-pulse" style={{ backgroundColor: "rgba(0,0,0,0.04)" }} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getFaviconUrl(website)} alt={`${name} logo`} width={40} height={40}
        className="relative h-[35px] w-[35px] rounded-[10px] object-contain" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
    </div>
  );
}

export default function UnicornsSection() {
  const companies = UNICORNS;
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
    <section className="w-full px-4 sm:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-[20px]"
        style={{ background: "linear-gradient(108deg, #EEE4FD 0%, #F2E9FB 28%, #F7EEF9 50%, #FCEEF5 72%, #FEF1F6 100%)" }}>
        <div className="flex flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-9 lg:gap-12">
          <div className="shrink-0 leading-tight pr-2">
            <h3 className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-[#16171D] sm:whitespace-nowrap">AI Unicorns</h3>
            <p className="mt-1 text-[12.5px] sm:text-[13px] text-[#8B8A99] sm:whitespace-nowrap">Private companies valued at $1B+.</p>
          </div>

          <div className="hidden h-12 w-px shrink-0 bg-black/[0.06] sm:block" />

          <div className="flex items-stretch gap-2 min-w-0">
            <div ref={scrollerRef}
              className="flex flex-1 items-stretch overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0"
              style={{ scrollSnapType: "x proximity" }}>
              {companies.map((startup, i) => (
                <div key={startup.id} className="flex shrink-0 items-stretch" style={{ scrollSnapAlign: "start" }}>
                  <Link href={`/startups/${startup.slug}`}
                    className="group flex shrink-0 items-center gap-3 px-4 sm:gap-4 sm:px-7 transition-opacity hover:opacity-80 first:pl-0">
                    <div className="flex h-[44px] w-[44px] sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-transparent transition-transform duration-200 group-hover:scale-[1.04]">
                      <CompanyMark website={startup.website} logoInitial={startup.logoInitial}
                        logoBg={startup.logoBg} logoColor={startup.logoColor} name={startup.name} />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[14px] sm:text-[15px] font-semibold text-[#16171D] whitespace-nowrap">{startup.name}</p>
                      <p className="mt-1 text-[12.5px] sm:text-[13px] font-medium text-[#9A98A6] whitespace-nowrap">
                        {formatValuationShort(startup.valuation)}
                      </p>
                    </div>
                  </Link>
                  {i < companies.length - 1 && <div className="my-2 w-px shrink-0 bg-black/[0.05]" />}
                </div>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:ml-2 sm:gap-2">
              {canScrollLeft && (
                <button type="button" onClick={() => scrollByPage("left")} aria-label="Scroll left"
                  className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#16171D] shadow-[0_2px_8px_rgba(17,17,17,0.08)] transition-transform hover:scale-105">
                  <svg width="13" height="13" className="sm:w-[15px] sm:h-[15px]" viewBox="0 0 16 16" fill="none">
                    <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
              {canScrollRight && (
                <button type="button" onClick={() => scrollByPage("right")} aria-label="Scroll right"
                  className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#16171D] shadow-[0_2px_8px_rgba(17,17,17,0.08)] transition-transform hover:scale-105">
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

function formatValuationShort(valuation?: string): string {
  if (!valuation) return "";
  const usdParenMatch = valuation.match(/\(~?\$([\d.]+[BMT])\)/i);
  if (usdParenMatch) return `$${usdParenMatch[1]}`;
  return valuation;
}