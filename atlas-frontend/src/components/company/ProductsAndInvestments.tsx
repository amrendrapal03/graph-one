"use client";

import React from "react";
import type { Product, Investment } from "@/data/companyProfile";

// ─── PILL COLOR MAPS ──────────────────────────────────────────────────────────
const PILL_COLORS: Record<string, { bg: string; text: string }> = {
  "AI Assistant":          { bg: "rgba(16,185,129,0.1)",  text: "#059669" },
  "Foundation Model":      { bg: "rgba(107,114,128,0.1)", text: "#374151" },
  "Coding Agent":          { bg: "rgba(99,102,241,0.1)",  text: "#4F46E5" },
  "Video Generation":      { bg: "rgba(249,115,22,0.1)",  text: "#EA580C" },
  "Video Model":           { bg: "rgba(249,115,22,0.1)",  text: "#EA580C" },
  "AI Operator":           { bg: "rgba(59,130,246,0.1)",  text: "#2563EB" },
  "Multi-Agent System":    { bg: "rgba(16,185,129,0.1)",  text: "#059669" },
  "AI Research":           { bg: "rgba(168,85,247,0.1)",  text: "#7C3AED" },
  "Collaborative Writing": { bg: "rgba(245,158,11,0.1)",  text: "#D97706" },
  "Voice Interaction":     { bg: "rgba(20,184,166,0.1)",  text: "#0D9488" },
  "Business Platform":     { bg: "rgba(236,72,153,0.1)",  text: "#DB2777" },
};

const STAGE_COLORS: Record<string, { bg: string; text: string }> = {
  Seed:        { bg: "rgba(22,163,74,0.1)",   text: "#16a34a" },
  "Series A":  { bg: "rgba(37,99,235,0.1)",   text: "#2563eb" },
  "Series B":  { bg: "rgba(124,58,237,0.1)",  text: "#7c3aed" },
  "Series C":  { bg: "rgba(219,39,119,0.1)",  text: "#db2777" },
  "Series C+": { bg: "rgba(219,39,119,0.1)",  text: "#db2777" },
  "Series F":  { bg: "rgba(239,68,68,0.1)",   text: "#dc2626" },
  Growth:      { bg: "rgba(234,88,12,0.1)",   text: "#ea580c" },
};

function pill(map: Record<string, { bg: string; text: string }>, key: string) {
  return map[key] ?? { bg: "rgba(107,114,128,0.1)", text: "#6B7280" };
}

// ─── LOGO BOX ─────────────────────────────────────────────────────────────────
const BG_PALETTE = [
  "#FFF1EE", "#EEF9F1", "#F2F0FE", "#F6F0FF",
  "#FFF7E6", "#E9F6FF", "#FFF0F5", "#F0FBF6",
];
const TEXT_PALETTE = [
  "#FF5A5F", "#10B981", "#8B5CF6", "#6366F1",
  "#F59E0B", "#3B82F6", "#EC4899", "#14B8A6",
];

function LogoBox({ url, name, index = 0 }: { url?: string; name: string; index?: number }) {
  const [failed, setFailed] = React.useState(false);
  const bg = BG_PALETTE[index % BG_PALETTE.length];
  const color = TEXT_PALETTE[index % TEXT_PALETTE.length];

  return (
    <div
      className="pi-logobox"
      style={{
        width: 64,
        height: 64,
        borderRadius: 14,
        border: "1px solid #F0F0F0",
        overflow: "hidden",
        flexShrink: 0,
        marginBottom: 12,
        background: (!url || failed) ? bg : "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {!failed && url ? (
        <img
          src={url}
          alt={name}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span style={{
          fontSize: 22,
          fontWeight: 800,
          color,
          fontFamily: "Inter, sans-serif",
          lineHeight: 1,
        }}>
          {name[0].toUpperCase()}
        </span>
      )}
    </div>
  );
}

// ─── CONNECTOR ────────────────────────────────────────────────────────────────
const LINE_COLOR = "#FECDD3";
const DOT_COLOR  = "#FF5A5F";
const LOGO_SIZE  = 64;
const CONN_WIDTH = 56;

function Connector() {
  const centerY = LOGO_SIZE / 2;

  return (
    <div
      className="pi-connector"
      style={{
        position: "relative",
        width: CONN_WIDTH,
        height: LOGO_SIZE,
        flexShrink: 0,
        marginBottom: 12,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: centerY - 0.75,
          left: 0,
          right: 0,
          height: 1.5,
          background: LINE_COLOR,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: centerY - 4,
          left: "50%",
          transform: "translateX(-50%)",
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: DOT_COLOR,
        }}
      />
    </div>
  );
}

// ─── HORIZONTAL SCROLL WRAPPER ────────────────────────────────────────────────
function HScroll({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ overflowX: "auto", scrollbarWidth: "none" }}>
      <style>{`div::-webkit-scrollbar{display:none}`}</style>
      <div style={{ display: "flex", alignItems: "flex-start", minWidth: "max-content" }}>
        {children}
      </div>
    </div>
  );
}

