"use client";

import type { Acquisition } from "@/data/companyProfile";

type Props = {
  data: Acquisition[];
};

export default function AcquisitionsSection({ data }: Props) {
  return (
    <div
  className="acq-card"
  style={{
    background: "#fff",
    border: "1px solid #F0F0F0",
    borderRadius: 16,
    padding: "20px 20px",
    fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
    display: "flex",
    flexDirection: "column",
    height: "100%",          // ← stretch to parent
    maxHeight: 430,          // ← still cap it when content is tall
    boxSizing: "border-box",
  }}
>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
          flexShrink: 0,
        }}
      >
        <span className="acq-title" style={{ fontSize: 17, fontWeight: 700, color: "#111827", letterSpacing: "-0.01em" }}>
          Acquisitions
        </span>
        <button
          className="acq-viewall"
          style={{
            border: "none",
            background: "transparent",
            color: "#FF5A5F",
            fontWeight: 600,
            fontSize: 12,
            cursor: "pointer",
            padding: 0,
            whiteSpace: "nowrap",
          }}
        >
          View all →
        </button>
      </div>

      {/* Scrollable list */}
      <div
        className="acq-scroll"
        style={{
          overflowY: "auto",
          flex: 1,
          scrollbarWidth: "none",
          msOverflowStyle: "none" as React.CSSProperties["msOverflowStyle"],
        }}
      >
        <style>{`
          .acq-inner::-webkit-scrollbar { display: none; }

          /* ── Tablet: ≤ 1024px ── */
          @media (max-width: 1024px) {
            .acq-card { padding: 18px !important; max-height: 360px !important; }
          }

          /* ── Phone: ≤ 640px ── */
          @media (max-width: 640px) {
            .acq-card { padding: 16px 14px !important; max-height: 320px !important; border-radius: 14px !important; }
            .acq-title { font-size: 15px !important; }
            .acq-viewall { font-size: 11px !important; }
            .acq-avatar { width: 34px !important; height: 34px !important; }
            .acq-avatar img { width: 34px !important; height: 34px !important; }
            .acq-year { font-size: 11px !important; }
            .acq-name { font-size: 13px !important; }
            .acq-category { font-size: 10px !important; padding: 2px 8px !important; }
            .acq-rationale { font-size: 11px !important; line-height: 1.45 !important; }
          }
        `}</style>
        <div className="acq-inner" style={{ display: "flex", flexDirection: "column" }}>
          {data.map((acq, i) => (
            <div
              key={acq.companyName}
              style={{
                display: "flex",
                gap: 14,
                paddingBottom: i < data.length - 1 ? 18 : 0,
              }}
            >
              {/* Spine */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                <div
                  className="acq-avatar"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    border: "1.5px solid #ececec",
                    background: "#fafafa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={acq.logoUrl}
                    alt={acq.companyName}
                    style={{ width: 40, height: 40, objectFit: "contain" }}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
                {i < data.length - 1 && (
                  <div style={{ width: 1.5, flex: 1, minHeight: 14, background: "#ececec", marginTop: 4 }} />
                )}
              </div>

              {/* Content */}
              <div style={{ flex: 1, paddingTop: 2, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                  <span className="acq-year" style={{ fontSize: 12, fontWeight: 600, color: "#FF5A5F" }}>{acq.year}</span>
                  <span className="acq-name" style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>{acq.companyName}</span>
                </div>
                <div
                  className="acq-category"
                  style={{
                    fontSize: 11,
                    color: "#FF5A5F",
                    background: "#fff0f0",
                    borderRadius: 20,
                    padding: "2px 9px",
                    display: "inline-block",
                    marginBottom: 5,
                    fontWeight: 500,
                  }}
                >
                  {acq.category}
                </div>
                <div className="acq-rationale" style={{ fontSize: 12, color: "#555", lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 500, color: "#888" }}>Strategic rationale: </span>
                  {acq.strategicRationale}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}