// src/components/startups/FrontierLabsSection.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FRONTIER_LABS } from "@/data/startups";

function getFaviconUrl(website: string) {
  const domain = website.replace(/^https?:\/\//, "").split("/")[0];
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

function LabMark({ website, logoInitial, logoBg, logoColor, name }: {
  website: string; logoInitial: string; logoBg: string; logoColor: string; name: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const glow = logoBg || "#6E7CFF";

  if (failed) {
    return (
      <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-[12px] text-[15px] sm:text-[16px] font-semibold"
        style={{ backgroundColor: glow, color: logoColor || "#FFFFFF" }}>
        {logoInitial}
      </div>
    );
  }

  return (
    <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center">
      {/* brand-tinted glow sitting behind the mark */}
      <div className="pointer-events-none absolute inset-[-10px] rounded-full"
        style={{ background: `radial-gradient(circle, ${glow}55 0%, ${glow}22 45%, transparent 75%)`, filter: "blur(6px)" }} />
      {!loaded && <div className="absolute inset-1 rounded-[10px] bg-white/[0.06] animate-pulse" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getFaviconUrl(website)} alt={`${name} logo`} width={30} height={30}
        className="relative h-[26px] w-[26px] sm:h-[30px] sm:w-[30px] rounded-[10px] object-contain drop-shadow-[0_0_6px_rgba(255,255,255,0.15)]"
        onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
    </div>
  );
}

export default function FrontierLabsSection() {
  const labs = FRONTIER_LABS;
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
    const raf = requestAnimationFrame(updateArrows);
    const t = setTimeout(updateArrows, 300);

    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });

    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);

    window.addEventListener("resize", updateArrows);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
      window.removeEventListener("resize", updateArrows);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labs.length]);

  const scrollByPage = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="w-full px-4 pt-4 sm:px-8 sm:pt-5 lg:px-10">
      <div
        className="relative overflow-hidden rounded-[20px]"
        style={{ background: "linear-gradient(125deg, #1B2347 0%, #131A38 22%, #0C1029 48%, #090C24 72%, #05071A 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 22%, transparent 45%)" }} />

        <div className="pointer-events-none absolute"
          style={{
            top: "-55%", left: "58%", width: "420px", height: "420px",
            background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(160,190,255,0.45) 14%, rgba(90,120,230,0.20) 32%, transparent 62%)",
            filter: "blur(1px)",
          }} />

        <div className="pointer-events-none absolute"
          style={{ bottom: "-60%", left: "-10%", width: "380px", height: "380px",
            background: "radial-gradient(circle, rgba(120,140,255,0.18) 0%, transparent 70%)" }} />

        <div className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(1.5px 1.5px at 12% 25%, rgba(255,255,255,0.65) 0%, transparent 100%)," +
              "radial-gradient(1px 1px at 30% 65%, rgba(255,255,255,0.5) 0%, transparent 100%)," +
              "radial-gradient(1.8px 1.8px at 50% 18%, rgba(255,255,255,0.55) 0%, transparent 100%)," +
              "radial-gradient(1px 1px at 68% 55%, rgba(255,255,255,0.45) 0%, transparent 100%)," +
              "radial-gradient(2px 2px at 80% 30%, rgba(255,255,255,0.65) 0%, transparent 100%)," +
              "radial-gradient(1.2px 1.2px at 91% 70%, rgba(255,255,255,0.5) 0%, transparent 100%)," +
              "radial-gradient(1.5px 1.5px at 44% 82%, rgba(255,255,255,0.4) 0%, transparent 100%)," +
              "radial-gradient(1px 1px at 22% 85%, rgba(255,255,255,0.4) 0%, transparent 100%)",
          }} />

        <div className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 30%)" }} />

        <div className="relative flex flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:py-9 lg:gap-12">
          <div className="shrink-0 leading-tight pr-2">
            <h3 className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-white sm:whitespace-nowrap">Frontier AI Labs</h3>
            <p className="mt-1 text-[12.5px] sm:text-[13px] text-white/55 sm:whitespace-nowrap">Organizations advancing the state-of-the-art.</p>
          </div>

          <div className="hidden h-12 w-px shrink-0 bg-white/[0.12] sm:block" />

          <div className="flex items-stretch gap-2 min-w-0">
            <div ref={scrollerRef}
              className="flex flex-1 items-stretch overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0"
              style={{ scrollSnapType: "x proximity" }}>
              <div className="flex items-stretch">
                {labs.map((lab, i) => (
                  <div key={lab.id} className="flex shrink-0 items-stretch" style={{ scrollSnapAlign: "start" }}>
                    <Link href={`/startups/${lab.slug}`}
                      className="group flex shrink-0 items-center gap-2.5 px-4 sm:gap-3 sm:px-6 transition-opacity hover:opacity-80 first:pl-0">
                      <div className="shrink-0 transition-transform duration-200 group-hover:scale-[1.06]">
                        <LabMark website={lab.website} logoInitial={lab.logoInitial} logoBg={lab.logoBg} logoColor={lab.logoColor} name={lab.name} />
                      </div>
                      <p className="text-[14px] sm:text-[15px] font-semibold leading-none text-white whitespace-nowrap">{lab.name}</p>
                    </Link>
                    {i < labs.length - 1 && <div className="my-auto h-5 w-px shrink-0 bg-white/[0.10]" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:ml-2 sm:gap-2">
              {canScrollLeft && (
                <button type="button" onClick={() => scrollByPage("left")} aria-label="Scroll left"
                  className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0A0C20] shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition-transform hover:scale-105">
                  <svg width="13" height="13" className="sm:w-[15px] sm:h-[15px]" viewBox="0 0 16 16" fill="none">
                    <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
              {canScrollRight && (
                <button type="button" onClick={() => scrollByPage("right")} aria-label="Scroll right"
                  className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0A0C20] shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition-transform hover:scale-105">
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