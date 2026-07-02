"use client";

import type { NewsItem } from "@/data/companyProfile";

type Props = { news: NewsItem[] };

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  Product:     { bg: "#d1fae5", text: "#065f46" },
  Funding:     { bg: "#dbeafe", text: "#1e40af" },
  Partnership: { bg: "#ede9fe", text: "#4c1d95" },
  Strategy:    { bg: "#fef9c3", text: "#713f12" },
  Research:    { bg: "#fee2e2", text: "#7f1d1d" },
};

export default function LatestNewsSection({ news }: Props) {
  return (
    <section style={{
      background: "#fff",
      borderRadius: 16,
      border: "1px solid #ebebeb",
      padding: "20px",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      display: "flex",
      flexDirection: "column",
      boxSizing: "border-box",
      height: "100%",
    }}>
      <style>{`._ns::-webkit-scrollbar{display:none}`}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexShrink: 0 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111", margin: 0 }}>Latest News</h2>
        <a href="#" style={{ fontSize: 12, color: "#FF5A5F", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>
          View all news →
        </a>
      </div>

      <div className="_ns" style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none" as const }}>
        {news.map((item, idx) => {
          const cat = CATEGORY_COLORS[item.category] ?? { bg: "#f3f4f6", text: "#374151" };
          const isLast = idx === news.length - 1;
          return (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                padding: "11px 4px",
                borderBottom: isLast ? "none" : "1px solid #f3f3f3",
                textDecoration: "none",
                borderRadius: 6,
                transition: "background 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#fafafa")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              {/* Logo */}
              <div style={{
                width: 32, height: 32, borderRadius: 7,
                border: "1px solid #ebebeb", background: "#fafafa",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, overflow: "hidden",
              }}>
                <img src={item.sourceLogoUrl} alt={item.source} width={26} height={26} style={{ objectFit: "contain" }} />
              </div>

              {/* Middle: source+time, then headline */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                  <span style={{ fontSize: 11, color: "#717171", fontWeight: 500, whiteSpace: "nowrap" }}>{item.source}</span>
                  <span style={{ fontSize: 10, color: "#b0b8c1" }}>·</span>
                  <span style={{ fontSize: 11, color: "#b0b8c1", whiteSpace: "nowrap" }}>{item.timeAgo}</span>
                </div>
                <p style={{
                  fontSize: 12.5, color: "#222", fontWeight: 500, margin: 0,
                  lineHeight: 1.45,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical" as const,
                  overflow: "hidden",
                }}>
                  {item.headline}
                </p>
              </div>

              {/* Pill — right side, vertically centered */}
              <div style={{
                flexShrink: 0,
                padding: "3px 9px",
                borderRadius: 20,
                background: cat.bg,
                fontSize: 10.5,
                fontWeight: 600,
                color: cat.text,
                whiteSpace: "nowrap",
                alignSelf: "center",
              }}>
                {item.category}
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}