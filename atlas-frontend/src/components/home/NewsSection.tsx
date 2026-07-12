"use client";

import Link from "next/link";
import type { NewsItem } from "@/data/homepage";

// ── Colour map ────────────────────────────────────────────────
const TAG_COLORS = ["#FF5A5F", "#10B981", "#3B82F6", "#8B5CF6", "#F59E0B"];


// ── Bookmark icon ─────────────────────────────────────────────
function BookmarkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

// ── Logo box ──────────────────────────────────────────────────
function LogoBox({
  domain, bg, initial, size = 44,
}: { domain: string; bg: string; initial: string; size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
        borderRadius: 10,
        background: "transparent",
        border: "1px solid #EBEBEB",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=64&domain=${domain}`}
        width={size}
        height={size}
        style={{ objectFit: "contain", display: "block" }}
        onError={(e) => {
          const el = e.currentTarget as HTMLImageElement;
          el.style.display = "none";
          const parent = el.parentElement;
          if (parent) {
            parent.style.background = bg;
            parent.style.color = "#fff";
            parent.style.fontSize = `${size * 0.38}px`;
            parent.style.fontWeight = "700";
            parent.innerHTML = initial;
          }
        }}
      />
    </div>
  );
}

// ── LEFT: Featured hero card ──────────────────────────────────
function FeaturedCard({ item, color }: { item: NewsItem; color: string }) {
  return (
    <a
      href={item.sourceUrl ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="news-featured-link"
      style={{ display: "flex", flexDirection: "column", height: "100%", cursor: "pointer", textDecoration: "none", color: "inherit" }}
    >
      <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", aspectRatio: "16/9" }}>
        {item.featuredImage && (
          <img
            src={item.featuredImage}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        )}
        <div style={{ position: "absolute", bottom: 12, left: 12 }}>
          <LogoBox domain={item.sourceLogo} bg={item.sourceBg} initial={item.sourceInitial} size={40} />
        </div>
      </div>

      <div style={{ paddingTop: 14, flex: 1, display: "flex", flexDirection: "column" }}>
        <span style={{
          display: "inline-block", fontSize: 10, fontWeight: 700,
          letterSpacing: "0.07em", color,
          textTransform: "uppercase", marginBottom: 6,
        }}>
          {item.tag}
        </span>

        <p style={{
          fontSize: 20, fontWeight: 800, color: "#111",
          lineHeight: 1.28, margin: "0 0 10px", letterSpacing: "-0.01em",
        }}>
          {item.title}
        </p>

        <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6, margin: "0 0 auto" }}>
          {item.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 14 }}>
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>{item.timeAgo}</span>
          <span style={{ fontSize: 12, color: "#D1D5DB" }}>·</span>
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>{item.source}</span>
        </div>
      </div>
    </a>
  );
}

// ── MIDDLE: Feed item ─────────────────────────────────────────
function FeedItem({ item, last, color }: { item: NewsItem; last?: boolean; color: string }) {
  return (
    <a
      href={item.sourceUrl ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="news-feed-item-link"
      style={{
        display: "flex", alignItems: "flex-start", gap: 12,
        padding: "13px 16px",
        borderBottom: last ? "none" : "1px solid #F3F4F6",
        cursor: "pointer",
        flexShrink: 0,
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <LogoBox domain={item.sourceLogo} bg={item.sourceBg} initial={item.sourceInitial} size={44} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5, flexWrap: "wrap" }}>
          <span style={{
            fontSize: 9, fontWeight: 700, letterSpacing: "0.08em",
            color,
            textTransform: "uppercase",
          }}>
            {item.tag}
          </span>
          <span style={{ fontSize: 10, color: "#9CA3AF" }}>{item.timeAgo}</span>
          <span style={{ fontSize: 10, color: "#D1D5DB" }}>·</span>
          <span style={{ fontSize: 10, color: "#9CA3AF" }}>{item.source}</span>
        </div>
        <p style={{
          fontSize: 13, fontWeight: 600, color: "#1F2937",
          lineHeight: 1.45, margin: 0,
          display: "-webkit-box", WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {item.title}
        </p>
      </div>

      <button
        onClick={(e) => e.preventDefault()}
        style={{
          background: "none", border: "none", cursor: "pointer",
          padding: 2, color: "#D1D5DB", flexShrink: 0, marginTop: 2,
        }} aria-label="Bookmark">
        <BookmarkIcon />
      </button>
    </a>
  );
}

// ── RIGHT: Editor's pick item ─────────────────────────────────
function EditorsPickItem({ item, last, color }: { item: NewsItem; last?: boolean; color: string }) {
  return (
    <a
      href={item.sourceUrl ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="news-picks-item-link"
      style={{
        display: "flex", alignItems: "flex-start", gap: 10,
        padding: "12px 16px",
        borderBottom: last ? "none" : "1px solid #F3F4F6",
        cursor: "pointer",
        flexShrink: 0,
        textDecoration: "none",
        color: "inherit",
      }}
    >
      {item.editorsPickImage && (
        <div style={{ width: 90, height: 66, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
          <img
            src={item.editorsPickImage}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <span style={{
          display: "block", fontSize: 9, fontWeight: 700, letterSpacing: "0.08em",
          color,
          textTransform: "uppercase", marginBottom: 3,
        }}>
          {item.tag}
        </span>
        <p style={{
          fontSize: 12, fontWeight: 600, color: "#1F2937",
          lineHeight: 1.4, margin: "0 0 2px",
          display: "-webkit-box", WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {item.title}
        </p>
        <span style={{ fontSize: 10, color: "#9CA3AF" }}>
          {item.timeAgo} · {item.source}
        </span>
      </div>

      <button
        onClick={(e) => e.preventDefault()}
        style={{
          background: "none", border: "none", cursor: "pointer",
          padding: 2, color: "#D1D5DB", flexShrink: 0,
        }} aria-label="Bookmark">
        <BookmarkIcon />
      </button>
    </a>
  );
}

// ── Main export ───────────────────────────────────────────────
export default function NewsSection({ news }: { news: NewsItem[] }) {
  const featured  = news.find((n) => n.featured);
const feedItems = news.filter((n) => !n.featured && !n.editorsPick).slice(0, 5);
const edPicks   = news.filter((n) => n.editorsPick).slice(0, 4);
const getColor  = (idx: number) => TAG_COLORS[idx % TAG_COLORS.length];
  return (
    <section style={{ marginBottom: 52 }}>
      <style>{`
        .news-body {
          display: grid;
          grid-template-columns: 1.15fr 1fr 0.9fr;
          grid-template-rows: auto;
          border: 1px solid #EBEBEB;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
        }
        .news-col-left {
          padding: 20px;
        }
        .news-col-mid {
          border-left: 1px solid #EBEBEB;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .news-col-mid-inner {
          flex: 1;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .news-col-right {
          border-left: 1px solid #EBEBEB;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .news-col-right-inner {
          border-top: 1px solid #F3F4F6;
          overflow: hidden;
          flex: 1;
        }
        .news-feed-footer {
          border-top: 1px solid #F3F4F6;
          padding: 12px 16px;
          text-align: center;
          flex-shrink: 0;
        }
        .news-picks-header {
          padding: 20px 16px 10px;
          flex-shrink: 0;
        }

        /* ── Tablet: 2-col (featured + feed side by side, picks below) ── */
        @media (max-width: 1023px) and (min-width: 640px) {
          .news-body {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto auto;
          }
          .news-col-left {
            grid-column: 1;
            grid-row: 1;
          }
          .news-col-mid {
            grid-column: 2;
            grid-row: 1;
            border-left: 1px solid #EBEBEB;
            border-top: none;
          }
          .news-col-right {
            grid-column: 1 / -1;
            grid-row: 2;
            border-left: none;
            border-top: 1px solid #EBEBEB;
            overflow: visible;
          }
          .news-col-right-inner {
            overflow: visible;
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          .news-picks-header {
            grid-column: 1 / -1;
          }
        }

        /* ── Mobile: single column ── */
        @media (max-width: 639px) {
          .news-body {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
            border-radius: 12px;
          }
          .news-col-left {
            padding: 16px;
            grid-column: 1;
            grid-row: 1;
          }
          .news-col-mid {
            border-left: none;
            border-top: 1px solid #EBEBEB;
            grid-column: 1;
            grid-row: 2;
            overflow: visible;
          }
          .news-col-mid-inner {
            overflow: visible;
            flex: unset;
          }
          .news-col-right {
            border-left: none;
            border-top: 1px solid #EBEBEB;
            grid-column: 1;
            grid-row: 3;
            overflow: visible;
          }
          .news-col-right-inner {
            overflow: visible;
          }
          /* Smaller featured title on mobile */
          .news-featured-title {
            font-size: 17px !important;
          }
          /* Compact logo on mobile */
          .news-feed-footer {
            padding: 10px 14px;
          }
        }

        /* hover states */
        .news-feed-item-link:hover,
        .news-picks-item-link:hover {
          background: #FAFAFA;
        }
        .news-featured-link:hover {
          background: #FAFAFA;
          opacity: 0.95;
        }
      `}</style>

      {/* ── Section header ── */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "#FFF0F0", color: "#FF5A5F",
            fontSize: 10, fontWeight: 700, letterSpacing: "0.07em",
            padding: "4px 11px", borderRadius: 20,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#FF5A5F", display: "inline-block", flexShrink: 0,
            }} />
            LATEST AI NEWS
          </span>
          <Link href="/news" style={{ fontSize: 13, fontWeight: 600, color: "#FF5A5F", textDecoration: "none" }}>
            View all news →
          </Link>
        </div>

        <h2 style={{
          fontSize: "clamp(20px, 2.4vw, 30px)", fontWeight: 900,
          color: "#111", margin: "0 0 4px", letterSpacing: "-0.02em",
        }}>
          Latest AI news
        </h2>
        <p style={{ fontSize: 13, color: "#6B7280", margin: "0 0 8px" }}>
          Top stories, funding updates, and breakthroughs from the AI world.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", display: "inline-block" }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: "#10B981" }}>Live</span>
          <span style={{ fontSize: 11, color: "#9CA3AF" }}>Updated every 5 min</span>
        </div>
      </div>

      {/* ── Three-column body ── */}
      <div className="news-body">

        {/* LEFT: featured */}
        <div className="news-col-left">
          {featured && <FeaturedCard item={featured} color={getColor(0)} />}
        </div>

        {/* MIDDLE: feed */}
        <div className="news-col-mid">
          <div className="news-col-mid-inner">
            {feedItems.map((item, i) => (
  <FeedItem key={item.id} item={item} last={i === feedItems.length - 1} color={getColor(i + 1)} />
))}
          </div>
          <div className="news-feed-footer">
            <Link href="/news" style={{
              fontSize: 13, fontWeight: 600, color: "#FF5A5F",
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4,
            }}>
              View more news →
            </Link>
          </div>
        </div>

        {/* RIGHT: editor's picks */}
        <div className="news-col-right">
          <div className="news-picks-header">
            <p style={{ fontSize: 15, fontWeight: 800, color: "#111", margin: "0 0 2px" }}>
              Editor&apos;s picks
            </p>
            <p style={{ fontSize: 12, color: "#9CA3AF", margin: 0 }}>
              Curated highlights this week.
            </p>
          </div>
          <div className="news-col-right-inner">
            {edPicks.map((item, i) => (
  <EditorsPickItem key={item.id} item={item} last={i === edPicks.length - 1} color={getColor(i)} />
))}
          </div>
        </div>

      </div>
    </section>
  );
}