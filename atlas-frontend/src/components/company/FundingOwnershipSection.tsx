"use client";

import React, { useState, useEffect } from "react";
import type { FundingRound, FundingStats, OwnershipEntry } from "@/data/companyProfile";

type Props = {
  fundingRounds: FundingRound[];
  fundingStats: FundingStats;
  ownership: OwnershipEntry[];
  companyLogoUrl: string;
  companyName: string;
};

const CORAL = "#FF5A5F";
const CORAL_BG = "#FFF1F1";

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);
  return isMobile;
}

function parseAmountToM(s: string) {
  const n = parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
  if (s.includes("B")) return n * 1000;
  if (s.includes("K")) return n / 1000;
  return n;
}

function niceNum(range: number, round: boolean) {
  const exponent = Math.floor(Math.log10(range || 1));
  const fraction = range / Math.pow(10, exponent);
  let niceFraction: number;
  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }
  return niceFraction * Math.pow(10, exponent);
}

function getNiceTicks(maxValue: number, tickCount = 4) {
  if (maxValue <= 0) return { ticks: [0], niceMax: 1 };
  const niceRange = niceNum(maxValue, false);
  const tickSpacing = niceNum(niceRange / (tickCount - 1), true);
  const niceMax = Math.ceil(maxValue / tickSpacing) * tickSpacing;
  const ticks: number[] = [];
  for (let v = 0; v <= niceMax + 1e-9; v += tickSpacing) {
    ticks.push(Math.round(v * 100) / 100);
  }
  return { ticks, niceMax };
}

function formatM(v: number) {
  if (v === 0) return "$0";
  if (v >= 1000) {
    const b = v / 1000;
    return "$" + (b % 1 === 0 ? b.toFixed(0) : b.toFixed(1)) + "B";
  }
  return "$" + (v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)) + "M";
}

function StatRow({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
      <span style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 700, color: valueColor ?? "#111827" }}>{value}</span>
    </div>
  );
}

export default function FundingOwnershipSection({
  fundingRounds,
  fundingStats,
  ownership,
  companyLogoUrl,
  companyName,
}: Props) {
  const isMobile = useIsMobile();

  // Guard: if both sides are empty, render nothing
if (!fundingRounds?.length && !ownership?.length) return null;

  return (
    <div style={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      background: "#fff",
      border: "1px solid #F0F0F0",
      borderRadius: 16,
      padding: isMobile ? "16px 14px" : "20px 22px",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      boxSizing: "border-box",
    }}>
      {isMobile ? (
        /* ── MOBILE: stacked, each section has its own header ── */
        <>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 14 }}>
              Funding Timeline
            </div>
            <FundingView rounds={fundingRounds} stats={fundingStats} isMobile={isMobile} compact />
          </div>
          <div style={{ height: 1, background: "#F0F0F0", margin: "4px 0 20px" }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 14 }}>
              Ownership Structure
            </div>
            <OwnershipView
              data={ownership}
              companyLogoUrl={companyLogoUrl}
              companyName={companyName}
              isMobile={isMobile}
            />
          </div>
        </>
      ) : (
        /* ── DESKTOP: side-by-side ── */
        <>
          {/* Headers row */}
          <div style={{ display: "flex", gap: 0, marginBottom: 16, flexShrink: 0 }}>
            {fundingRounds?.length > 0 && (
  <div style={{ flex: "0 0 55%", display: "flex", alignItems: "center", justifyContent: "space-between", paddingRight: 18 }}>
    <span style={{ fontSize: 15, fontWeight: 700, color: "#111827", letterSpacing: "-0.01em" }}>
      Funding Timeline
    </span>
    <button style={{
      display: "flex", alignItems: "center", gap: 4,
      background: "none", border: "none", padding: 0,
      cursor: "pointer", fontSize: 11, fontWeight: 600, color: CORAL,
    }}>
      View funding history →
    </button>
  </div>
)}
{fundingRounds?.length > 0 && ownership?.length > 0 && (
  <div style={{ width: 1, background: "#F0F0F0", margin: "0 18px", flexShrink: 0 }} />
)}
{ownership?.length > 0 && (
  <div style={{ flex: 1 }}>
    <span style={{ fontSize: 15, fontWeight: 700, color: "#111827", letterSpacing: "-0.01em" }}>
      Ownership Structure
    </span>
  </div>
)}
          </div>

          {/* Content row */}
          <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 0 }}>
            {fundingRounds?.length > 0 && (
  <div style={{ flex: "0 0 55%", minWidth: 0, display: "flex", flexDirection: "column" }}>
    <FundingView rounds={fundingRounds} stats={fundingStats} isMobile={isMobile} compact />
  </div>
)}
{fundingRounds?.length > 0 && ownership?.length > 0 && (
  <div style={{ width: 1, background: "#F0F0F0", margin: "0 18px", flexShrink: 0 }} />
)}
{ownership?.length > 0 && (
  <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
    <OwnershipView
      data={ownership}
      companyLogoUrl={companyLogoUrl}
      companyName={companyName}
      isMobile={isMobile}
    />
  </div>
)}
          </div>
        </>
      )}
    </div>
  );
}

