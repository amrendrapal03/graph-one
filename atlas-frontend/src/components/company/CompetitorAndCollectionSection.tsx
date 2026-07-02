"use client";

import React from "react";
import type { Collection } from "@/data/companyProfile";

// ─── TYPES ───────────────────────────────────────────────────────────────────

export interface Competitor {
  name: string;
  logoUrl: string;
  type: "Direct" | "Adjacent";
  role?: string;
}

interface Props {
  competitors: Competitor[];
  collections: Collection[];
  companyName?: string;
}

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

// ─── COLLECTION ICONS — thin-stroke, elegant line art ────────────────────────

type IconProps = { size?: number };

const GenAIIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M29.5 9.5C29.5 9.5 21.5 15.5 21.5 25.5C21.5 32.127 25.082 37.5 29.5 37.5" stroke="#C73237" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.18"/>
    <path d="M28 8C28 8 20 14 20 24C20 30.627 23.582 36 28 36C32.418 36 36 30.627 36 24C36 14 28 8 28 8Z" fill="url(#genai_fill)" stroke="#E8474C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M24 11C24 11 21 16 21 23" stroke="rgba(255,255,255,0.9)" strokeWidth="1.4" strokeLinecap="round" opacity="0.7"/>
    <path d="M28 36V48" stroke="#E8474C" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M29 37V47" stroke="#C73237" strokeWidth="1.1" strokeLinecap="round" opacity="0.25"/>
    <path d="M22 42H34" stroke="#E8474C" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="28" cy="22" r="3.5" fill="rgba(232,71,76,0.12)" stroke="#E8474C" strokeWidth="1.6"/>
    <circle cx="27.2" cy="21.2" r="1.1" fill="rgba(255,255,255,0.8)"/>
    <path d="M14 20C14 20 10 23 10 28C10 31 12 34 14 35" stroke="#C73237" strokeWidth="1.5" strokeLinecap="round" opacity="0.35"/>
    <path d="M13 21C13 21 9.5 24 9.5 28" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
    <path d="M42 20C42 20 46 23 46 28C46 31 44 34 42 35" stroke="#E8474C" strokeWidth="1.6" strokeLinecap="round" opacity="0.55"/>
    <defs>
      <linearGradient id="genai_fill" x1="20" y1="8" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFEEEE"/>
        <stop offset="100%" stopColor="#FFD6D7"/>
      </linearGradient>
    </defs>
  </svg>
);

const ShieldLineIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M29.5 8.5L45.5 15V27C45.5 36.5 38.5 44.5 29.5 47.5" stroke="#C73237" strokeWidth="2.2" strokeLinejoin="round" opacity="0.16"/>
    <path d="M28 7L44 13.5V26C44 35.5 37 43.5 28 46.5C19 43.5 12 35.5 12 26V13.5L28 7Z" fill="url(#shield_fill)" stroke="#E8474C" strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M13.5 15L28 8.5" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    <path d="M13 16V26C13 35 19.5 42.5 28 45.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.1" strokeLinecap="round" opacity="0.5"/>
    <path d="M22 28.5L26.5 33L36 23" stroke="#C73237" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.22"/>
    <path d="M21 27.5L25.5 32L35 22" stroke="#E8474C" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21.5 27.5L25.8 31.5L35 22" stroke="rgba(255,255,255,0.55)" strokeWidth="1.0" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="shield_fill" x1="12" y1="7" x2="44" y2="47" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFEAEA"/>
        <stop offset="100%" stopColor="#FFCFCF"/>
      </linearGradient>
    </defs>
  </svg>
);

const StackLineIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M10 20.5L29 31L48 20.5" stroke="#C73237" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.18"/>
    <path d="M10 29.5L29 40L48 29.5" stroke="#C73237" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.18"/>
    <path d="M28 9L47 19.5L28 30L9 19.5L28 9Z" fill="url(#stack_fill)" stroke="#E8474C" strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M28 10.5L44 19.5L28 28" stroke="rgba(255,255,255,0.7)" strokeWidth="1.0" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    <path d="M9 28L28 38.5L47 28" stroke="#E8474C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 27.8L28 38L46.5 28" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 37L28 47.5L47 37" stroke="#E8474C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 36.8L28 47L46.5 37" stroke="rgba(255,255,255,0.35)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="stack_fill" x1="9" y1="9" x2="47" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFEEEE"/>
        <stop offset="100%" stopColor="#FFCECE"/>
      </linearGradient>
    </defs>
  </svg>
);

const StarLineIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M29.5 8L35 20.5L48.5 22.2L39 31.5L41.5 45L29.5 38.5L17.5 45L20 31.5L10.5 22.2L24 20.5L29.5 8Z" stroke="#C73237" strokeWidth="2.2" strokeLinejoin="round" opacity="0.15"/>
    <path d="M28 7L33.5 19.5L47 21.2L37.5 30.5L40 44L28 37.5L16 44L18.5 30.5L9 21.2L22.5 19.5L28 7Z" fill="url(#star_fill)" stroke="#E8474C" strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M28 8.5L25 18L12 21" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinecap="round" opacity="0.65"/>
    <circle cx="28" cy="28" r="2.5" fill="rgba(255,255,255,0.5)"/>
    <defs>
      <linearGradient id="star_fill" x1="9" y1="7" x2="47" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFECEC"/>
        <stop offset="100%" stopColor="#FFCDD0"/>
      </linearGradient>
    </defs>
  </svg>
);

const RocketLineIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M29.5 7C29.5 7 39.5 13 39.5 27C39.5 33 37 38.5 29.5 43" stroke="#C73237" strokeWidth="2.2" strokeLinejoin="round" opacity="0.16"/>
    <path d="M28 6C28 6 38 12 38 26C38 32 35.5 37.5 28 42C20.5 37.5 18 32 18 26C18 12 28 6 28 6Z" fill="url(#rocket_fill)" stroke="#E8474C" strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M22 10C22 10 19.5 16 19.5 25" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" strokeLinecap="round" opacity="0.7"/>
    <circle cx="28" cy="25" r="4.5" fill="rgba(232,71,76,0.14)" stroke="#E8474C" strokeWidth="1.6"/>
    <circle cx="26.8" cy="23.8" r="1.5" fill="rgba(255,255,255,0.75)"/>
    <path d="M20 37L15 47L21 44" stroke="#C73237" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    <path d="M20 37L15 47L21 44" stroke="#E8474C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M36 37L41 47L35 44" stroke="#C73237" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    <path d="M36 37L41 47L35 44" stroke="#E8474C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="rocket_fill" x1="18" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0F0"/>
        <stop offset="100%" stopColor="#FFCBCC"/>
      </linearGradient>
    </defs>
  </svg>
);

const GradCapLineIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M29.5 11L51.5 22.5L29.5 34L8.5 22.5L29.5 11Z" stroke="#C73237" strokeWidth="2.2" strokeLinejoin="round" opacity="0.15"/>
    <path d="M28 10L50 21.5L28 33L6 21.5L28 10Z" fill="url(#cap_fill)" stroke="#E8474C" strokeWidth="1.7" strokeLinejoin="round"/>
    <path d="M28 11.5L47 21.5L28 31" stroke="rgba(255,255,255,0.7)" strokeWidth="1.0" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    <path d="M14 27V36C14 40 20.268 44 28 44C35.732 44 42 40 42 36V27" stroke="#E8474C" strokeWidth="1.7" strokeLinecap="round"/>
    <path d="M14.5 27.5V36C14.5 39.5 20.5 43 28 43" stroke="rgba(255,255,255,0.5)" strokeWidth="1.0" strokeLinecap="round" opacity="0.5"/>
    <path d="M50 21.5V31" stroke="#E8474C" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="50" cy="33" r="2.5" fill="rgba(232,71,76,0.18)" stroke="#E8474C" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="cap_fill" x1="6" y1="10" x2="50" y2="33" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFEEEE"/>
        <stop offset="100%" stopColor="#FFC9CA"/>
      </linearGradient>
    </defs>
  </svg>
);

