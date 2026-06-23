"use client";

import React from "react";
import Link from "next/link";
import {
  ALL_STARTUPS,
  RECENTLY_FUNDED_EXTRA,
  BREAKOUT_UPDATES,
  STARTUPS_TO_WATCH,
  FundingEntry,
} from "@/data/startups";

// ── Favicon helper ────────────────────────────────────────────────────────────
// Google's favicon service is the sole logo source here — reliable across the
// board for brand domains. If it ever truly fails to load (network error,
// domain unreachable, etc.) onError fires and we fall back to the initial
// letter.
const DOMAIN_MAP: Record<string, string> = {
  "pika": "pika.art",
  "cognition-ai": "cognition.ai",
  "adept-ai": "adept.ai",
  "xai": "x.ai",
  "databricks": "databricks.com",
  "mistral": "mistral.ai",
  "fireworks-ai": "fireworks.ai",
  "typeface": "typeface.ai",
  "granola": "granola.ai",
  "deepseek": "deepseek.com",
  "openai": "openai.com",
  "cursor": "cursor.com",
};

function domainFor(id: string, website?: string): string {
  return DOMAIN_MAP[id] ?? (website ? website.replace(/^https?:\/\//, "").split("/")[0] : `${id}.com`);
}

function faviconUrl(domain: string): string {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

// ── Row item shape — normalized so all 3 lists render identically ────────────
type ListRow = {
  id: string;
  slug: string;
  domain: string;
  logoColor: string;
  logoInitial: string;
  title: string;
  line1: string;
  line2?: string;
};

// ── Data adapters ──────────────────────────────────────────────────────────────
function getBreakoutRows(): ListRow[] {
  return BREAKOUT_UPDATES.slice(0, 3).map((s) => ({
    id: s.id,
    slug: s.slug,
    domain: domainFor(s.id, s.website),
    logoColor: s.logoColor === "#FFFFFF" ? s.logoBg : s.logoColor,
    logoInitial: s.logoInitial,
    title: s.name,
    line1: s.latestUpdate || s.shortDesc,
  }));
}

function getFundedRows(): ListRow[] {
  const sorted = [...RECENTLY_FUNDED_EXTRA].slice(-6).reverse().slice(0, 3);
  return sorted.map((f: FundingEntry) => {
    // FundingEntry ids sometimes carry a suffix (e.g. "cursor-spacex",
    // "anthropic-h") that isn't a real startup id — fall back to slug,
    // which always matches the canonical company identity.
    const domain = DOMAIN_MAP[f.id] ?? DOMAIN_MAP[f.slug] ?? `${f.slug}.com`;
    return {
      id: f.id,
      slug: f.slug,
      domain,
      logoColor: f.logoColor === "#FFFFFF" ? f.logoBg : f.logoColor,
      logoInitial: f.logoInitial,
      title: f.name,
      line1: `${f.amount} ${f.round}`,
      line2: `${f.date} · ${f.investors.split(",")[0].trim()}`,
    };
  });
}

function getWatchRows(): ListRow[] {
  const source = STARTUPS_TO_WATCH.length >= 3 ? STARTUPS_TO_WATCH : ALL_STARTUPS.filter((s) => s.isWatching);
  return source.slice(0, 3).map((s) => ({
    id: s.id,
    slug: s.slug,
    domain: domainFor(s.id, s.website),
    logoColor: s.logoColor === "#FFFFFF" ? s.logoBg : s.logoColor,
    logoInitial: s.logoInitial,
    title: s.name,
    line1: s.category,
    line2: s.shortDesc,
  }));
}

// ── Logo tile — white background, favicon with initial-letter fallback ───────
const LogoTile: React.FC<{ row: ListRow }> = ({ row }) => {
  const [failed, setFailed] = React.useState(false);

  return (
    <div style={styles.itemLogo} className="w-9 h-9 sm:w-10 sm:h-10">
      {failed ? (
        <span style={{ ...styles.itemLogoFallback, color: row.logoColor }}>
          {row.logoInitial}
        </span>
      ) : (
        <img
          key={row.domain}
          src={faviconUrl(row.domain)}
          alt={row.title}
          width={30}
          height={30}
          style={styles.itemLogoImg}
          className="w-9 h-9 sm:w-10 sm:h-10"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
};

// ── Shared row renderer ───────────────────────────────────────────────────────
const ListItem: React.FC<{ row: ListRow }> = ({ row }) => (
  <Link href={`/startups/${row.slug}`} style={styles.itemLink}>
    <div style={styles.item} className="list-row-item">
      <LogoTile row={row} />
      <div style={styles.itemText}>
        <p style={styles.itemTitle} className="text-[13px] sm:text-[14px]">{row.title}</p>
        <p style={styles.itemLine} className="text-[12px] sm:text-[12.5px]">{row.line1}</p>
        {row.line2 && <p style={styles.itemLine} className="text-[12px] sm:text-[12.5px]">{row.line2}</p>}
      </div>
    </div>
  </Link>
);

// ── Shared card renderer ──────────────────────────────────────────────────────
const ListCard: React.FC<{
  title: string;
  subtitle: string;
  rows: ListRow[];
  viewAllHref: string;
}> = ({ title, subtitle, rows, viewAllHref }) => (
  <div style={styles.card} className="p-4 sm:p-[20px_18px_14px]">
    <div style={styles.cardHeader}>
      <h3 style={styles.cardTitle} className="text-[16px] sm:text-[17px]">{title}</h3>
      <p style={styles.cardSubtitle}>{subtitle}</p>
    </div>

    <div style={styles.itemStack}>
      {rows.map((row) => (
        <ListItem key={row.id} row={row} />
      ))}
    </div>

    <div style={styles.cardFooter}>
      <Link href={viewAllHref} style={styles.arrowButton} className="arrow-btn-hover" aria-label={`View all ${title}`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  </div>
);

// ── Root component ────────────────────────────────────────────────────────────
const ThreeColumnSection: React.FC = () => {
  const breakoutRows = getBreakoutRows();
  const fundedRows = getFundedRows();
  const watchRows = getWatchRows();

  return (
    <section style={styles.section} className="px-4 sm:px-5 lg:px-6 pb-6 sm:pb-8">
      <style>{`
        .list-row-item { transition: background-color 0.15s ease; border-radius: 10px; }
        .list-row-item:hover { background-color: #F8F9FB; }
        .arrow-btn-hover:hover { background-color: #F3F4F6 !important; border-color: #D1D5DB !important; }
      `}</style>
      <div style={styles.grid} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-4">
        <ListCard
          title="Breakout Companies"
          subtitle="Companies making big moves."
          rows={breakoutRows}
          viewAllHref="/startups?filter=breakout"
        />
        <ListCard
          title="Recently Funded AI Startups"
          subtitle="Latest funding announcements."
          rows={fundedRows}
          viewAllHref="/startups?filter=recently-funded"
        />
        <ListCard
          title="Startups to Watch"
          subtitle="High potential companies to keep an eye on."
          rows={watchRows}
          viewAllHref="/startups?filter=watch"
        />
      </div>
    </section>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const FONT = '"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';

const styles: Record<string, React.CSSProperties> = {
  section: {
    width: "100%",
    maxWidth: 1280,
    margin: "0",
    boxSizing: "border-box" as const,
    fontFamily: FONT,
  },

  grid: {
    display: "grid",
    alignItems: "stretch",
  },

  card: {
    display: "flex",
    flexDirection: "column" as const,
    background: "#FFFFFF",
    border: "1px solid #ECEEF1",
    borderRadius: 16,
    boxSizing: "border-box" as const,
    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
  },

  cardHeader: {
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: 700,
    color: "#111827",
    margin: 0,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
  },
  cardSubtitle: {
    fontSize: 12.5,
    color: "#9CA3AF",
    margin: "4px 0 0",
    lineHeight: 1.4,
  },

  itemStack: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 2,
  },

  itemLink: {
    display: "block",
    textDecoration: "none",
    color: "inherit",
  },
  item: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: "10px 6px",
  },

  itemLogo: {
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    overflow: "hidden",
    background: "#FFFFFF",
    border: "1px solid #EEF0F3",
  },
  itemLogoImg: {
    display: "block",
    objectFit: "contain" as const,
  },
  itemLogoFallback: {
    fontSize: 15,
    fontWeight: 700,
  },

  itemText: {
    flex: 1,
    minWidth: 0,
    paddingTop: 1,
  },
  itemTitle: {
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 3px",
    letterSpacing: "-0.005em",
  },
  itemLine: {
    color: "#6B7280",
    margin: 0,
    lineHeight: 1.5,
  },

  cardFooter: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "auto",
    paddingTop: 14,
  },
  arrowButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    borderRadius: "50%",
    border: "1px solid #E5E7EB",
    background: "#FFFFFF",
    color: "#6B7280",
    textDecoration: "none",
    flexShrink: 0,
  },
};

export default ThreeColumnSection;