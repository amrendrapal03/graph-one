"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Job } from "@/data/homepage";
import { WhiteLogo } from "./shared";

const CATEGORY_KEYS = ["all", "engineering", "research", "product", "design", "data"] as const;
type CategoryKey = typeof CATEGORY_KEYS[number];

const CATEGORY_LABELS: Record<CategoryKey, string> = {
  all:         "All Jobs",
  engineering: "Engineering",
  research:    "Research",
  product:     "Product",
  design:      "Design",
  data:        "Data",
};

const CATEGORY_KEYWORDS: Record<CategoryKey, string[]> = {
  all:         [],
  engineering: ["engineer", "engineering", "infrastructure", "backend", "frontend", "platform", "devops", "software", "av engineering", "vehicle sw", "ml performance"],
  research:    ["research", "scientist", "pretraining", "alignment", "rl", "wayve labs", "research scientist"],
  product:     ["product", "pm", "manager", "growth", "strategy", "product & delivery"],
  design:      ["design", "ux", "ui", "creative"],
  data:        ["data", "analytics", "ml", "machine learning", "ai engineer", "spark", "sql"],
};

const SORT_OPTIONS = ["Most recent", "Most relevant", "Highest salary"] as const;
type SortOption = typeof SORT_OPTIONS[number];

const MAX_ROWS      = 15;
const VISIBLE_ROWS  = 5;
const ROW_HEIGHT_PX = 107;
const MAX_HEIGHT_PX = ROW_HEIGHT_PX * VISIBLE_ROWS;

