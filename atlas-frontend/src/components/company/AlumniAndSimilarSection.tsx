"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import type { AlumniCompany, SimilarCompany } from "@/data/companyProfile";

const CORAL        = "#FF5A5F";
const BORDER       = "#EBEBEB";
const TEXT_PRIMARY = "#1A1A1A";
const CARD_W       = 130;
const CARD_GAP     = 28;
const SCROLL_BY    = (CARD_W + CARD_GAP) * 2;

const PALETTE = [
  "#FF5A5F", "#3B82F6", "#10B981", "#F59E0B",
  "#8B5CF6", "#EC4899", "#06B6D4", "#F97316",
];
const paletteColor = (i: number) => PALETTE[i % PALETTE.length];

// ─── HEX LOGO ────────────────────────────────────────────────────────────────
function HexLogo({ src, name, size = 90, color }: {
  src: string; name: string; size?: number; color: string;
}) {
  const [err, setErr] = useState(false);

  const VW = 100;
  const VH = 114;
  const pts = [
    "50,2",
    "98,28.5",
    "98,85.5",
    "50,112",
    "2,85.5",
    "2,28.5",
  ].join(" ");

  return (
    <div
      className="alm-hex"
      style={{ width: size, height: size * (VH / VW), position: "relative", margin: "0 auto", flexShrink: 0 }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <defs>
          <filter id="hex-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="rgba(0,0,0,0.10)" />
            <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="rgba(0,0,0,0.06)" />
          </filter>
        </defs>
        <polygon
          points={pts}
          fill="#FFFFFF"
          filter="url(#hex-glow)"
          stroke="#F0F0F0"
          strokeWidth="1"
        />
      </svg>

      <div style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: size * 0.05,
      }}>
        {err ? (
          <span style={{
            fontSize: size * 0.36,
            fontWeight: 700,
            color,
            fontFamily: "Inter,sans-serif",
          }}>
            {name[0].toUpperCase()}
          </span>
        ) : (
          <img
            src={src}
            alt={name}
            onError={() => setErr(true)}
            style={{
              width: "55%",
              height: "55%",
              objectFit: "contain",
              display: "block",
            }}
          />
        )}
      </div>
    </div>
  );
}

// ─── PILL ────────────────────────────────────────────────────────────────────
function Pill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="alm-pill"
      style={{
        display: "inline-block",
        padding: "2px 9px",
        borderRadius: 20,
        background: `${color}18`,
        color,
        fontSize: 10,
        fontWeight: 600,
        fontFamily: "Inter,sans-serif",
        whiteSpace: "nowrap",
        border: `1px solid ${color}28`,
        maxWidth: "100%",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {label}
    </span>
  );
}

