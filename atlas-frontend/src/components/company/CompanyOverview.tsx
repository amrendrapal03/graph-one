"use client";

import Link from "next/link";
import type { CompanyOverview as CompanyOverviewType } from "@/data/companyProfile";

type Props = { data: CompanyOverviewType };

const Icon = {
  Globe: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/>
    </svg>
  ),
  ArrowUpRight: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M7 7h10v10"/>
    </svg>
  ),
  Calendar: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
  ),
  MapPin: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Users: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Tag: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <circle cx="7" cy="7" r="1.5" fill="#9CA3AF" stroke="none"/>
    </svg>
  ),
  Shield: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  ),
  X: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  YouTube: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  GitHub: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  ),
};

function VerifiedBadge() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="12" fill="#3B82F6"/>
      <path d="M7 12.5l3.5 3.5 6.5-7" stroke="white" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function MetaChip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="ovw-chip" style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, color: "#4B5563", whiteSpace: "nowrap" }}>
      {icon}
      {children}
    </span>
  );
}

function SocialLink({ href, label, hoverColor, children }: {
  href: string; label: string; hoverColor: string; children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{ color: "#6B7280", display: "flex", alignItems: "center", transition: "color 0.15s" }}
      onMouseEnter={e => (e.currentTarget.style.color = hoverColor)}
      onMouseLeave={e => (e.currentTarget.style.color = "#6B7280")}
    >
      {children}
    </a>
  );
}

export default function CompanyOverview({ data }: Props) {
  return (
    <section
      className="ovw-section"
      style={{
        position: "relative",
        background: "#ffffff",
        borderBottom: "1px solid #EBEBEB",
        overflow: "hidden",
        padding: "32px 36px 0 36px",
      }}
    >
      <style>{`
        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .ovw-section { padding: 26px 24px 0 24px !important; }
        }

        /* ── Phone ── */
        @media (max-width: 640px) {
          .ovw-section { padding: 20px 16px 0 16px !important; }
          .ovw-header { flex-direction: row !important; align-items: flex-start !important; gap: 14px !important; }
          .ovw-logo { width: 56px !important; height: 56px !important; min-width: 56px !important; border-radius: 12px !important; }
          .ovw-logo img { width: 58px !important; height: 58px !important; }
          .ovw-name { font-size: 18px !important; }
          .ovw-tagline { font-size: 12.5px !important; max-width: 100% !important; }
          .ovw-chip { font-size: 11.5px !important; }
          .ovw-chiprow { gap: 4px 10px !important; flex-wrap: wrap !important; }

          .ovw-pills { margin-top: 16px !important; padding-bottom: 18px !important; gap: 6px !important; }
          .ovw-pill { font-size: 11px !important; padding: 3px 11px !important; }
          .ovw-arc1 { width: 320px !important; height: 320px !important; bottom: -140px !important; right: -140px !important; }
          .ovw-arc2 { width: 240px !important; height: 240px !important; bottom: -120px !important; right: -120px !important; }
          .ovw-arc3 { width: 160px !important; height: 160px !important; bottom: -100px !important; right: -100px !important; }
        }
      `}</style>

      {/* Decorative arcs */}
      <div className="ovw-arc1" style={{
        position: "absolute", bottom: -200, right: -200, width: 560, height: 560,
        borderRadius: "50%", background: "rgba(255, 90, 95, 0.08)", pointerEvents: "none", zIndex: 0,
      }} />
      <div className="ovw-arc2" style={{
        position: "absolute", bottom: -180, right: -180, width: 420, height: 420,
        borderRadius: "50%", background: "rgba(255, 90, 95, 0.13)", pointerEvents: "none", zIndex: 0,
      }} />
      <div className="ovw-arc3" style={{
        position: "absolute", bottom: -160, right: -160, width: 290, height: 290,
        borderRadius: "50%", background: "rgba(255, 90, 95, 0.20)", pointerEvents: "none", zIndex: 0,
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>

        <div className="ovw-header" style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>

          {/* Logo */}
          <div
            className="ovw-logo"
            style={{
              width: 88, height: 88, minWidth: 88,
              borderRadius: 16,
              background: "#0D1117",
              display: "flex", alignItems: "center", justifyContent: "center",
              overflow: "hidden", flexShrink: 0,
            }}
          >
            <img
  src={data.logoUrl || `https://www.google.com/s2/favicons?domain=${data.website?.replace(/https?:\/\//, "")}&sz=128`}
  alt={data.name}
  style={{ width: 90, height: 90, objectFit: "contain" }}
/>
          </div>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7, minWidth: 0, flex: 1 }}>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <h1 className="ovw-name" style={{ fontSize: 26, fontWeight: 700, color: "#0D1117", margin: 0, lineHeight: 1.2 }}>
                {data.name}
              </h1>
              {data.verified && <VerifiedBadge />}
            </div>

            <p className="ovw-tagline" style={{ fontSize: 13, color: "#6B7280", margin: 0, lineHeight: 1.6, maxWidth: 500 }}>
              {data.tagline}
            </p>

            <div className="ovw-chiprow" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5px 20px" }}>
              <MetaChip icon={<Icon.Globe />}>
              <a  
                  href={`https://${data.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#4B5563", textDecoration: "none", display: "flex", alignItems: "center", gap: 3 }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#FF5A5F")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#4B5563")}
                >
                  {data.website}<Icon.ArrowUpRight />
                </a>
              </MetaChip>
              <MetaChip icon={<Icon.Calendar />}>Founded {data.founded}</MetaChip>
              <MetaChip icon={<Icon.MapPin />}>{data.hq}</MetaChip>
            </div>

            <div className="ovw-chiprow" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5px 16px" }}>
              <MetaChip icon={<Icon.Users />}>{data.employees}</MetaChip>
              <MetaChip icon={<Icon.Tag />}>{data.category}</MetaChip>
              <MetaChip icon={<Icon.Shield />}>{data.status}</MetaChip>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 2, flexWrap: "wrap" }}>
              {data.socials.x && (
                <SocialLink href={data.socials.x} label="X (Twitter)" hoverColor="#0D1117"><Icon.X /></SocialLink>
              )}
              {data.socials.linkedin && (
                <SocialLink href={data.socials.linkedin} label="LinkedIn" hoverColor="#0077B5"><Icon.LinkedIn /></SocialLink>
              )}
              {data.socials.youtube && (
                <SocialLink href={data.socials.youtube} label="YouTube" hoverColor="#FF0000"><Icon.YouTube /></SocialLink>
              )}
              {data.socials.github && (
                <SocialLink href={data.socials.github} label="GitHub" hoverColor="#0D1117"><Icon.GitHub /></SocialLink>
              )}
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="ovw-pills" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22, paddingBottom: 24 }}>
          {data.categoryPills
  .filter((pill) => !pill.startsWith("{"))
  .map((pill) => (
  <Link
    key={pill}
    href={`/startups/all?category=${encodeURIComponent(pill)}`}
              className="ovw-pill"
              style={{
                padding: "4px 13px",
                borderRadius: 99,
                fontSize: 12,
                fontWeight: 500,
                border: "1.5px solid #FF5A5F",
                color: "#FF5A5F",
                background: "#fff",
                textDecoration: "none",
                whiteSpace: "nowrap",
                display: "inline-block",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "#FFF5F5")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "#fff")}
            >
              {pill}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}