const TrendLineIcon = ({ size = 56 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <path d="M8 40L20 26L29 33L42 16L50 20V44H8Z" fill="url(#trend_area)" opacity="0.18"/>
    <path d="M9.5 41.5L21.5 27.5L30.5 34.5L43.5 17.5L51.5 21.5" stroke="#C73237" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.2"/>
    <path d="M8 40L20 26L29 33L42 16L50 20" stroke="#E8474C" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 40L20 26L29 33L42 16L50 20" stroke="rgba(255,255,255,0.6)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="50" cy="16" r="4" fill="rgba(232,71,76,0.18)" stroke="#E8474C" strokeWidth="1.7"/>
    <circle cx="49" cy="15" r="1.5" fill="rgba(255,255,255,0.8)"/>
    <path d="M8 44H50" stroke="#E8474C" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
    <path d="M8 10V44" stroke="#E8474C" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
    <path d="M8 32H11" stroke="#E8474C" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"/>
    <path d="M8 20H11" stroke="#E8474C" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"/>
    <defs>
      <linearGradient id="trend_area" x1="8" y1="16" x2="8" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E8474C"/>
        <stop offset="100%" stopColor="#E8474C" stopOpacity="0"/>
      </linearGradient>
    </defs>
  </svg>
);

function pickCollectionIcon(name: string): React.FC<IconProps> {
  const n = name.toLowerCase();
  if (n.includes("safety") || n.includes("align") || n.includes("secur")) return ShieldLineIcon;
  if (n.includes("foundation") || n.includes("model") || n.includes("build")) return StackLineIcon;
  if (n.includes("top") || n.includes("leader") || n.includes("best")) return StarLineIcon;
  if (n.includes("yc") || n.includes("startup") || n.includes("emerg")) return RocketLineIcon;
  if (n.includes("alumni") || n.includes("edu") || n.includes("school")) return GradCapLineIcon;
  if (n.includes("market") || n.includes("growth") || n.includes("trend")) return TrendLineIcon;
  return GenAIIcon;
}

// ─── COLLECTION CARD ─────────────────────────────────────────────────────────

function CollectionCard({ collection }: { collection: Collection }) {
  const [hovered, setHovered] = React.useState(false);
  const Icon = pickCollectionIcon(collection.name);

  return (
    <button
      type="button"
      className="cc-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 150,
        minWidth: 150,
        height: 216,
        flexShrink: 0,
        borderRadius: 20,
        border: `1px solid ${hovered ? "#FFB5B7" : "#FFCDD0"}`,
        background: "rgba(255,245,245,0.6)",
boxShadow: hovered
          ? [
              "0 8px 24px 0 rgba(232,71,76,0.07)",
              "0 4px 16px 0 rgba(0,0,0,0.06)",
              "inset 0 1.5px 0 rgba(255,255,255,1)",
              "inset 0 -1px 0 rgba(232,71,76,0.10)",
              "inset 1px 0 0 rgba(255,255,255,0.6)",
              "inset -1px 0 0 rgba(255,255,255,0.35)",
            ].join(", ")
          : [
              "0 4px 24px 0 rgba(80,60,120,0.08)",
              "0 1px 6px 0 rgba(0,0,0,0.04)",
              "inset 0 1.5px 0 rgba(255,255,255,0.95)",
              "inset 0 -1px 0 rgba(200,180,220,0.15)",
              "inset 1px 0 0 rgba(255,255,255,0.55)",
              "inset -1px 0 0 rgba(255,255,255,0.30)",
            ].join(", "),
        transform: hovered ? "translateY(-6px) scale(1.028)" : "translateY(0) scale(1)",
        transition: "all 0.24s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "pointer",
        outline: "none",
        padding: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          flex: "0 0 52%",
          background: hovered
  ? "linear-gradient(180deg, #FFF0F0 0%, #FFE4E4 60%, #FFF5F5 100%)"
  : "linear-gradient(180deg, #FFF5F5 0%, #FFECEC 60%, #FFF8F8 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.22s",
          position: "relative",
          overflow: "hidden",
          marginBottom: -1,
          paddingBottom: 1,
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "52%", background: "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.40) 55%, rgba(255,255,255,0) 100%)", pointerEvents: "none", borderRadius: "20px 20px 0 0" }} />
        <div style={{ position: "absolute", bottom: 0, left: "12%", right: "12%", height: 18, background: "linear-gradient(180deg, transparent 0%, rgba(255,200,202,0.22) 100%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "10%", bottom: "10%", left: 0, width: 18, background: "linear-gradient(90deg, rgba(255,255,255,0.55) 0%, transparent 100%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 100, height: 100, borderRadius: "50%", background: hovered ? "radial-gradient(circle, rgba(232,71,76,0.09) 0%, rgba(232,71,76,0.03) 45%, transparent 70%)" : "radial-gradient(circle, rgba(232,71,76,0.11) 0%, rgba(232,71,76,0.04) 45%, transparent 70%)", transition: "background 0.22s", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 130, height: 130, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,160,160,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, filter: hovered ? "drop-shadow(0 0 5px rgba(232,71,76,0.14)) drop-shadow(0 1px 3px rgba(232,71,76,0.07))" : "drop-shadow(0 0 6px rgba(232,71,76,0.16)) drop-shadow(0 1px 3px rgba(232,71,76,0.08))", transition: "filter 0.22s", transform: hovered ? "scale(1.06)" : "scale(1)" }}>
          <Icon size={54} />
        </div>
      </div>

      <div
        style={{
          flex: "1 1 0",
          background: "rgba(255,255,255,1)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "13px 12px 14px",
          gap: 7,
          transition: "background 0.22s",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.9) 70%, transparent)", pointerEvents: "none" }} />
        <span style={{ fontSize: 12.5, fontWeight: 700, color: hovered ? "#C93A3E" : "#111827", textAlign: "center", lineHeight: 1.35, letterSpacing: "-0.01em", transition: "color 0.2s" }}>
          {collection.name}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 11, fontWeight: 500, color: "#B0B8C4" }}>{collection.companyCount} companies</span>
          <span style={{ fontSize: 11, color: hovered ? "#E8474C" : "#C4C4CE", transition: "color 0.2s, transform 0.2s", transform: hovered ? "translateX(3px)" : "translateX(0)", display: "inline-block" }}>→</span>
        </div>
      </div>
    </button>
  );
}

