"use client";

import React from "react";
import Link from "next/link";
import { ALL_STARTUPS, Startup } from "@/data/startups";

// ── Favicon helper ────────────────────────────────────────────────────────────
const DOMAIN_MAP: Record<string, string> = {
  "glean":           "glean.com",
  "apollo-research": "apolloresearch.ai",
  "h-company":       "hcompany.ai",
  "letta":           "letta.ai",
  "reka-ai":         "reka.ai",
  "hugging-face":    "huggingface.co",
  "mistral":         "mistral.ai",
};

function faviconUrl(id: string, website: string): string {
  const domain = DOMAIN_MAP[id] ?? website.replace(/^https?:\/\//, "").split("/")[0];
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

// ── Data — fixed order per design reference: Glean · Reka · Hugging Face · Mistral AI ──
function getEmergingStartups(): Startup[] {
  const ids = ["glean", "reka-ai", "hugging-face", "mistral"];
  const byId = ids
    .map((id) => ALL_STARTUPS.find((s) => s.id === id))
    .filter(Boolean) as Startup[];
  if (byId.length === 4) return byId;

  const flagged = ALL_STARTUPS.filter((s) => s.isEmerging).slice(0, 4);
  if (flagged.length === 4) return flagged;

  return ALL_STARTUPS.filter((s) => !s.isTrending && !s.isFeatured).slice(0, 4);
}

// ── Root component ────────────────────────────────────────────────────────────
const EmergingStartups: React.FC = () => {
  const startups = getEmergingStartups();
  const [s1, s2, s3, s4] = startups;

  return (
    <section style={styles.section} className="px-4 sm:px-6 pb-2.5">
      {/* Hover affordance for clickable cards — inline styles can't express
          :hover, so a tiny scoped style block handles it. */}
      <style>{`
        .emerging-card {
          will-change: transform;
        }
        .emerging-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(17,24,39,0.08) !important;
        }
        .emerging-card:active {
          transform: translateY(-1px);
        }
      `}</style>
      <div style={styles.headerRow}>
        <div style={styles.headerLeft}>
          <div>
            <h2 style={styles.heading}>Emerging AI Startups to Watch</h2>
            <p style={styles.subheading}>
              Promising early-stage companies gaining real traction.
            </p>
          </div>
        </div>
        <Link href="/startups?filter=emerging" style={styles.viewAll}>
          View all
        </Link>
      </div>

      <div style={styles.grid} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.25fr_1fr_1fr_1.55fr]">
        {s1 && <GleanCard startup={s1} />}
        {s2 && <PlainCard startup={s2} />}
        {s3 && <PlainCard startup={s3} />}
        {s4 && <MosaicCard startup={s4} />}
      </div>
    </section>
  );
};


const GleanCard: React.FC<{ startup: Startup }> = ({ startup: s }) => (
  <Link href={`/startups/${s.slug}`} style={styles.cardLink}>
    <div style={styles.gleanCard} className="emerging-card">
      <div style={styles.gleanGradientBloom} />

      <div style={styles.gleanMarkWrap} className="w-[90px] h-[90px] right-3 sm:w-[110px] sm:h-[110px] sm:right-5 lg:w-[140px] lg:h-[140px] lg:right-[34px]" aria-hidden="true">
        {/* blurred translucent echo — offset further left/down, larger spread */}
        <GleanMark style={styles.gleanMarkEcho} />
        {/* solid foreground mark */}
        <GleanMark style={styles.gleanMarkSolid} />
      </div>

      <div style={styles.gleanContent} className="max-w-[68%] sm:max-w-[62%] lg:max-w-[52%]">
        <h3 style={styles.glassTitle}>{s.name}</h3>
        <p style={styles.glassCategory}>{s.category}</p>
        <p style={styles.glassDesc}>{s.shortDesc}</p>
        <p style={styles.glassMeta}>
          {s.founded}
          <span style={styles.dot}> • </span>
          {s.employees} employees
        </p>
      </div>
    </div>
  </Link>
);

// Inline SVG recreation of Glean's magnifying-glass "G" wordmark glyph.
const GleanMark: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 100 100" style={style} xmlns="http://www.w3.org/2000/svg">
    <circle cx="46" cy="42" r="26" fill="none" stroke="currentColor" strokeWidth="13" />
    <rect x="0" y="0" width="13" height="34" rx="6" fill="currentColor" transform="translate(64,58) rotate(45)" />
    <rect x="0" y="0" width="11" height="20" rx="5" fill="currentColor" transform="translate(60,8) rotate(28)" />
  </svg>
);

