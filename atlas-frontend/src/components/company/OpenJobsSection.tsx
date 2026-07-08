"use client";

import Link from "next/link";
import type { JobListing } from "@/data/companyProfile";

type Props = { jobs: JobListing[] };

// Unified scroll height across all three sibling sections (News/Jobs/Research)
const SCROLL_H = 392;
const ROW_PADDING = "14px 4px";

const JOB_TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  "Full-time":  { bg: "#fee2e2", text: "#991b1b" },
  "Part-time":  { bg: "#fef9c3", text: "#713f12" },
  "Contract":   { bg: "#ede9fe", text: "#4c1d95" },
  "Internship": { bg: "#d1fae5", text: "#065f46" },
};

function toJobSlug(title: string, logoUrl: string): string {
  // extract domain from logoUrl to get company name
  const domain = logoUrl.match(/domain=([^&]+)/)?.[1] ?? "company";
  const company = domain.split(".")[0]; // e.g. "openai" from "openai.com"
  const titleSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const companySlug = company.toLowerCase();
  // short id: first 2 chars of title + index-based hash
  const id = "j" + Math.abs(title.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 900 + 100);
  return `${titleSlug}-${companySlug}-${id}`;
}

export default function OpenJobsSection({ jobs }: Props) {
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
    }}>
      <style>{`._js::-webkit-scrollbar { display: none; }`}</style>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
        flexShrink: 0,
      }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#111", margin: 0 }}>Open Jobs</h2>
        <a href="#" style={{ fontSize: 12, color: "#FF5A5F", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>
          View all jobs →
        </a>
      </div>

      <div className="_js" style={{ overflowY: "auto", scrollbarWidth: "none", height: SCROLL_H, flexShrink: 0 }}>
        {jobs.map((job, idx) => {
          const typeStyle = JOB_TYPE_COLORS[job.type] ?? { bg: "#f3f4f6", text: "#374151" };
          const isLast = idx === jobs.length - 1;
          return (
            <Link
  key={idx}
  href={`/jobs/${toJobSlug(job.title, job.logoUrl)}`}
  style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "12px 4px",
    borderBottom: isLast ? "none" : "1px solid #f3f3f3",
    cursor: "pointer",
    borderRadius: 6,
    transition: "background 0.15s",
    textDecoration: "none",
  }}
  onMouseEnter={e => (e.currentTarget.style.background = "#fafafa")}
  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
>
              <div style={{
                width: 32, height: 32, borderRadius: 7,
                border: "1px solid #ebebeb", background: "#fafafa",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, overflow: "hidden",
              }}>
                <img src={job.logoUrl} alt="logo" width={26} height={26} style={{ objectFit: "contain" }} />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: 13, fontWeight: 600, color: "#222",
                  margin: "0 0 2px 0",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {job.title}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 11, color: "#717171", whiteSpace: "nowrap" }}>{job.department}</span>
                  <span style={{ fontSize: 10, color: "#d1d5db" }}>·</span>
                  <span style={{ fontSize: 11, color: "#717171", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{job.location}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                <span style={{
                  padding: "3px 9px", borderRadius: 20,
                  background: typeStyle.bg, fontSize: 10.5,
                  fontWeight: 600, color: typeStyle.text, whiteSpace: "nowrap",
                }}>
                  {job.type}
                </span>
                <span style={{ fontSize: 10.5, color: "#b0b8c1", whiteSpace: "nowrap" }}>{job.postedAgo}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}