// ─── COLLECTIONS ROW ─────────────────────────────────────────────────────────

function CollectionsRow({ collections }: { collections: Collection[] }) {
  return (
    <div style={{ position: "relative" }}>
      <div
        className="cc-row"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          gap: 12,
          overflowX: "auto",
          paddingBottom: 6,
          paddingTop: 4,
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        } as React.CSSProperties}
      >
        {collections.map((collection) => (
          <CollectionCard key={collection.name} collection={collection} />
        ))}
      </div>
    </div>
  );
}

// ─── LOGO AVATAR ─────────────────────────────────────────────────────────────

function LogoAvatar({ logoUrl, name, size = 48 }: { logoUrl: string; name: string; size?: number }) {
  const [err, setErr] = React.useState(false);
  return (
    <div
      className="comp-avatar"
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        background: "linear-gradient(135deg,rgba(255,255,255,0.95) 0%,rgba(240,240,255,0.72) 100%)",
        boxShadow: "0 2px 10px 0 rgba(80,80,160,0.10),0 0 0 1px rgba(200,200,230,0.44),inset 0 1px 0 rgba(255,255,255,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {!err ? (
        <img
          src={logoUrl}
          alt={name}
          width={size}
          height={size}
          style={{ objectFit: "contain", width: "100%", height: "100%", padding: 4 }}
          onError={() => setErr(true)}
        />
      ) : (
        <span style={{ fontSize: 11, fontWeight: 700, color: "#6B7280" }}>{initials(name)}</span>
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(155deg,rgba(255,255,255,0.40) 0%,transparent 55%)", pointerEvents: "none" }} />
    </div>
  );
}

// ─── COMPETITOR ROW ───────────────────────────────────────────────────────────

const MAX_VISIBLE = 5;