// ── Cards 2 & 3 — Clean white cards with real favicon ────────────────────────
const PlainCard: React.FC<{ startup: Startup }> = ({ startup: s }) => (
  <Link href={`/startups/${s.slug}`} style={styles.cardLink}>
    <div style={styles.plainCard} className="emerging-card">
      <div style={styles.logoTile}>
        <img
          src={faviconUrl(s.id, s.website)}
          alt={s.name}
          width={28}
          height={28}
          style={styles.faviconImg}
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            img.style.display = "none";
            const parent = img.parentElement;
            if (parent) {
              parent.style.background = s.logoBg;
              parent.style.color = s.logoColor;
              parent.style.fontSize = "14px";
              parent.style.fontWeight = "700";
              parent.style.borderRadius = "9px";
              parent.textContent = s.logoInitial;
            }
          }}
        />
      </div>
      <h3 style={styles.plainTitle}>{s.name}</h3>
      <p style={styles.plainCategory}>{s.category}</p>
      <p style={styles.plainDesc}>{s.shortDesc}</p>
      <p style={styles.plainMeta}>
        {s.founded}
        <span style={styles.dot}> • </span>
        {s.employees}
      </p>
    </div>
  </Link>
);

// ── Card 4 — Mistral AI: stepped diagonal pixel mosaic ────────────────────────
const MosaicCard: React.FC<{ startup: Startup }> = ({ startup: s }) => {
  const COLS = 6;
  const ROWS = 6;

  const cells = Array.from({ length: ROWS * COLS }, (_, i) => {
    const r = Math.floor(i / COLS);
    const c = i % COLS;
    const distFromCorner = (ROWS - 1 - r) + (COLS - 1 - c);
    const maxDist = (ROWS - 1) + (COLS - 1);
    const t = 1 - distFromCorner / maxDist;

    if (t < 0.28) {
      return <div key={i} style={{ background: "transparent" }} />;
    }

    let hue: string;
    if (t < 0.5) hue = "#FFE17A";
    else if (t < 0.68) hue = "#FFC233";
    else if (t < 0.84) hue = "#FF9A2E";
    else hue = "#FF6A1A";

    const opacity = Math.min(1, (t - 0.2) * 1.3);

    return <div key={i} style={{ background: hue, opacity }} />;
  });

  return (
    <Link href={`/startups/${s.slug}`} style={styles.cardLink}>
      <div style={styles.mosaicCard} className="emerging-card">
        <div style={styles.mosaicGrid} aria-hidden="true">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
              width: "100%",
              height: "100%",
            }}
          >
            {cells}
          </div>
        </div>

        <div style={styles.mosaicContent} className="max-w-[78%] sm:max-w-[74%] lg:max-w-[70%]">
          <div style={styles.logoTile}>
            <img
              src={faviconUrl(s.id, s.website)}
              alt={s.name}
              width={28}
              height={28}
              style={styles.faviconImg}
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                img.style.display = "none";
                const parent = img.parentElement;
                if (parent) {
                  parent.style.background = s.logoBg;
                  parent.style.color = s.logoColor;
                  parent.style.fontSize = "14px";
                  parent.style.fontWeight = "700";
                  parent.style.borderRadius = "9px";
                  parent.textContent = s.logoInitial;
                }
              }}
            />
          </div>
          <h3 style={styles.plainTitle}>{s.name}</h3>
          <p style={styles.plainCategory}>{s.category}</p>
          <p style={styles.plainDesc}>{s.shortDesc}</p>
          <p style={styles.plainMeta}>
            {s.founded}
            <span style={styles.dot}> • </span>
            {s.employees}
          </p>
        </div>
      </div>
    </Link>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const CARD_H = 190;
const RADIUS = 16;
const FONT = '"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';