// ─── SECTION CARD SHELL ───────────────────────────────────────────────────────
function SectionCard({
  title,
  linkLabel,
  children,
}: {
  title: string;
  linkLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="pi-card"
      style={{
        background: "#fff",
        border: "1px solid #F0F0F0",
        borderRadius: 18,
        padding: "22px 24px 24px",
        fontFamily: "'Inter','Helvetica Neue',sans-serif",
        flex: 1,
        minWidth: 0,
      }}
    >
      <style>{`
        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .pi-card { padding: 18px 20px 20px !important; }
        }

        /* ── Phone ── */
        @media (max-width: 640px) {
          .pi-card { padding: 16px 14px 18px !important; border-radius: 14px !important; }
          .pi-card-title { font-size: 14px !important; }
          .pi-card-link { font-size: 11px !important; }
          .pi-logobox { width: 52px !important; height: 52px !important; border-radius: 12px !important; margin-bottom: 9px !important; }
          .pi-item { width: 74px !important; }
          .pi-item-invest { width: 82px !important; }
          .pi-connector { width: 38px !important; height: 52px !important; margin-bottom: 9px !important; }
          .pi-item-name { font-size: 11px !important; }
          .pi-item-pill { font-size: 9px !important; padding: 2px 6px !important; }
        }
      `}</style>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <span
          className="pi-card-title"
          style={{ fontSize: 16, fontWeight: 700, color: "#0D1117", letterSpacing: "-0.01em" }}
        >
          {title}
        </span>
        <a
          href="#"
          className="pi-card-link"
          style={{ fontSize: 12, fontWeight: 600, color: "#FF5A5F", textDecoration: "none", whiteSpace: "nowrap" }}
        >
          {linkLabel} →
        </a>
      </div>
      {children}
    </div>
  );
}

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────
export function CompanyProducts({ data }: { data: Product[] }) {
  return (
    <SectionCard title="Products" linkLabel="View all products">
      <HScroll>
        {data.map((p, i) => {
          const c = pill(PILL_COLORS, p.category);
          return (
            <React.Fragment key={i}>
              <div
                className="pi-item"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 96,
                  flexShrink: 0,
                  cursor: "pointer",
                }}
              >
                <LogoBox url={p.logoUrl} name={p.name} index={i} />
                <p
                  className="pi-item-name"
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: "#0D1117",
                    marginBottom: 5,
                    textAlign: "center",
                    lineHeight: 1.35,
                    width: "100%",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical" as const,
                    overflow: "hidden",
                    wordBreak: "break-word",
                    minHeight: 32,
                  }}
                >
                  {p.name}
                </p>
                <span
                  className="pi-item-pill"
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    padding: "3px 8px",
                    borderRadius: 20,
                    background: c.bg,
                    color: c.text,
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.category}
                </span>
              </div>
              {i < data.length - 1 && <Connector />}
            </React.Fragment>
          );
        })}
      </HScroll>
    </SectionCard>
  );
}

// ─── INVESTMENTS ──────────────────────────────────────────────────────────────
export function InvestmentsPortfolio({ data }: { data: Investment[] }) {
  return (
    <SectionCard title="Investments" linkLabel="View all investments">
      <HScroll>
        {data.map((inv, i) => {
          const s = pill(STAGE_COLORS, inv.stage);
          return (
            <React.Fragment key={i}>
              <div
                className="pi-item-invest"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 100,
                  flexShrink: 0,
                  cursor: "pointer",
                }}
              >
                <LogoBox url={inv.logoUrl} name={inv.companyName} index={i} />
                <p
                  className="pi-item-name"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#0D1117",
                    marginBottom: 5,
                    textAlign: "center",
                    whiteSpace: "nowrap",
                  }}
                >
                  {inv.companyName}
                </p>
                <span
                  className="pi-item-pill"
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    padding: "3px 8px",
                    borderRadius: 20,
                    background: s.bg,
                    color: s.text,
                    whiteSpace: "nowrap",
                    marginBottom: 4,
                  }}
                >
                  {inv.stage}
                </span>
                <span style={{ fontSize: 10.5, color: "#9CA3AF", fontWeight: 500 }}>
                  {inv.year}
                </span>
              </div>
              {i < data.length - 1 && <Connector />}
            </React.Fragment>
          );
        })}
      </HScroll>
    </SectionCard>
  );
}

// ─── DEFAULT EXPORT — side-by-side layout ─────────────────────────────────────
export default function ProductsAndInvestments({
  products,
  investments,
}: {
  products: Product[];
  investments: Investment[];
}) {
  if (!products?.length && !investments?.length) return null;
  return (
    <div className="pi-grid" style={{ marginTop: 16 }}>
      <style>{`
        .pi-grid {
          display: grid;
          grid-template-columns: ${products?.length && investments?.length ? "1fr 1fr" : "1fr"};
          gap: 16px;
          align-items: stretch;
        }
        @media (max-width: 900px) {
          .pi-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      {products?.length > 0 && <CompanyProducts data={products} />}
      {investments?.length > 0 && <InvestmentsPortfolio data={investments} />}
    </div>
  );
}