"use client";

import { useRef, useState } from "react";

type Leader = { name: string; role: string; image?: string };
type Props  = { data: Leader[] };

const AVATAR_SIZE = 72;

function Avatar({ name, image, size }: { name: string; image?: string; size: number }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const palettes  = ["#FFE4E6","#FEF3C7","#DBEAFE","#D1FAE5","#EDE9FE","#FCE7F3"];
  const bg        = palettes[name.charCodeAt(0) % palettes.length];

  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: bg, border: "2.5px solid #EBEBEB",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: size * 0.3, fontWeight: 700, color: "#FF5A5F",
      }}>
        {initials}
      </div>
      {image && !failed && (
        <img
          src={image} alt={name} onError={() => setFailed(true)}
          style={{
            position: "absolute", inset: 0,
            width: size, height: size, borderRadius: "50%",
            objectFit: "cover", border: "2.5px solid #EBEBEB",
          }}
        />
      )}
    </div>
  );
}

export default function LeadershipSection({ data }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") =>
    scrollRef.current?.scrollBy({ left: dir === "left" ? -500 : 500, behavior: "smooth" });

  return (
    <section className="lead-section" style={{
      marginTop: 16, background: "#fff",
      borderRadius: 18, border: "1px solid #EBEBEB",
      padding: "24px 0",
      fontFamily: "'Inter','Helvetica Neue',sans-serif",
      overflow: "hidden",
    }}>
      <style>{`
        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .lead-section { padding: 20px 0 !important; }
          .lead-header { padding: 0 20px !important; margin-bottom: 20px !important; }
        }

        /* ── Phone ── */
        @media (max-width: 640px) {
          .lead-section { padding: 18px 0 !important; border-radius: 14px !important; }
          .lead-header { padding: 0 16px !important; margin-bottom: 16px !important; }
          .lead-title { font-size: 14px !important; }
          .lead-viewall { font-size: 11px !important; }
          .lead-track { padding: 4px 44px !important; }
          .lead-name { font-size: 13px !important; }
          .lead-role { font-size: 11.5px !important; margin-top: 3px !important; }
          .lead-gap-l, .lead-gap-r { width: 18px !important; }
          .lead-divider { height: 40px !important; }
          .lead-arrow { width: 28px !important; height: 28px !important; }
        }

        @media (hover: none) {
          .lead-arrow { opacity: 1 !important; }
        }
      `}</style>

      {/* Header */}
      <div className="lead-header" style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 24, padding: "0 24px",
      }}>
        <span className="lead-title" style={{ fontSize: 16, fontWeight: 700, color: "#0D1117", letterSpacing: "-0.01em" }}>
          Founders &amp; Leadership
        </span>
        <a href="#" className="lead-viewall" style={{ fontSize: 12, fontWeight: 600, color: "#FF5A5F", textDecoration: "none", whiteSpace: "nowrap" }}>
          View all team →
        </a>
      </div>

      {/* Scroll + arrows */}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <button className="lead-arrow" onClick={() => scroll("left")} style={arrowBtn("left")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div
          ref={scrollRef}
          className="lead-track"
          style={{
            display: "flex",
            overflowX: "auto",
            scrollBehavior: "smooth",
            scrollbarWidth: "none",
            flex: 1,
            alignItems: "center",
            padding: "4px 56px",
          }}
        >
          <style>{`.lead-track::-webkit-scrollbar{display:none}`}</style>

          {data.map((person, i) => {
            const isFirst = i === 0;
            const isLast  = i === data.length - 1;

            return (
              <div
                key={person.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                {!isFirst && (
                  <div className="lead-gap-l" style={{ width: 28, flexShrink: 0 }} />
                )}

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  cursor: "pointer",
                }}>
                  <Avatar name={person.name} image={person.image} size={AVATAR_SIZE} />
                  <div>
                    <p className="lead-name" style={{
                      fontSize: 15, fontWeight: 600, color: "#0D1117",
                      margin: 0, whiteSpace: "nowrap",
                    }}>
                      {person.name}
                    </p>
                    <p className="lead-role" style={{
                      fontSize: 13, color: "#9CA3AF",
                      margin: "4px 0 0 0", whiteSpace: "nowrap",
                    }}>
                      {person.role}
                    </p>
                  </div>
                </div>

                {!isLast && (
                  <div className="lead-gap-r" style={{ width: 28, flexShrink: 0 }} />
                )}

                {!isLast && (
                  <div className="lead-divider" style={{
                    width: 1, height: 52,
                    background: "#EBEBEB", flexShrink: 0,
                  }} />
                )}
              </div>
            );
          })}
        </div>

        <button className="lead-arrow" onClick={() => scroll("right")} style={arrowBtn("right")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function arrowBtn(side: "left" | "right") {
  return {
    position: "absolute" as const,
    [side]: 10, zIndex: 10,
    width: 34, height: 34, borderRadius: "50%",
    border: "1px solid #EBEBEB", background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", padding: 0, flexShrink: 0,
  };
}