function CompetitorRow({ competitors }: { competitors: Competitor[] }) {
  const visible = competitors.slice(0, MAX_VISIBLE);
  const hasMore = competitors.length > MAX_VISIBLE;

  return (
    <div
      style={{
        overflowX: hasMore ? "auto" : "visible",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        width: "100%",
      } as React.CSSProperties}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: hasMore ? "flex-start" : "space-between",
          gap: hasMore ? 12 : 0,
          minWidth: hasMore ? `${competitors.length * 70}px` : "100%",
          paddingBottom: hasMore ? 4 : 0,
        }}
      >
        {competitors.map((c) => (
          <div
            key={c.name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              width: hasMore ? 58 : undefined,
              flex: hasMore ? undefined : "1 1 0",
              minWidth: 0,
            }}
          >
            <LogoAvatar logoUrl={c.logoUrl} name={c.name} size={48} />
            <span
              style={{
                fontSize: 9.5,
                color: "#4B5563",
                fontWeight: 500,
                textAlign: "center",
                lineHeight: 1.3,
                width: "100%",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── COMPETITOR BODY ──────────────────────────────────────────────────────────

function CompetitorBody({ competitors }: { competitors: Competitor[] }) {
  const direct = competitors.filter((c) => c.type === "Direct");
  const adjacent = competitors.filter((c) => c.type === "Adjacent");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%", justifyContent: "center" }}>
      <div>
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: "#9CA3AF",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 14,
            textAlign: "left",
          }}
        >
          Direct Competitors
        </p>
        <CompetitorRow competitors={direct} />
      </div>

      <div
        style={{
          width: "100%",
          height: 1,
          background: "linear-gradient(90deg,transparent,rgba(200,200,230,0.55) 30%,rgba(200,200,230,0.55) 70%,transparent)",
        }}
      />

      <div>
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: "#9CA3AF",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 14,
            textAlign: "left",
          }}
        >
          Adjacent Competitors
        </p>
        <CompetitorRow competitors={adjacent} />
      </div>
    </div>
  );
}

// ─── GLASS PANEL ─────────────────────────────────────────────────────────────

function GlassPanel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`gp-panel ${className}`}
      style={{
        position: "relative",
        borderRadius: 24,
        padding: 24,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#fff",
        boxShadow: "0 1px 8px 0 rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.06)",
        backdropFilter: "none",
      }}
    >
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", flex: 1 }}>
        {children}
      </div>
    </div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────

function SectionHeader({
  title,
  viewAllLabel = "View all →",
  onViewAll,
}: {
  title: string;
  viewAllLabel?: string;
  onViewAll?: () => void;
}) {
  return (
    <div className="ccs-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
      <h2 className="ccs-title" style={{ fontSize: 15, fontWeight: 700, color: "#111827", letterSpacing: "-0.01em", margin: 0 }}>
        {title}
      </h2>
      {onViewAll && (
        <button
          onClick={onViewAll}
          className="ccs-viewall"
          style={{ fontSize: 11, fontWeight: 600, color: "#FF5A5F", background: "none", border: "none", cursor: "pointer", padding: 0, whiteSpace: "nowrap" }}
        >
          {viewAllLabel}
        </button>
      )}
    </div>
  );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

export default function CompetitorAndCollectionSection({ competitors, collections, companyName }: Props) {
  return (
    <section className="ccs-section" style={{ width: "100%", paddingTop: 16, paddingBottom: 16 }}>
      <style>{`
        .comp-scroll::-webkit-scrollbar { display: none; }
        .cc-row::-webkit-scrollbar { display: none; }

        .ccs-grid {
          display: grid;
          grid-template-columns: 2fr 3fr;
          gap: 20px;
          align-items: stretch;
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .gp-panel { padding: 20px !important; }
          .cc-card { width: 132px !important; min-width: 132px !important; height: 196px !important; }
        }

        /* Stack panels below 900px — side-by-side competitor/collections
           layout gets too cramped once each panel is under ~350px wide */
        @media (max-width: 900px) {
          .ccs-grid { grid-template-columns: 1fr !important; }
        }

        /* ── Phone ── */
        @media (max-width: 640px) {
          .gp-panel { padding: 16px !important; border-radius: 18px !important; }
          .ccs-header { margin-bottom: 16px !important; }
          .ccs-title { font-size: 14px !important; }
          .ccs-viewall { font-size: 10.5px !important; }
          .comp-avatar { width: 40px !important; height: 40px !important; }
          .cc-card { width: 118px !important; min-width: 118px !important; height: 176px !important; border-radius: 16px !important; }
        }
      `}</style>
      <div className="ccs-grid">
        <GlassPanel>
          <SectionHeader
            title="Competitor Landscape"
            viewAllLabel="View full analysis →"
            onViewAll={() => console.log("competitors", companyName)}
          />
          <CompetitorBody competitors={competitors} />
        </GlassPanel>

        <GlassPanel>
          <SectionHeader
            title="Curated Collections"
            viewAllLabel="Browse all collections →"
            onViewAll={() => console.log("collections", companyName)}
          />
          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>

            <CollectionsRow collections={collections} />
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}