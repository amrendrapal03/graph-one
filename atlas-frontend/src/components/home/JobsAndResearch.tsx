"use client";
import { LATEST_JOBS, RESEARCH_PAPERS } from "@/data/homepage";
import { SectionHead, WhiteLogo } from "./shared";

export default function JobsAndResearch() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
      {/* Jobs */}
      <div>
        <SectionHead title="Latest AI Jobs" href="/jobs" label="View all jobs →"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {LATEST_JOBS.slice(0, 6).map(job => (
            <div key={job.id} className="p-3.5 bg-white border border-[#F0F0F0] rounded-2xl hover:border-[#E0E0E0] hover:shadow-sm transition-all cursor-pointer">
              <div className="flex items-center gap-2.5 mb-2.5">
                <WhiteLogo name={job.company} website={job.website} initial={job.logoInitial} size={30}/>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold text-[#111] leading-tight truncate">{job.title}</p>
                  <p className="text-[10px] text-[#9CA3AF] truncate">{job.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#9CA3AF] mb-2">
                <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="truncate">{job.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-md bg-[#F5F5F5] text-[#484848]">{job.type}</span>
                {job.isNew && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>New</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Research */}
      <div>
        <SectionHead title="Latest Research Papers" href="/research" label="View all research →"/>
        <div className="space-y-2.5">
          {RESEARCH_PAPERS.slice(0, 4).map(p => (
            <div key={p.id} className="flex items-start gap-3 group cursor-pointer p-2.5 rounded-xl hover:bg-[#F9F9F9] transition-colors">
              <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-white border border-[#F0F0F0] flex items-center justify-center">
                <img src={`https://www.google.com/s2/favicons?sz=64&domain=${p.orgLogo}`} alt={p.org} width={24} height={24} style={{ objectFit: "contain" }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    const parent = (e.target as HTMLImageElement).parentElement;
                    if (parent) { parent.style.background = p.orgBg; parent.style.color = "#fff"; parent.style.fontWeight = "700"; parent.style.fontSize = "14px"; parent.textContent = p.orgInitial; }
                  }}/>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[9px] font-bold uppercase tracking-wide text-[#9CA3AF]">{p.tag}</span>
                  <span className="text-[9px] text-[#DEDEDE]">·</span>
                  <span className="text-[9px] text-[#9CA3AF]">{p.date}</span>
                </div>
                <p className="text-[12px] font-semibold text-[#222] leading-snug line-clamp-2 group-hover:text-[#FF5A5F] transition-colors">{p.title}</p>
                <div className="flex items-center gap-3 mt-1.5 text-[10px] text-[#C0C0C0]">
                  <span className="flex items-center gap-1">
                    <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    {p.likes.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                    {p.bookmarks}
                  </span>
                  <span className="text-[#B0B0B0]">{p.org}</span>
                </div>
              </div>
              <button suppressHydrationWarning className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
                <svg width="13" height="13" fill="none" stroke="#C0C0C0" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}