// ── Slug helper ───────────────────────────────────────────────
// Output: jobs/staff-software-engineer-ml-infrastructure-openai-j1
function toJobSlug(title: string, company: string, id: string): string {
  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/jobs/${slugify(title)}-${slugify(company)}-${id}`;
}

export default function LatestJobsSection({ jobs }: { jobs: Job[] }) {  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort]         = useState<SortOption>("Most recent");

  const filteredJobs = useMemo(() => {
const capped = jobs.slice(0, MAX_ROWS);
    const filtered = activeCategory === "all" ? capped : (() => {
      const kws = CATEGORY_KEYWORDS[activeCategory];
      return capped.filter(j =>
        kws.some(kw =>
          j.title.toLowerCase().includes(kw) ||
          (j.tags ?? []).some(t => t.toLowerCase().includes(kw))
        )
      );
    })();

    const sorted = [...filtered];
    if (sort === "Most recent") {
      const toMinutes = (ago: string) => {
        const num = parseFloat(ago);
        if (ago.includes("m")) return num;
        if (ago.includes("h")) return num * 60;
        if (ago.includes("d")) return num * 60 * 24;
        if (ago.includes("w")) return num * 60 * 24 * 7;
        return Infinity;
      };
      sorted.sort((a, b) => toMinutes(a.postedAgo) - toMinutes(b.postedAgo));
    } else if (sort === "Highest salary") {
      const toUpperSalary = (s: string) => {
        const nums = s.replace(/[^0-9–-]/g, " ").trim().split(/[\s–-]+/).map(Number).filter(Boolean);
        return nums.length ? Math.max(...nums) : 0;
      };
      sorted.sort((a, b) => toUpperSalary(b.salary) - toUpperSalary(a.salary));
    }
    return sorted;
  }, [activeCategory, sort]);

  const counts = useMemo<Record<CategoryKey, number>>(() => {
    const out = { all: jobs.length } as Record<CategoryKey, number>;
    (["engineering", "research", "product", "design", "data"] as CategoryKey[]).forEach(key => {
      const kws = CATEGORY_KEYWORDS[key];
      out[key] = jobs.filter(j =>
        kws.some(kw =>
          j.title.toLowerCase().includes(kw) ||
          (j.tags ?? []).some(t => t.toLowerCase().includes(kw))
        )
      ).length;
    });
    return out;
  }, [jobs]);

  return (
    <section className="mb-14">

      <style>{`
        .jobs-scroll::-webkit-scrollbar { width: 3px; }
        .jobs-scroll::-webkit-scrollbar-track { background: transparent; }
        .jobs-scroll::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 99px; }
        .jobs-scroll { scrollbar-width: thin; scrollbar-color: #E5E7EB transparent; }
      `}</style>

      {/* ── Header ── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-md"
            style={{ background: "rgba(255,90,95,0.08)" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#FF5A5F">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 3H8L6 7h12l-2-4z"/>
            </svg>
            <span className="text-[10px] font-bold tracking-widest uppercase"
              style={{ color: "#FF5A5F" }}>Latest AI Jobs</span>
          </div>
          <h2 className="text-[24px] md:text-[30px] font-bold text-[#0D1117] leading-tight mb-1.5">
            Latest AI jobs
          </h2>
          <p className="text-[12px] md:text-[13px]" style={{ color: "#9CA3AF" }}>
            Discover the most recent job openings in AI, ML, and data roles.
          </p>
        </div>
        <a href="/jobs"
          className="flex items-center gap-1 text-[12px] md:text-[13px] font-semibold whitespace-nowrap mt-1 transition-colors"
          style={{ color: "#FF5A5F" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#e04e53")}
          onMouseLeave={e => (e.currentTarget.style.color = "#FF5A5F")}>
          View all →
        </a>
      </div>

      {/* ── Filter + Sort bar ── */}
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 flex-nowrap md:flex-wrap"
          style={{ scrollbarWidth: "none" }}>
          {CATEGORY_KEYS.map(key => {
            const active = activeCategory === key;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 md:px-3.5 py-1.5 rounded-lg text-[11.5px] md:text-[12.5px] border transition-all"
                style={{
                  background:  active ? "#FF5A5F" : "#fff",
                  color:       active ? "#fff"    : "#374151",
                  borderColor: active ? "#FF5A5F" : "#E5E7EB",
                  fontWeight:  active ? 700       : 500,
                }}>
                {CATEGORY_LABELS[key]}
                <span style={{ color: active ? "rgba(255,255,255,0.75)" : "#9CA3AF", fontSize: "11px" }}>
                  {counts[key]}
                </span>
              </button>
            );
          })}
          <button
            className="flex-shrink-0 flex items-center gap-1 px-3 md:px-3.5 py-1.5 rounded-lg text-[11.5px] md:text-[12.5px] font-medium border border-[#E5E7EB] bg-white text-[#374151]">
            More
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        <div className="relative flex-shrink-0">
          <button
            onClick={() => setSortOpen(o => !o)}
            className="flex items-center gap-1.5 px-3 md:px-3.5 py-1.5 rounded-lg text-[11.5px] md:text-[12.5px] font-medium border border-[#E5E7EB] bg-white text-[#374151]">
            <svg width="13" height="13" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 6h18M7 12h10M11 18h2"/>
            </svg>
            <span className="hidden sm:inline">{sort}</span>
            <span className="inline sm:hidden">Sort</span>
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-10 z-30 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1 min-w-[160px]">
              {SORT_OPTIONS.map(o => (
                <button key={o}
                  onClick={() => { setSort(o); setSortOpen(false); }}
                  className="w-full text-left px-4 py-2 text-[12px] transition-colors hover:bg-[#F9F9F9]"
                  style={{ color: sort === o ? "#FF5A5F" : "#374151", fontWeight: sort === o ? 600 : 400 }}>
                  {o}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Job list card ── */}
      <div
        className="jobs-scroll rounded-2xl border border-[#EBEBEB] bg-white overflow-y-auto"
        style={{
          maxHeight: `${MAX_HEIGHT_PX}px`,
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>

        {filteredJobs.map((job, idx) => (
          <JobRow
            key={job.id}
            job={job}
            divider={idx < filteredJobs.length - 1}
          />
        ))}

        {filteredJobs.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-2.5">
            <svg width="34" height="34" fill="none" stroke="#D1D5DB" strokeWidth="1.5" viewBox="0 0 24 24">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 3H8L6 7h12l-2-4z"/>
            </svg>
            <p className="text-[13px]" style={{ color: "#9CA3AF" }}>No jobs found in this category.</p>
            <button onClick={() => setActiveCategory("all")}
              className="text-[12px] font-semibold mt-0.5"
              style={{ color: "#FF5A5F" }}>
              View all jobs →
            </button>
          </div>
        )}
      </div>

      {/* ── Email alert bar ── */}
      <div className="mt-4 flex items-center justify-between gap-3 md:gap-4 px-4 md:px-5 py-4 rounded-2xl border border-[#F0F0F0]"
        style={{ background: "#FAFAFA" }}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(255,90,95,0.10)" }}>
            <svg width="14" height="14" fill="none" stroke="#FF5A5F" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-bold text-[#0D1117]">Get new AI jobs in your inbox</p>
            <p className="text-[11px] hidden sm:block" style={{ color: "#9CA3AF" }}>
              Create a job alert and get the latest opportunities tailored to your preferences.
            </p>
          </div>
        </div>
        <button
          className="flex-shrink-0 flex items-center gap-1.5 px-3 md:px-4 py-2 rounded-xl text-[11px] md:text-[12px] font-bold whitespace-nowrap transition-all border"
          style={{ borderColor: "#FF5A5F", color: "#FF5A5F", background: "transparent" }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "#FF5A5F";
            (e.currentTarget as HTMLButtonElement).style.color = "#fff";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "#FF5A5F";
          }}>
          <span className="hidden sm:inline">Create job alert →</span>
          <span className="inline sm:hidden">Alert →</span>
        </button>
      </div>

    </section>
  );
}


function JobRow({ job, divider }: { job: Job; divider: boolean }) {
  const router = useRouter();
  const slug = toJobSlug(job.title, job.company, job.id);
  const [saved, setSaved] = useState(false);

  const checkSavedStatus = () => {
    if (typeof window !== "undefined") {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      setSaved(savedJobs.includes(job.id));
    }
  };

  useEffect(() => {
    checkSavedStatus();
    window.addEventListener("storage", checkSavedStatus);
    return () => {
      window.removeEventListener("storage", checkSavedStatus);
    };
  }, [job.id]);

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== "undefined") {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      let nextSaved = false;
      let newSavedJobs = [];
      if (savedJobs.includes(job.id)) {
        newSavedJobs = savedJobs.filter((id: string) => id !== job.id);
        nextSaved = false;
      } else {
        newSavedJobs = [...savedJobs, job.id];
        nextSaved = true;
      }
      localStorage.setItem("atlas_saved_jobs", JSON.stringify(newSavedJobs));
      setSaved(nextSaved);
      window.dispatchEvent(new Event("storage"));
    }
  };

  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(slug);
  };

  return (
    <Link
      href={slug}
      className="block group transition-colors hover:bg-[#FAFAFA]"
      style={{ borderBottom: divider ? "1px solid #F3F4F6" : "none", textDecoration: "none", color: "inherit" }}>

      {/* ── Desktop layout (md+) ── */}
      <div className="hidden md:flex items-center gap-4 px-5 lg:px-6 py-4 lg:py-5">

        {/* Logo */}
        <div className="flex-shrink-0">
          <WhiteLogo name={job.company} website={job.website} initial={job.logoInitial} size={48} />
        </div>

        {/* Left: company + title + tags — capped so meta fills the middle */}
        <div className="min-w-0" style={{ flex: "0 1 55%" }}>
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="text-[12px] font-semibold text-[#374151]">{job.company}</span>
            {job.activelyHiring && (
              <span className="flex items-center gap-1 text-[10.5px] font-semibold" style={{ color: "#10B981" }}>
                <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
                Actively hiring
              </span>
            )}
            {job.featured && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-md border"
                style={{ borderColor: "#FF5A5F", color: "#FF5A5F" }}>
                Featured
              </span>
            )}
          </div>
          <p className="text-[13px] lg:text-[14px] font-bold mb-1.5 truncate transition-colors group-hover:text-[#FF5A5F]"
            style={{ color: "#0D1117" }}>
            {job.title}
          </p>
          {job.tags && job.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {job.tags.slice(0, 4).map(tag => (
                <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-md"
                  style={{ background: "#F3F4F6", color: "#6B7280" }}>
                  {tag}
                </span>
              ))}
              {job.tags.length > 4 && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-md"
                  style={{ background: "#F3F4F6", color: "#9CA3AF" }}>
                  +{job.tags.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Vertical divider */}
        <div className="flex-shrink-0 self-stretch w-px" style={{ background: "#F0F0F0" }} />

        {/* Meta — flex-1 so it fills the middle zone */}
        <div className="flex-1 flex flex-col justify-center gap-1 min-w-0">
          <div className="flex items-center gap-1 text-[11px]">
            <span style={{ color: "#9CA3AF" }}>Posted</span>
            <span className="font-semibold" style={{ color: "#FF5A5F" }}>{job.postedAgo}</span>
          </div>
          <span className="flex items-center gap-1 text-[11px]" style={{ color: "#6B7280" }}>
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="truncate">{job.location}</span>
          </span>
          <div className="flex items-center gap-2 text-[11px]" style={{ color: "#6B7280" }}>
            <span className="flex items-center gap-1">
              <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="14" rx="2"/>
                <path d="M16 3H8L6 7h12l-2-4z"/>
              </svg>
              {job.type}
            </span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              {job.salary}
            </span>
          </div>
        </div>

        {/* Apply + Bookmark — stop propagation so clicks don't bubble to Link */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <button
            onClick={handleApplyClick}
            className="px-4 py-2 rounded-xl text-[12px] font-bold transition-all"
            style={{ background: "#FF5A5F", color: "#fff" }}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = "#e04e53")}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = "#FF5A5F")}>
            Apply
          </button>
          <button
            onClick={handleSaveClick}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-all"
            style={{ background: saved ? "#FFEBEF" : "transparent" }}
            onMouseEnter={e => {
              if (!saved) (e.currentTarget as HTMLButtonElement).style.background = "#F3F4F6";
            }}
            onMouseLeave={e => {
              if (!saved) (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            }}>
            <svg width="15" height="15" fill={saved ? "#FF5A5F" : "none"} stroke={saved ? "#FF5A5F" : "#AAAAAA"} strokeWidth="2.4" viewBox="0 0 24 24">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile layout (<md) ── */}
      <div className="flex md:hidden gap-3 px-4 py-4">
        <div className="flex-shrink-0 mt-0.5">
          <WhiteLogo name={job.company} website={job.website} initial={job.logoInitial} size={40} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
            <span className="text-[11px] font-semibold text-[#374151]">{job.company}</span>
            {job.activelyHiring && (
              <span className="flex items-center gap-1 text-[10px] font-semibold" style={{ color: "#10B981" }}>
                <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
                Hiring
              </span>
            )}
            {job.featured && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border"
                style={{ borderColor: "#FF5A5F", color: "#FF5A5F" }}>
                Featured
              </span>
            )}
          </div>
          <p className="text-[13px] font-bold mb-1.5 leading-snug group-hover:text-[#FF5A5F] transition-colors"
            style={{ color: "#0D1117" }}>
            {job.title}
          </p>
          {job.tags && job.tags.length > 0 && (
            <div className="flex items-center gap-1 flex-wrap mb-2">
              {job.tags.slice(0, 3).map(tag => (
                <span key={tag} className="text-[9.5px] font-medium px-1.5 py-0.5 rounded"
                  style={{ background: "#F3F4F6", color: "#6B7280" }}>
                  {tag}
                </span>
              ))}
              {job.tags.length > 3 && (
                <span className="text-[9.5px] font-medium px-1.5 py-0.5 rounded"
                  style={{ background: "#F3F4F6", color: "#9CA3AF" }}>
                  +{job.tags.length - 3}
                </span>
              )}
            </div>
          )}
          <div className="flex items-center gap-2 flex-wrap mb-3 text-[10.5px]" style={{ color: "#6B7280" }}>
            <span className="flex items-center gap-0.5">
              <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              {job.location}
            </span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span>{job.type}</span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span>{job.salary}</span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span className="font-semibold" style={{ color: "#FF5A5F" }}>{job.postedAgo}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleApplyClick}
              className="px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition-all"
              style={{ background: "#FF5A5F", color: "#fff" }}
              onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = "#e04e53")}
              onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = "#FF5A5F")}>
              Apply
            </button>
            <button
              onClick={handleSaveClick}
              className="w-7 h-7 flex items-center justify-center rounded-lg transition-all"
              style={{ background: saved ? "#FFEBEF" : "#F3F4F6" }}>
              <svg width="13" height="13" fill={saved ? "#FF5A5F" : "none"} stroke={saved ? "#FF5A5F" : "#AAAAAA"} strokeWidth="2.4" viewBox="0 0 24 24">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

    </Link>
  );
}