const styles: Record<string, React.CSSProperties> = {
  section: {
    width: "100%",
    maxWidth: 1280,
    margin: "0",
    boxSizing: "border-box" as const,
    fontFamily: FONT,
  },

  headerRow: {
    display: "flex",
    flexWrap: "wrap" as const,
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 16,
  },
  headerLeft: {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
  },
  numberBadge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 20,
    height: 20,
    borderRadius: "50%",
    background: "#FCE4EC",
    color: "#E84393",
    fontSize: 11,
    fontWeight: 700,
    marginTop: 1,
    flexShrink: 0,
    lineHeight: 1,
  },
  heading: {
    fontSize: 16,
    fontWeight: 700,
    color: "#111827",
    margin: 0,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
  },
  subheading: {
    fontSize: 12.5,
    color: "#9CA3AF",
    margin: "3px 0 0",
    lineHeight: 1.4,
  },
  viewAll: {
    fontSize: 12.5,
    fontWeight: 600,
    color: "#6B7280",
    textDecoration: "none",
    marginTop: 2,
    whiteSpace: "nowrap" as const,
  },

  grid: {
    display: "grid",
    gap: 12,
    alignItems: "stretch",
  },

  // Shared wrapper for the <Link> around every card — strips default link
  // styling and lets the inner card div control all visuals.
  cardLink: {
    display: "block",
    textDecoration: "none",
    color: "inherit",
    height: "100%",
  },

  // ─── Card 1: Glean — lavender gradient + brand mark ─────────────────────────
  gleanCard: {
    position: "relative",
    overflow: "hidden",
    minHeight: CARD_H,
    borderRadius: RADIUS,
    background: "#FFFFFF",
    border: "1px solid rgba(0,0,0,0.04)",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    padding: "20px 22px 18px",
    boxSizing: "border-box" as const,
    cursor: "pointer",
    transition: "box-shadow 0.2s ease, transform 0.2s ease",
  },
  gleanGradientBloom: {
    position: "absolute",
    inset: 0,
    background: `
      radial-gradient(120% 100% at 0% 0%, #E4DAFD 0%, #EEE7FE 30%, #F8F6FE 55%, #FFFFFF 78%),
      linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.6) 70%, #FFFFFF 100%)
    `,
    zIndex: 0,
  },
  // Mark cluster — sizing/position now handled responsively via className
  // (width/height/right removed here so the Tailwind classes can apply).
  gleanMarkWrap: {
    position: "absolute",
    top: "46%",
    transform: "translateY(-50%)",
    zIndex: 1,
    pointerEvents: "none",
  },
  gleanMarkSolid: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    color: "#6D5BD0",
  },
  // Echo: bigger blur radius, offset further left+down so it spreads wide
  // and low behind the solid mark — matches the soft wide shadow in reference.
  gleanMarkEcho: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    color: "#BCB2F0",
    opacity: 0.5,
    filter: "blur(4px)",
    transform: "translate(-26px, 18px)",
  },
  // maxWidth now handled responsively via className
  gleanContent: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    flexDirection: "column" as const,
    height: "100%",
  },

  glassTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 4px",
    letterSpacing: "-0.01em",
  },
  glassCategory: {
    fontSize: 11.5,
    color: "#8B8FA3",
    margin: "0 0 14px",
    fontWeight: 500,
  },
  glassDesc: {
    fontSize: 12.5,
    lineHeight: 1.5,
    color: "#374151",
    margin: "0 0 auto",
    flexGrow: 1,
    fontWeight: 500,
  },
  glassMeta: {
    fontSize: 11.5,
    color: "#9CA3AF",
    marginTop: 12,
    fontWeight: 500,
  },

  // ─── Cards 2 & 3: plain white ────────────────────────────────────────────────
  plainCard: {
    minHeight: CARD_H,
    background: "#FFFFFF",
    border: "1px solid #ECEEF1",
    borderRadius: RADIUS,
    padding: "18px 16px",
    display: "flex",
    flexDirection: "column" as const,
    boxSizing: "border-box" as const,
    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
    cursor: "pointer",
    transition: "box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease",
  },

  logoTile: {
    width: 36,
    height: 36,
    borderRadius: 9,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    flexShrink: 0,
    overflow: "hidden",
    background: "#F8F9FA",
  },
  faviconImg: {
    display: "block",
    objectFit: "contain" as const,
    borderRadius: 7,
  },

  plainTitle: {
    fontSize: 13.5,
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 2px",
    letterSpacing: "-0.005em",
  },
  plainCategory: {
    fontSize: 11,
    color: "#9CA3AF",
    margin: "0 0 8px",
    fontWeight: 500,
  },
  plainDesc: {
    fontSize: 11.5,
    lineHeight: 1.5,
    color: "#4B5563",
    margin: "0 0 auto",
    flexGrow: 1,
  },
  plainMeta: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 10,
    fontWeight: 500,
  },

  // ─── Card 4: Mistral — pixel mosaic ──────────────────────────────────────────
  mosaicCard: {
    position: "relative",
    overflow: "hidden",
    minHeight: CARD_H,
    borderRadius: RADIUS,
    background: "#FFFFFF",
    border: "1px solid #ECEEF1",
    padding: "18px 16px",
    display: "flex",
    flexDirection: "column" as const,
    boxSizing: "border-box" as const,
    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
    cursor: "pointer",
    transition: "box-shadow 0.2s ease, transform 0.2s ease",
  },
  mosaicGrid: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: "62%",
    zIndex: 0,
  },
  // maxWidth now handled responsively via className
  mosaicContent: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    flexDirection: "column" as const,
    height: "100%",
  },

  dot: {
    color: "#D1D5DB",
    margin: "0 3px",
  },
};

export default EmergingStartups;