// ─── ARROW ───────────────────────────────────────────────────────────────────
function ArrowBtn({ direction, onClick }: { direction: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`atlas-arrow atlas-arrow-${direction}`}
      aria-label={direction}
      style={{
        position: "absolute",
        top: "38%",
        transform: "translateY(-50%)",
        [direction === "left" ? "left" : "right"]: -14,
        zIndex: 10,
        width: 28, height: 28,
        borderRadius: "50%",
        border: `1px solid ${BORDER}`,
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", padding: 0, outline: "none",
        opacity: 0, pointerEvents: "none",
        transition: "opacity 0.18s",
      }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        {direction === "left"
          ? <path d="M8 10L4.5 6L8 2" stroke="#484848" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M4 2L7.5 6L4 10" stroke="#484848" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
    </button>
  );
}

// ─── SHARED CARD ─────────────────────────────────────────────────────────────
function CompanyCard({ logoUrl, name, pillLabel, index }: {
  logoUrl: string; name: string; pillLabel: string; index: number;
}) {
  const color = paletteColor(index);
  return (
    <Link
  href={`/startups/${name.toLowerCase().replace(/\s+/g, "-")}`}
  className="alm-card"
  style={{
    width: CARD_W,
    minWidth: CARD_W,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    cursor: "pointer",
    flexShrink: 0,
    textDecoration: "none",
  }}
>
      <HexLogo src={logoUrl} name={name} size={90} color={color} />

      <span
        className="alm-name"
        style={{
          marginTop: 10,
          fontSize: 13,
          fontWeight: 700,
          color: TEXT_PRIMARY,
          fontFamily: "Inter,sans-serif",
          lineHeight: 1.3,
          width: "100%",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {name}
      </span>

      <div style={{ marginTop: 6 }}>
        <Pill label={pillLabel} color={color} />
      </div>
    </Link>
  );
}

// ─── SECTION SHELL ───────────────────────────────────────────────────────────
function SectionShell({ title, viewAllLabel, scrollRef, onLeft, onRight, children }: {
  title: string;
  viewAllLabel: string;
  scrollRef: React.RefObject<HTMLDivElement>;
  onLeft: () => void;
  onRight: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="alm-shell"
      style={{
        background: "#fff",
        border: `1px solid ${BORDER}`,
        borderRadius: 16,
        padding: "20px 22px 26px",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Inter,sans-serif",
        minWidth: 0,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 22 }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <h2 className="alm-title" style={{ margin: 0, fontSize: 15, fontWeight: 700, color: TEXT_PRIMARY, fontFamily: "Inter,sans-serif" }}>
            {title}
          </h2>
          <div style={{
            position: "absolute", bottom: -5, left: 0,
            width: 28, height: 2.5, borderRadius: 2, background: CORAL,
          }} />
        </div>

        <a
          href="#"
          className="alm-viewall"
          style={{ fontSize: 12, fontWeight: 500, color: CORAL, textDecoration: "none", display: "flex", alignItems: "center", gap: 3, whiteSpace: "nowrap" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "none")}
        >
          {viewAllLabel}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4.5 2.5L7.5 6L4.5 9.5" stroke={CORAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Carousel */}
      <div className="atlas-carousel" style={{ position: "relative", overflow: "visible" }}>
        <ArrowBtn direction="left"  onClick={onLeft}  />
        <div
          ref={scrollRef}
          className="atlas-track"
          style={{
            display: "flex",
            gap: CARD_GAP,
            overflowX: "auto",
            scrollbarWidth: "none",
            paddingTop: 12,
            paddingBottom: 12,
            paddingLeft: 4,
            paddingRight: 4,
          }}
        >
          {children}
        </div>
        <ArrowBtn direction="right" onClick={onRight} />
      </div>

      <style>{`
        .atlas-track::-webkit-scrollbar { display: none; }
        .atlas-carousel:hover .atlas-arrow { opacity: 1 !important; pointer-events: auto !important; }
        .atlas-carousel:hover .atlas-arrow:hover { background: #F9F9F9 !important; }

        /* On touch devices there's no hover — always show arrows */
        @media (hover: none) {
          .atlas-arrow { opacity: 1 !important; pointer-events: auto !important; }
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .alm-shell { padding: 18px 18px 22px !important; }
        }

        /* ── Phone ── */
        @media (max-width: 640px) {
          .alm-shell { padding: 16px 14px 20px !important; border-radius: 14px !important; }
          .alm-title { font-size: 14px !important; }
          .alm-viewall { font-size: 11px !important; }
          .alm-card { width: 96px !important; min-width: 96px !important; }
          .alm-hex { width: 66px !important; }
          .alm-name { font-size: 11.5px !important; margin-top: 7px !important; }
          .alm-pill { font-size: 9px !important; padding: 2px 7px !important; }
          .atlas-track { gap: 18px !important; }
          .atlas-arrow { width: 24px !important; height: 24px !important; }
        }
      `}</style>
    </div>
  );
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
interface Props {
  alumniCompanies: AlumniCompany[];
  similarCompanies: SimilarCompany[];
}

export default function AlumniAndSimilarSection({ alumniCompanies, similarCompanies }: Props) {
  if (!alumniCompanies?.length && !similarCompanies?.length) return null;

  const alumniRef  = useRef<HTMLDivElement>(null);
  const similarRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="alm-grid"
      style={{
        display: "grid",
        gridTemplateColumns: alumniCompanies?.length && similarCompanies?.length ? "1fr 1fr" : "1fr",
        gap: 16,
        marginTop: 24,
        alignItems: "stretch",
      }}
    >
      <style>{`@media (max-width: 900px) { .alm-grid { grid-template-columns: 1fr !important; } }`}</style>

      {alumniCompanies?.length > 0 && (
        <SectionShell
          title="Alumni Companies"
          viewAllLabel="View all alumni"
          scrollRef={alumniRef}
          onLeft={()  => alumniRef.current?.scrollBy({ left: -SCROLL_BY, behavior: "smooth" })}
          onRight={() => alumniRef.current?.scrollBy({ left:  SCROLL_BY, behavior: "smooth" })}
        >
          {alumniCompanies.map((item, i) => (
            <CompanyCard key={i} index={i} logoUrl={item.logoUrl} name={item.name} pillLabel={item.categoryPill} />
          ))}
        </SectionShell>
      )}

      {similarCompanies?.length > 0 && (
        <SectionShell
          title="Similar Companies"
          viewAllLabel="View all →"
          scrollRef={similarRef}
          onLeft={()  => similarRef.current?.scrollBy({ left: -SCROLL_BY, behavior: "smooth" })}
          onRight={() => similarRef.current?.scrollBy({ left:  SCROLL_BY, behavior: "smooth" })}
        >
          {similarCompanies.map((item, i) => (
            <CompanyCard key={i} index={i} logoUrl={item.logoUrl} name={item.name} pillLabel={item.category} />
          ))}
        </SectionShell>
      )}
    </div>
  );
}