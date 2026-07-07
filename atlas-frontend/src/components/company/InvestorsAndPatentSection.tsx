"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import type {
  InvestorsByRound,
  Investor,
  PatentStats,
  PatentTrendPoint,
  PatentStatusSlice,
} from "@/data/companyProfile";

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

type Props = {
  investors: InvestorsByRound[];
  patentStats: PatentStats;
  patentTrend: PatentTrendPoint[];
  patentStatus: PatentStatusSlice[];
};

type FlatInvestor = Investor & { rounds: string[] };

// Hook: detects phone-width viewport so SVG chart dimensions can adapt.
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

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────

const LOGO_BG_PALETTE = [
  "#FFF1EE", "#EEF9F1", "#F2F0FE", "#F6F0FF",
  "#FFF7E6", "#E9F6FF", "#FFF0F5", "#F0FBF6",
];
function logoBg(i: number) { return LOGO_BG_PALETTE[i % LOGO_BG_PALETTE.length]; }

function bestInvestment(inv: Investor): string {
  if (inv.investment && inv.investment.trim().startsWith("$")) return inv.investment;
  if (inv.investment && /^\d{4}$/.test(inv.investment.trim())) return "Undisclosed";
  if (inv.investment) return inv.investment;
  return "Undisclosed";
}

function flattenInvestors(data: InvestorsByRound[]): FlatInvestor[] {
  const map = new Map<string, FlatInvestor>();
  data.forEach((group) => {
    group.investors.forEach((inv) => {
      const existing = map.get(inv.name);
      if (!existing) {
        map.set(inv.name, { ...inv, rounds: [group.round] });
        return;
      }
      existing.rounds.push(group.round);
      const existingHas$ = existing.investment?.trim().startsWith("$");
      const incomingHas$ = inv.investment?.trim().startsWith("$");
      if (!existingHas$ && incomingHas$) {
        existing.investment = inv.investment;
        existing.investmentLabel = inv.investmentLabel;
      }
    });
  });
  return Array.from(map.values());
}

// ─────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────

function IconGroup() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="8" r="3" fill="#FF5A5F" />
      <circle cx="16" cy="8" r="3" fill="#FF9B9E" />
      <path d="M2 20c0-3 2.5-5.5 6-5.5s6 2.5 6 5.5" stroke="#FF5A5F" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 20c0-3 2.5-5.5 6-5.5s6 2.5 6 5.5" stroke="#FF9B9E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#FF5A5F" strokeWidth="1.8" />
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="#FF5A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconPending() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="6" cy="6" r="2" fill="#FFAA5A" />
      <circle cx="18" cy="6" r="2" fill="#FFAA5A" />
      <circle cx="12" cy="18" r="2" fill="#FFAA5A" />
      <path d="M7.5 7.5L11 16M16.5 7.5L13 16" stroke="#FFAA5A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function IconFamilies() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="7" cy="8" r="2.5" fill="#9B8CFF" />
      <circle cx="17" cy="8" r="2.5" fill="#B7ACFF" />
      <path d="M2.5 19c0-2.8 2-5 4.5-5s4.5 2.2 4.5 5" stroke="#9B8CFF" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12.5 19c0-2.8 2-5 4.5-5s4.5 2.2 4.5 5" stroke="#B7ACFF" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// PATENT STAT CARD
// ─────────────────────────────────────────────

function PatentStatCard({
  icon, iconBg, value, label,
}: { icon: React.ReactNode; iconBg: string; value: number; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="pat-stat-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "#fff",
        border: `1px solid ${hovered ? "rgba(255,90,95,0.25)" : "rgba(0,0,0,0.06)"}`,
        borderRadius: 12,
        padding: "11px 13px",
        cursor: "default",
        transition: "all 0.22s ease",
        flex: 1,
        boxShadow: hovered
          ? "0 4px 20px 0 rgba(255,90,95,0.18), 0 1px 6px 0 rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,1)"
          : "0 2px 10px 0 rgba(0,0,0,0.06), 0 1px 3px 0 rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,1)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          background: iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#0D1117", lineHeight: 1 }}>
          {value.toLocaleString()}
        </div>
        <div style={{ fontSize: 11, color: "#8A8F98", marginTop: 3 }}>{label}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PATENT TREND CHART
// ─────────────────────────────────────────────

