"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import type { TimelineMilestone } from "@/data/companyProfile";

type Props = { data: TimelineMilestone[] };

function splitLabel(label: string): { main: string; sub: string } {
  const parts = label.trim().split(" ");
  if (parts.length === 1) return { main: parts[0], sub: "" };
  const sub = parts[parts.length - 1];
  const main = parts.slice(0, -1).join(" ");
  return { main, sub };
}

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);
  return isMobile;
}

function ArrowButton({
  direction,
  visible,
  enabled,
  onClick,
}: {
  direction: "left" | "right";
  visible: boolean;
  enabled: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      suppressHydrationWarning
      onClick={onClick}
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: 34,
        height: 34,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: `1.5px solid ${hovered && enabled ? "#E8474C" : "#E5E7EB"}`,
        background: hovered && enabled
          ? "linear-gradient(135deg, #fff5f5 0%, #ffe4e4 100%)"
          : "#fff",
        cursor: enabled ? "pointer" : "default",
        boxShadow: hovered && enabled
          ? "0 4px 14px rgba(232,71,76,0.13), 0 1px 4px rgba(0,0,0,0.06)"
          : "0 1px 4px rgba(0,0,0,0.06)",
        opacity: visible ? (enabled ? 1 : 0.32) : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "all 0.18s ease",
        outline: "none",
        padding: 0,
      }}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke={hovered && enabled ? "#E8474C" : "#9CA3AF"}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: "stroke 0.18s" }}
      >
        {direction === "left"
          ? <polyline points="15 18 9 12 15 6" />
          : <polyline points="9 18 15 12 9 6" />}
      </svg>
    </button>
  );
}

export default function CompanyTimeline({ data }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [wrapperHovered, setWrapperHovered] = useState(false);
  const isMobile = useIsMobile();

  const ITEM_W  = isMobile ? 108 : 140;
  const DOT_R   = isMobile ? 4.5 : 5.5;
  const RING_R  = DOT_R + 5;
  const ABOVE_H = isMobile ? 34 : 40;
  const BELOW_H = isMobile ? 46 : 54;
  const LINE_Y  = ABOVE_H;
  const trackH  = ABOVE_H + 1 + BELOW_H;

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    setTimeout(checkScroll, 80);
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    el.addEventListener("scroll", checkScroll, { passive: true });
    return () => { el.removeEventListener("scroll", checkScroll); ro.disconnect(); };
  }, [checkScroll, ITEM_W]);

  function scroll(dir: "left" | "right") {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -(ITEM_W * 4) : ITEM_W * 4,
      behavior: "smooth",
    });
  }

  return (
    <section
      className="tl-section"
      style={{ background: "#fff", borderBottom: "1px solid #EBEBEB", padding: "28px 0 32px" }}
    >
      <style>{`
        .tl-scroll::-webkit-scrollbar { display: none; }

        @media (max-width: 1024px) {
          .tl-section { padding: 24px 0 28px !important; }
          .tl-header  { padding-inline: 24px !important; margin-bottom: 26px !important; }
        }
        @media (max-width: 640px) {
          .tl-section { padding: 20px 0 24px !important; }
          .tl-header  { padding-inline: 16px !important; margin-bottom: 20px !important; }
          .tl-title   { font-size: 15px !important; }
          .tl-viewfull { font-size: 12px !important; }
        }
      `}</style>

      {/* ── Header ── */}
      <div
        className="tl-header"
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingInline: 36, marginBottom: 32,
        }}
      >
        <span className="tl-title" style={{ fontSize: 18, fontWeight: 700, color: "#0D1117" }}>
          Company Timeline
        </span>
        <a
          href="#"
          className="tl-viewfull"
          style={{
            fontSize: 13, fontWeight: 500, color: "#FF5A5F",
            textDecoration: "none", display: "flex", alignItems: "center",
            gap: 4, whiteSpace: "nowrap",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.7")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          View full timeline
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="#FF5A5F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* ── Track row ── */}
      <div
        ref={wrapperRef}
        style={{ display: "flex", alignItems: "center", gap: 0, paddingInline: 0 }}
        onMouseEnter={() => setWrapperHovered(true)}
        onMouseLeave={() => setWrapperHovered(false)}
      >
        {/* Scrollable track */}
        <div style={{ flex: 1, overflow: "hidden", minWidth: 0, position: "relative" }}>
          <div style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", zIndex: 10 }}>
            <ArrowButton
              direction="left"
              visible={wrapperHovered}
              enabled={canLeft}
              onClick={() => scroll("left")}
            />
          </div>
          <div style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", zIndex: 10 }}>
            <ArrowButton
              direction="right"
              visible={wrapperHovered}
              enabled={canRight}
              onClick={() => scroll("right")}
            />
          </div>
          <div
            ref={scrollRef}
            className="tl-scroll"
            style={{ overflowX: "auto", overflowY: "visible", scrollbarWidth: "none", paddingInline: 36 }}
          >
            <div
              style={{
                position: "relative",
                height: trackH,
                minWidth: data.length * ITEM_W,
                display: "flex",
              }}
            >
              {/* Baseline */}
              <div style={{
                position: "absolute",
                left: 0, right: 0,
                top: LINE_Y,
                height: 1.5,
                background: "linear-gradient(90deg, transparent 0%, #E5E7EB 4%, #E5E7EB 96%, transparent 100%)",
                zIndex: 0,
              }} />

              {/* Milestones */}
              {data.map((m, i) => {
                const { main, sub } = splitLabel(m.label);
                return (
                  <div
                    key={`${m.year}-${i}`}
                    style={{
                      width: ITEM_W,
                      flexShrink: 0,
                      position: "relative",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    {/* Year — above line */}
                    <span style={{
                      position: "absolute",
                      top: LINE_Y - 8 - (isMobile ? 14 : 16),
                      fontSize: isMobile ? 10 : 11.5,
                      fontWeight: 700,
                      color: "#6B7280",
                      letterSpacing: "0.02em",
                      lineHeight: 1,
                      whiteSpace: "nowrap",
                    }}>
                      {m.year}
                    </span>

                    {/* Outer ring */}
                    <div style={{
                      position: "absolute",
                      top: LINE_Y - RING_R,
                      width: RING_R * 2,
                      height: RING_R * 2,
                      borderRadius: "50%",
                      background: "rgba(255, 90, 95, 0.12)",
                      zIndex: 1,
                    }} />

                    {/* Dot */}
                    <div style={{
                      position: "absolute",
                      top: LINE_Y - DOT_R,
                      width: DOT_R * 2,
                      height: DOT_R * 2,
                      borderRadius: "50%",
                      background: "#FF5A5F",
                      boxShadow: "0 0 0 2px #fff",
                      zIndex: 2,
                    }} />

                    {/* Label — below line */}
                    <div style={{
                      position: "absolute",
                      top: LINE_Y + RING_R + 8,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 2,
                      paddingInline: 4,
                    }}>
                      <span style={{
                        fontSize: isMobile ? 10.5 : 12,
                        fontWeight: 700,
                        color: "#111827",
                        textAlign: "center",
                        lineHeight: 1.35,
                        whiteSpace: "nowrap",
                      }}>
                        {main}
                      </span>
                      {sub && (
                        <span style={{
                          fontSize: isMobile ? 9.5 : 10.5,
                          fontWeight: 400,
                          color: "#9CA3AF",
                          textAlign: "center",
                          lineHeight: 1.3,
                          whiteSpace: "nowrap",
                        }}>
                          {sub}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        </div>
    </section>
  );
}