function FundingView({
  rounds, stats, isMobile, compact,
}: {
  rounds: FundingRound[];
  stats: FundingStats;
  isMobile: boolean;
  compact?: boolean;
}) {
  const latest = rounds[rounds.length - 1] ?? null;
  const values = rounds.map((r) => parseAmountToM(r.amount));
  const rawMax = Math.max(...values, 0);
  const { ticks, niceMax } = getNiceTicks(rawMax, 4);

  const W = isMobile ? 300 : 360;
  const H = isMobile ? 150 : 160;
  const PAD = { top: 22, right: 10, bottom: 22, left: 36 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const xScale = (i: number) =>
    rounds.length > 1
      ? PAD.left + (i / (rounds.length - 1)) * chartW
      : PAD.left + chartW / 2;

  const yScale = (v: number) => PAD.top + chartH - (v / niceMax) * chartH;

  const pathD = values.map((v, i) => {
    const x = xScale(i); const y = yScale(v);
    if (i === 0) return "M " + x + " " + y;
    const prevX = xScale(i - 1); const prevY = yScale(values[i - 1]);
    const cpX = (prevX + x) / 2;
    return "C " + cpX + " " + prevY + ", " + cpX + " " + y + ", " + x + " " + y;
  }).join(" ");

  const firstX = xScale(0);
  const lastX = xScale(rounds.length - 1);
  const bottomY = PAD.top + chartH;
  const fillD = pathD + " L " + lastX + " " + bottomY + " L " + firstX + " " + bottomY + " Z";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Stats */}
      <div style={{ display: "flex", gap: 10, alignItems: "stretch", flexShrink: 0 }}>
        <div style={{
          border: "1px solid #EFEFEF", borderRadius: 10,
          padding: "10px 14px", background: "#FAFAFA", minWidth: 0,
        }}>
          <div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 500, marginBottom: 4 }}>Total Funding</div>
          <div style={{
            fontSize: compact ? 22 : 28, fontWeight: 800, color: CORAL,
            letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 3, whiteSpace: "nowrap",
          }}>
            {stats.totalFunding}
          </div>
          <div style={{ fontSize: 10, color: "#9CA3AF" }}>
            {rounds.length} rounds · {stats.totalInvestors} investors
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-evenly", flex: 1, gap: 4, border: "1px solid #EFEFEF", borderRadius: 10, padding: "10px 14px", background: "#FAFAFA" }}>
          <StatRow label="Latest Round"  value={latest?.round  ?? "—"} />