function PatentTrendChart({ trend, totalPatents, isMobile }: { trend: PatentTrendPoint[]; totalPatents: number; isMobile: boolean }) {
  const chartW = isMobile ? 320 : 420;
  const chartH = isMobile ? 170 : 190;
  const pad = isMobile
    ? { top: 22, right: 8, bottom: 22, left: 24 }
    : { top: 24, right: 12, bottom: 24, left: 28 };
  const innerW = chartW - pad.left - pad.right;
  const innerH = chartH - pad.top - pad.bottom;

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const cumulative = useMemo(() => {
    let running = 0;
    return trend.map((p) => { running += p.applications; return { year: p.year, total: running }; });
  }, [trend]);

  const maxVal = useMemo(() => {
    const max = Math.max(totalPatents, ...cumulative.map((d) => d.total));
    return Math.max(100, Math.ceil(max / 100) * 100);
  }, [cumulative, totalPatents]);

  const pts = useMemo(() => cumulative.map((d, i) => ({
    x: pad.left + (cumulative.length === 1 ? 0 : (i / (cumulative.length - 1)) * innerW),
    y: pad.top + innerH - (d.total / maxVal) * innerH,
    year: d.year,
    total: d.total,
  })), [cumulative, innerH, innerW, maxVal, pad.left, pad.top]);

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = pts.length > 0
    ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(pad.top + innerH).toFixed(1)} L${pts[0].x.toFixed(1)},${(pad.top + innerH).toFixed(1)} Z`
    : "";

  const gridLines = [0, 1, 2, 3, 4].map((i) => ({
    value: Math.round(maxVal - (maxVal / 4) * i),
    y: pad.top + (innerH / 4) * i,
  }));

  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 2 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#5B6270" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#FF5A5F", display: "inline-block" }} />
          Total Patents
        </span>
      </div>
      <svg viewBox={`0 0 ${chartW} ${chartH}`} width="100%" style={{ display: "block", overflow: "visible" }}>
        <defs>
          <linearGradient id="patGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
          </linearGradient>
        </defs>
        {gridLines.map((g, i) => (
          <g key={i}>
            <line x1={pad.left} x2={chartW - pad.right} y1={g.y} y2={g.y} stroke="#F0F0F0" strokeWidth={1} />
            <text x={pad.left - 4} y={g.y + 4} fontSize={9} fill="#C0C0C0" textAnchor="end">{g.value}</text>
          </g>
        ))}
        {areaPath && <path d={areaPath} fill="url(#patGrad)" />}
        {linePath && <path d={linePath} fill="none" stroke="#FF5A5F" strokeWidth={2} />}
        {pts.map((p, i) => {
  const isHov = hoveredIdx === i;

  const tipW = 60;
  const tipX = Math.min(
    Math.max(p.x - tipW / 2, pad.left),
    chartW - pad.right - tipW
  );

  return (
    <g key={i}>
      {/* Glow rings */}
      <circle
        cx={p.x} cy={p.y}
        r={isHov ? 16 : 0}
        fill="#FF5A5F"
        opacity={isHov ? 0.07 : 0}
        style={{ transition: "r 0.25s ease, opacity 0.25s ease" }}
      />
      <circle
        cx={p.x} cy={p.y}
        r={isHov ? 9 : 0}
        fill="#FF5A5F"
        opacity={isHov ? 0.12 : 0}
        style={{ transition: "r 0.25s ease, opacity 0.25s ease" }}
      />

      {/* Dot */}
      <circle
        cx={p.x} cy={p.y}
        r={isHov ? 5 : 3}
        fill="#fff"
        stroke="#FF5A5F"
        strokeWidth={isHov ? 2.2 : 1.8}
        style={{ transition: "r 0.2s ease, stroke-width 0.2s ease" }}
      />

      {/* Tooltip */}
      <g style={{
        opacity: isHov ? 1 : 0,
        transform: isHov ? "translateY(0px)" : "translateY(4px)",
        transition: "opacity 0.2s ease, transform 0.2s ease",
        pointerEvents: "none",
      }}>
        <rect
          x={tipX} y={p.y - 50}
          width={tipW} height={30}
          rx={7}
          fill="#0D1117"
        />
        <polygon
          points={`${p.x - 5},${p.y - 21} ${p.x + 5},${p.y - 21} ${p.x},${p.y - 14}`}
          fill="#0D1117"
        />
        <text
          x={tipX + tipW / 2} y={p.y - 37}
          textAnchor="middle"
          fontSize={10} fontWeight={700}
          fill="#FF5A5F"
          fontFamily="Inter, sans-serif"
        >
          {p.total} patents
        </text>
        <text
          x={tipX + tipW / 2} y={p.y - 25}
          textAnchor="middle"
          fontSize={8.5}
          fill="#9CA3AF"
          fontFamily="Inter, sans-serif"
        >
          {p.year}
        </text>
      </g>

      {/* Year label */}
      <text
        x={p.x} y={chartH - 2}
        fontSize={9}
        fill={isHov ? "#FF5A5F" : "#C0C0C0"}
        textAnchor="middle"
        style={{ transition: "fill 0.2s ease" }}
      >
        {p.year}
      </text>

      {/* Hit area */}
      <rect
        x={p.x - 18} y={pad.top}
        width={36} height={innerH + 20}
        fill="transparent"
        style={{ cursor: "pointer" }}
        onMouseEnter={() => setHoveredIdx(i)}
        onMouseLeave={() => setHoveredIdx(null)}
      />
    </g>
  );
})}
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────
// PATENT STATUS BAR
// ─────────────────────────────────────────────

function PatentStatusBar({ status }: { status: PatentStatusSlice[] }) {
  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: "#0D1117", marginBottom: 8 }}>
        Patent Status Distribution
      </div>
      <div style={{ display: "flex", width: "100%", height: 7, borderRadius: 999, overflow: "hidden", marginBottom: 10 }}>
        {status.map((s, i) => (
          <div key={i} style={{ width: `${s.percentage}%`, background: s.color }} title={`${s.label} ${s.percentage}%`} />
        ))}
      </div>
      <div className="pat-status-legend" style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
        {status.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, display: "inline-block" }} />
            <span style={{ fontSize: 11.5, color: "#5B6270" }}>{s.label}</span>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: s.color }}>{s.percentage.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// INVESTOR CARD
// ─────────────────────────────────────────────

function InvestorCard({ inv, index }: { inv: FlatInvestor; index: number }) {
  const [hovered, setHovered] = useState(false);
  const amount = bestInvestment(inv);

  return (
    <Link
  href={`/investors/${inv.name.toLowerCase().replace(/\s+/g, "-")}`}
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
  style={{
    background: hovered ? "#FFF8F8" : "#fff",
    border: `1px solid ${hovered ? "#FFCDD0" : "#EBEBEB"}`,
    borderRadius: 14,
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    gap: 14,
    cursor: "pointer",
    transition: "all 0.18s ease",
    minWidth: 0,
    textDecoration: "none",
  }}
>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          background: logoBg(index),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          overflow: "hidden",
          border: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={inv.logoUrl} alt={inv.name} width={60} height={60} style={{ objectFit: "contain" }} />
      </div>

      <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 1 }}>
        <div
          style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: "#0D1117",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            lineHeight: 1.2,
          }}
        >
          {inv.name}
        </div>
        <div style={{ fontSize: 11, color: "#8A8F98", marginTop: 3 }}>
          Total Investment
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#FF5A5F", marginTop: 1 }}>
          {amount}
        </div>
      </div>
    </Link>
  );
}

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────

export default function InvestorsAndPatentSection({ investors, patentStats, patentTrend, patentStatus }: Props) {
  const flatInvestors = useMemo(() => flattenInvestors(investors), [investors]);
  const isMobile = useIsMobile();

  const filterOptions = useMemo(() => {
    const types = Array.from(new Set(flatInvestors.map((i) => i.type)));
    return ["All", ...types];
  }, [flatInvestors]);

  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filtered = useMemo(
    () => activeFilter === "All" ? flatInvestors : flatInvestors.filter((i) => i.type === activeFilter),
    [flatInvestors, activeFilter],
  );

  // On phone, drop from 2 columns to 1 so cards keep breathing room —
  // that changes rows-per-card-height, so recompute visible scroll area.
  const CARD_HEIGHT = 82;
  const GAP = 10;
  const VISIBLE_ROWS = isMobile ? 4 : 3;
  const scrollAreaHeight = VISIBLE_ROWS * CARD_HEIGHT + (VISIBLE_ROWS - 1) * GAP;


  const hasPatentData = patentStats && patentStats.totalPatents > 0;
if (!flatInvestors.length && !hasPatentData) return null;
  return (
    <>
      <style>{`
        .ips-scroll::-webkit-scrollbar { display: none; }
        .ips-scroll { scrollbar-width: none; -ms-overflow-style: none; }
        .ips-pill-scroll::-webkit-scrollbar { display: none; }
        .ips-pill-scroll { scrollbar-width: none; -ms-overflow-style: none; }

        .ips-outer {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 16px;
          margin-top: 24px;
          align-items: stretch;
        }
        .ips-panel {
          background: #fff;
          border: 1px solid #EBEBEB;
          border-radius: 16px;
          padding: 18px;
          display: flex;
          flex-direction: column;
        }
        .ips-investor-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${GAP}px;
        }
        .ips-patent-grid {
          display: grid;
          grid-template-columns: 140px 1fr;
          gap: 14px;
          align-items: stretch;
          flex: 1;
        }
        .ips-stat-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        /* ── Tablet: stack the two panels ── */
        @media (max-width: 900px) {
          .ips-outer { grid-template-columns: 1fr !important; }
        }

        /* ── Phone ── */
        @media (max-width: 640px) {
          .ips-panel { padding: 14px !important; border-radius: 14px !important; }
          .ips-investor-grid { grid-template-columns: 1fr !important; }
          .ips-patent-grid { grid-template-columns: 1fr !important; }
          .ips-stat-col { flex-direction: row !important; flex-wrap: wrap !important; }
          .pat-stat-card { min-width: calc(50% - 4px) !important; }
          .pat-status-legend { flex-direction: column !important; align-items: flex-start !important; gap: 6px !important; }
        }
      `}</style>

      <div className="ips-outer">
        {/* ── LEFT: INVESTORS ─────────────────── */}
        {flatInvestors.length > 0 && (
          <div className="ips-panel">
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexShrink: 0 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "#0D1117", margin: 0 }}>Investors</h2>
            <span
              style={{ fontSize: 12.5, color: "#FF5A5F", fontWeight: 600, cursor: "pointer", borderBottom: "1px solid transparent", whiteSpace: "nowrap" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderBottomColor = "#FF5A5F")}
              onMouseLeave={(e) => (e.currentTarget.style.borderBottomColor = "transparent")}
            >
              View all investors →
            </span>
          </div>
          

          {/* Filter pills */}
          <div
            className="ips-pill-scroll"
            style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 14, flexShrink: 0 }}
          >
            {filterOptions.map((opt) => {
              const active = opt === activeFilter;
              return (
                <button
                  key={opt}
                  onClick={() => setActiveFilter(opt)}
                  style={{
                    flexShrink: 0,
                    fontSize: 12.5,
                    fontWeight: 600,
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: active ? "none" : "1px solid #EBEBEB",
                    background: active ? "#FF5A5F" : "#fff",
                    color: active ? "#fff" : "#5B6270",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div style={{ flex: 1, overflow: "hidden" }}>
            <div
              className="ips-scroll"
              style={{
                overflowY: "auto",
                maxHeight: scrollAreaHeight,
                marginRight: -1,
                paddingRight: 1,
              }}
            >
              <div className="ips-investor-grid">
                {filtered.map((inv, i) => (
                  <InvestorCard key={inv.name} inv={inv} index={i} />
                ))}
              </div>
              {filtered.length === 0 && (
                <div style={{ fontSize: 13, color: "#8A8F98", padding: "24px 0", textAlign: "center" }}>
                  No investors for this filter.
                </div>
              )}
            </div>
          </div>
        </div>
        )}

        {/* ── RIGHT: PATENT INTELLIGENCE ──────── */}
        {hasPatentData && (
  <div className="ips-panel">
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#0D1117", margin: "0 0 14px 0", flexShrink: 0 }}>
            Patent Intelligence
          </h2>

          <div className="ips-patent-grid">
            <div className="ips-stat-col">
              <PatentStatCard icon={<IconGroup />}    iconBg="#FFF1EE" value={patentStats.totalPatents} label="Total Patents" />
              <PatentStatCard icon={<IconCheck />}    iconBg="#FFF1EE" value={patentStats.granted}      label="Granted" />
              <PatentStatCard icon={<IconPending />}  iconBg="#FFF3E6" value={patentStats.pending}      label="Pending" />
              <PatentStatCard icon={<IconFamilies />} iconBg="#F2F0FE" value={patentStats.families}     label="Families" />
            </div>

            <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
              <PatentTrendChart trend={patentTrend} totalPatents={patentStats.totalPatents} isMobile={isMobile} />
              <PatentStatusBar status={patentStatus} />
            </div>
          </div>
        </div>
        )}
      </div>
    </>
  );
}