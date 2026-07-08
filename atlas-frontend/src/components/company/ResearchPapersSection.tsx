"use client";

import type { ResearchPaper } from "@/data/companyProfile";

type Props = { papers: ResearchPaper[] };

// Unified scroll height across all three sibling sections (News/Jobs/Research)
const SCROLL_H = 392;
const GAP = 8;

function PaperIcon({ variant, color }: { variant: 0 | 1 | 2; color: string }) {
  if (variant === 0) return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="14 2 14 8 20 8" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="16" y1="13" x2="8" y2="13" stroke={color} strokeWidth="1.7" strokeLinecap="round"/>
      <line x1="16" y1="17" x2="8" y2="17" stroke={color} strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  );
  if (variant === 1) return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <polygon points="12 2 2 7 12 12 22 7 12 2" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="2 17 12 22 22 17" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="2 12 12 17 22 12" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const ACCENTS = [
  { hex: "#FF5A5F", r: 255, g: 90,  b: 95  },
  { hex: "#8B85F0", r: 139, g: 133, b: 240 },
  { hex: "#F5A623", r: 245, g: 166, b: 35  },
];

export default function ResearchPapersSection({ papers }: Props) {
  return (
    <section style={{
      background: "#fff",
      borderRadius: 16,
      border: "1px solid #EBEBEB",
      padding: "20px",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      display: "flex",
      flexDirection: "column",
      boxSizing: "border-box",
    }}>
      <style>{`._rp::-webkit-scrollbar { display: none; }`}</style>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
        flexShrink: 0,
      }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111", margin: 0 }}>Research Papers</h2>
        <a href="#" style={{ fontSize: 12, color: "#FF5A5F", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>
          View all →
        </a>
      </div>

      <div
        className="_rp"
        style={{
          overflowY: "auto",
          scrollbarWidth: "none",
          height: SCROLL_H,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          gap: GAP,
        }}
      >
        {papers.map((paper, i) => {
          const accent = ACCENTS[i % ACCENTS.length];
          const { r, g, b } = accent;
          const variant = (i % 3) as 0 | 1 | 2;
          return (
            <a
              key={i}
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "stretch",
                borderRadius: 12,
                border: "1px solid #F3F4F6",
                overflow: "hidden",
                textDecoration: "none",
                flexShrink: 0,
                height: 72,
                background: "#fff",
                transition: "box-shadow 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{
                width: 64, flexShrink: 0, alignSelf: "stretch",
                background: `rgba(${r},${g},${b},0.07)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", width: 48, height: 48, borderRadius: "50%",
                  background: `rgba(${r},${g},${b},0.12)`,
                  filter: "blur(14px)", top: "50%", left: "50%",
                  transform: "translate(-50%,-50%)",
                }} />
                <div style={{
                  width: 34, height: 34, borderRadius: 9,
                  background: `rgba(${r},${g},${b},0.10)`,
                  border: `1px solid rgba(${r},${g},${b},0.18)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  zIndex: 1,
                }}>
                  <PaperIcon variant={variant} color={accent.hex} />
                </div>
              </div>

              <div style={{
                flex: 1, minWidth: 0, display: "flex",
                flexDirection: "column", justifyContent: "center", padding: "0 14px",
              }}>
                <p style={{
                  fontSize: 13, fontWeight: 600, color: "#111",
                  margin: "0 0 4px 0", overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical" as const,
                  lineHeight: 1.35,
                }}>
                  {paper.title}
                </p>
                <span style={{ fontSize: 11, color: "#9CA3AF" }}>{paper.date}</span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}