<StatRow label="Latest Amount" value={latest?.amount ?? "—"} valueColor={CORAL} />
        </div>
      </div>

       {rounds.length > 0 && (
        <>
          {/* Chart */}
          <div style={{ width: "100%" }}>
            <svg
              viewBox={"0 0 " + W + " " + H}
              width="100%" height="100%"
              style={{ display: "block" }}
              preserveAspectRatio="xMidYMid meet"
            >
          <defs>
            <linearGradient id="fogFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CORAL} stopOpacity="0.20" />
              <stop offset="100%" stopColor={CORAL} stopOpacity="0.00" />
            </linearGradient>
          </defs>
          {ticks.map((v, idx) => {
            const y = yScale(v);
            return (
              <g key={idx}>
                <line x1={PAD.left} x2={W - PAD.right} y1={y} y2={y} stroke="#F3F4F6" strokeWidth={1} />
                <text x={PAD.left - 5} y={y + 3.5} textAnchor="end" fontSize={8} fill="#D1D5DB" fontFamily="Inter, sans-serif">
                  {formatM(v)}
                </text>
              </g>
            );
          })}
          <path d={fillD} fill="url(#fogFill)" />
          <path d={pathD} fill="none" stroke={CORAL} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          {rounds.map((r, i) => {
  const x = xScale(i); const y = yScale(values[i]);
  const isLast = i === rounds.length - 1;
  return (
    <g key={i} style={{ cursor: "pointer" }}>
      {/* Invisible wide hit area */}
      <rect
        x={x - 20} y={PAD.top}
        width={40} height={chartH}
        fill="transparent"
        onMouseEnter={e => {
          const g = e.currentTarget.parentElement;
          if (!g) return;
          (g.querySelector(".dot") as SVGCircleElement)?.setAttribute("r", isLast ? "7" : "6");
          (g.querySelector(".ripple") as SVGCircleElement)?.setAttribute("opacity", "1");
          (g.querySelector(".label") as SVGTextElement)?.setAttribute("fill", CORAL);
          (g.querySelector(".vline") as SVGLineElement)?.setAttribute("opacity", "1");
          (g.querySelector(".tooltip-bg") as SVGRectElement)?.setAttribute("opacity", "1");
          (g.querySelector(".tooltip-text") as SVGTextElement)?.setAttribute("opacity", "1");
          (g.querySelector(".tooltip-sub") as SVGTextElement)?.setAttribute("opacity", "1");
        }}
        onMouseLeave={e => {
          const g = e.currentTarget.parentElement;
          if (!g) return;
          (g.querySelector(".dot") as SVGCircleElement)?.setAttribute("r", isLast ? "5" : "4");
          (g.querySelector(".ripple") as SVGCircleElement)?.setAttribute("opacity", "0");
          (g.querySelector(".label") as SVGTextElement)?.setAttribute("fill", "#111827");
          (g.querySelector(".vline") as SVGLineElement)?.setAttribute("opacity", "0");
          (g.querySelector(".tooltip-bg") as SVGRectElement)?.setAttribute("opacity", "0");
          (g.querySelector(".tooltip-text") as SVGTextElement)?.setAttribute("opacity", "0");
          (g.querySelector(".tooltip-sub") as SVGTextElement)?.setAttribute("opacity", "0");
        }}
      />
      {/* Vertical guide line */}
      <line
        className="vline"
        x1={x} x2={x} y1={PAD.top} y2={PAD.top + chartH}
        stroke={CORAL} strokeWidth={1} strokeDasharray="3 3"
        opacity={0}
        style={{ transition: "opacity 0.15s" }}
      />
      {/* Ripple ring */}
      <circle
        className="ripple"
        cx={x} cy={y} r={isLast ? 11 : 9}
        fill="none" stroke={CORAL} strokeWidth={1}
        opacity={0}
        style={{ transition: "opacity 0.15s" }}
      />
      {/* Dot */}
      <circle
        className="dot"
        cx={x} cy={y} r={isLast ? 5 : 4}
        fill="#fff" stroke={CORAL} strokeWidth={2}
        style={{ transition: "r 0.15s" }}
      />
      {/* Amount label */}
      <text
        className="label"
        x={x} y={y - 14}
        textAnchor="middle" fontSize={isLast ? 10 : 8.5}
        fontWeight="700" fill="#111827"
        fontFamily="Inter, sans-serif"
        style={{ transition: "fill 0.15s" }}
      >
        {r.amount}
      </text>
      {/* Tooltip box */}
      <rect
        className="tooltip-bg"
        x={x - 28} y={PAD.top + 2}
        width={56} height={28}
        rx={5} fill="#111827"
        opacity={0}
        style={{ transition: "opacity 0.15s" }}
      />
      <text
        className="tooltip-text"
        x={x} y={PAD.top + 12}
        textAnchor="middle" fontSize={8.5}
        fontWeight="700" fill="#fff"
        fontFamily="Inter, sans-serif"
        opacity={0}
        style={{ transition: "opacity 0.15s" }}
      >
        {r.round}
      </text>
      <text
        className="tooltip-sub"
        x={x} y={PAD.top + 23}
        textAnchor="middle" fontSize={8}
        fill="#9CA3AF" fontFamily="Inter, sans-serif"
        opacity={0}
        style={{ transition: "opacity 0.15s" }}
      >
        {r.year}
      </text>
      {/* Year label */}
      <text x={x} y={PAD.top + chartH + 15} textAnchor="middle" fontSize={8.5} fill="#9CA3AF" fontFamily="Inter, sans-serif">
        {r.year}
      </text>
    </g>
  );
})}
        </svg>
      </div>

      {/* Round cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(" + rounds.length + ", minmax(0, 1fr))",
        gap: 6, flexShrink: 0,
      }}>
        {rounds.map((r, i) => {
          const isLatest = i === rounds.length - 1;
          return (
            <div key={i} style={{
              border: "1.5px solid " + (isLatest ? "#FFD0D1" : "#F0F0F0"),
              background: isLatest ? CORAL_BG : "#fff",
              borderRadius: 8, padding: "7px 4px",
              textAlign: "center", display: "flex", flexDirection: "column", gap: 2,
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#111827" }}>{r.round}</div>
              <div style={{ fontSize: 9, color: "#9CA3AF" }}>{r.year}</div>
              <div style={{ fontSize: 11, fontWeight: 800, color: CORAL }}>{r.amount}</div>
            </div>
              );
            })}
          </div>
        </>  
      )}     
    </div>   
  );
}

function OwnershipView({
  data, companyLogoUrl, companyName, isMobile,
}: {
  data: OwnershipEntry[];
  companyLogoUrl: string;
  companyName: string;
  isMobile: boolean;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sorted = [...data].sort((a, b) => b.percentage - a.percentage);
  const CORAL_SHADES = ["#FF5A5F", "#FF8C8F", "#FFB5B7", "#FFCDD0"];
  const entries = sorted.map((e, i) => ({ ...e, color: CORAL_SHADES[i] ?? e.color }));

  const total = entries.reduce((s, e) => s + e.percentage, 0);
  const R = isMobile ? 80 : 95;
  const r = isMobile ? 50 : 58;
  const cx = isMobile ? 95 : 110;
  const cy = isMobile ? 95 : 110;
  const SIZE = isMobile ? 190 : 220;
  const GAP_DEG = 2;

  function polarToXY(angleDeg: number, radius: number) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  }

  function arcPath(startDeg: number, endDeg: number, outerR: number, innerR: number) {
    const s1 = polarToXY(startDeg, outerR);
    const e1 = polarToXY(endDeg, outerR);
    const s2 = polarToXY(endDeg, innerR);
    const e2 = polarToXY(startDeg, innerR);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return [
      `M ${s1.x} ${s1.y}`,
      `A ${outerR} ${outerR} 0 ${large} 1 ${e1.x} ${e1.y}`,
      `L ${s2.x} ${s2.y}`,
      `A ${innerR} ${innerR} 0 ${large} 0 ${e2.x} ${e2.y}`,
      "Z",
    ].join(" ");
  }

  let cursor = 0;
  const segments = entries.map((entry, i) => {
    const deg = (entry.percentage / total) * (360 - GAP_DEG * entries.length);
    const start = cursor + GAP_DEG * i;
    const end = start + deg;
    cursor += deg;
    return { entry, start, end, index: i };
  });

  const hovered = hoveredIndex !== null ? entries[hoveredIndex] : null;

  return (
    <div style={{
  display: "flex", flexDirection: "column", alignItems: "center", gap: 0,
  height: "100%", justifyContent: "center",
}}>
      {/* Donut */}
      <div style={{ position: "relative", width: SIZE, height: SIZE, flexShrink: 0 }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} style={{ display: "block" }}>
          {segments.map(({ entry, start, end, index }) => {
            const isHov = hoveredIndex === index;
            const outerR = isHov ? R + 6 : R;
            return (
              <path
                key={index}
                d={arcPath(start, end, outerR, r)}
                fill={entry.color}
                opacity={hoveredIndex === null || isHov ? 1 : 0.6}
                style={{ cursor: "pointer", transition: "all 0.15s ease" }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
        }}>
          {hovered ? (
            <>
              <span style={{ fontSize: 22, fontWeight: 800, color: hovered.color, lineHeight: 1 }}>
                {hovered.percentage}%
              </span>
              <span style={{ fontSize: 10, color: "#9CA3AF", marginTop: 3, fontWeight: 500, textAlign: "center", maxWidth: 70 }}>
                {hovered.label}
              </span>
            </>
          ) : (
            <img src={companyLogoUrl} alt={companyName} style={{ width: 54, height: 54, objectFit: "contain" }} />
          )}
        </div>
      </div>

      {/* Legend 2×2 */}
      <div style={{
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px 20px",
  width: "100%",
  maxWidth: isMobile ? 280 : 260,
  marginTop: 20,
}}>
        {entries.map((entry, i) => (
          <div
            key={i}
            style={{ display: "flex", alignItems: "center", gap: 7, cursor: "default" }}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div style={{
              width: 10, height: 10, borderRadius: "50%",
              background: entry.color, flexShrink: 0,
            }} />
            <span style={{ fontSize: 12, color: "#374151", fontWeight: 500, whiteSpace: "nowrap" }}>
              {entry.label}
            </span>
            <span style={{
              fontSize: 12, fontWeight: 700,
              color: hoveredIndex === i ? entry.color : "#111827",
              marginLeft: "auto", transition: "color 0.15s",
            }}>
              {entry.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}