"use client";

import { useState } from "react";
import { SignalProvider, useSignals } from "@/context/SignalContext";
import Sidebar from "@/components/layout/Sidebar"; // Main left navigation sidebar
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import NewsRow from "@/components/NewsRow";
import NewsSidebar from "@/components/NewsSidebar"; // Local right sidebar widgets

const getGroupHeader = (timeStr: string): "Today" | "Yesterday" | "Earlier This Week" => {
  const normalized = timeStr.toLowerCase();
  if (normalized.includes("minute") || normalized.includes("hour") || normalized.includes("just now")) {
    return "Today";
  }
  if (normalized.includes("1 day") || normalized.includes("yesterday")) {
    return "Yesterday";
  }
  return "Earlier This Week";
};

export default function NewsPage() {
  const { news, searchTerm } = useSignals();
  const [subCategory, setSubCategory] = useState<"all" | "models" | "tools" | "funding" | "research" | "datasets">("all");
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  // Filter based on selected category and global navbar search term
  const filteredNews = news.filter((item) => {
    const globalTerm = searchTerm.toLowerCase();
    const globalMatch = !searchTerm ||
      item.title.toLowerCase().includes(globalTerm) ||
      item.category.toLowerCase().includes(globalTerm) ||
      item.startup_name.toLowerCase().includes(globalTerm) ||
      item.domain.toLowerCase().includes(globalTerm);

    if (!globalMatch) return false;

    if (subCategory !== "all") {
      const itemCat = item.category.toLowerCase();
      if (subCategory === "models" && itemCat !== "ai models") return false;
      if (subCategory === "tools" && itemCat !== "ai tools") return false;
      if (subCategory === "funding" && itemCat !== "funding") return false;
      if (subCategory === "research" && itemCat !== "research") return false;
      if (subCategory === "datasets" && itemCat !== "datasets") return false;
    }

    return true;
  });

  // Sort by item.id to maintain the exact sequential ranking from 1 to 30
  const sortedNews = [...filteredNews].sort((a, b) => a.id - b.id);

  // Group by relative day groups
  const groupedNews: {
    Today: typeof sortedNews;
    Yesterday: typeof sortedNews;
    "Earlier This Week": typeof sortedNews;
  } = {
    Today: [],
    Yesterday: [],
    "Earlier This Week": []
  };

  sortedNews.forEach((item) => {
    const group = getGroupHeader(item.time);
    groupedNews[group].push(item);
  });

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      {/* Main content — offset by sidebar on desktop */}
      <div className="lg:pl-[250px] pt-[64px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="px-4 md:px-8 py-6 space-y-6">
          
          {/* Light-Themed Header Banner */}
          <div className="relative overflow-hidden bg-gradient-to-r from-[#FFF5F6] via-[#FFF9FA] to-[#FFF0F2] border border-[#EAEAEA] rounded-[24px] p-6 md:py-6 md:px-8 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Left Column Content */}
            <div className="z-10 flex-grow max-w-2xl space-y-2 select-none">
              {/* Live Status Badge */}
              <div className="flex items-center space-x-1 bg-[#FF385C]/5 border border-[#FF385C]/12 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold tracking-widest text-[#FF385C] w-fit uppercase">
                <span className="flex h-1.5 w-1.5 relative mr-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF385C] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FF385C]"></span>
                </span>
                <span>Live AI Intelligence</span>
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl md:text-[28px] font-extrabold tracking-tight text-[#222222] leading-tight">
                  Trending AI News
                </h1>
                <p className="text-[12.5px] text-[#717171] font-medium leading-relaxed">
                  Real-time updates on breakthroughs, launches, and trends shaping the AI resolution.
                </p>
              </div>
            </div>

            {/* Right Column: Wireframe Globe SVG */}
            <div className="hidden md:flex items-center justify-center shrink-0 w-32 h-32 md:w-36 md:h-36 relative select-none">
              <svg viewBox="0 0 200 200" className="w-full h-full text-[#FF385C]/12" fill="none" stroke="currentColor" strokeWidth="0.8">
                <circle cx="100" cy="100" r="80" strokeDasharray="3 3" />
                <ellipse cx="100" cy="100" rx="80" ry="25" />
                <ellipse cx="100" cy="100" rx="25" ry="80" />
                <path d="M20 100h160M100 20v160" />
                <circle cx="60" cy="50" r="3.5" fill="#FF385C" opacity="0.7" />
                <circle cx="140" cy="150" r="4" fill="#FF385C" opacity="0.8" />
                <circle cx="150" cy="70" r="2.5" fill="#FF385C" opacity="0.6" />
              </svg>
            </div>
          </div>

          {/* Filter Pills & Sorting Control Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 py-1 border-b border-[#F0F0F0] select-none">
            {/* Category selection pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto py-1">
              {[
                { id: "all", label: "All News" },
                { id: "models", label: "AI Models" },
                { id: "tools", label: "AI Tools" },
                { id: "funding", label: "Funding" },
                { id: "research", label: "Research" },
                { id: "datasets", label: "Datasets" }
              ].map((tab) => {
                const active = subCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSubCategory(tab.id as any)}
                    className={`px-3 py-1.5 text-[11.5px] font-bold rounded-xl transition-all duration-200 cursor-pointer border whitespace-nowrap ${
                      active
                        ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm"
                        : "bg-white border-[#EBEBEB] text-[#484848] hover:border-[#FF385C]/40 hover:text-[#FF385C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Trending Hot Dropdown */}
            <div className="relative shrink-0 self-end sm:self-auto">
              <button
                onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#EBEBEB] rounded-xl text-[11.5px] font-bold text-[#484848] hover:border-[#FF385C]/30 transition-all cursor-pointer"
              >
                {/* Flame Icon */}
                <svg className="w-3.5 h-3.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
                </svg>
                <span>Trending Hot</span>
                <svg className="w-3 h-3 text-[#9CA3AF] ml-0.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {sortDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setSortDropdownOpen(false)} />
                  <div className="absolute right-0 mt-1.5 z-50 bg-white border border-[#EBEBEB] rounded-xl shadow-lg py-1.5 min-w-[140px] text-xs font-semibold text-[#484848]">
                    <button onClick={() => setSortDropdownOpen(false)} className="w-full text-left px-4 py-2 hover:bg-[#F7F7F7] text-[#FF385C] flex items-center justify-between">Trending Hot</button>
                    <button onClick={() => setSortDropdownOpen(false)} className="w-full text-left px-4 py-2 hover:bg-[#F7F7F7] transition-colors">Latest News</button>
                    <button onClick={() => setSortDropdownOpen(false)} className="w-full text-left px-4 py-2 hover:bg-[#F7F7F7] transition-colors">Most Discussed</button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Grid Layout containing Main Feed and Right Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Side: Date Grouped News Feed */}
            <div className="col-span-1 lg:col-span-2 space-y-6">
              {sortedNews.length === 0 ? (
                <div className="text-center py-12 bg-white border border-[#EBEBEB] rounded-2xl p-6 text-[#717171] text-xs">
                  No signals found matching &ldquo;{searchTerm}&rdquo;
                </div>
              ) : (
                (["Today", "Yesterday", "Earlier This Week"] as const).map((groupName) => {
                  const groupItems = groupedNews[groupName];
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="space-y-3">
                      {/* Red bar Date Header Indicator */}
                      <div className="flex items-center space-x-2 pt-1 pb-1">
                        <div className="w-[3px] h-[13px] bg-[#FF385C] rounded-full shrink-0" />
                        <h2 className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF385C]">
                          {groupName}
                        </h2>
                      </div>

                      {/* Unified Feed Container */}
                      <div className="bg-white border border-[#EBEBEB] rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.02)] overflow-hidden">
                        {groupItems.map((item) => {
                          const globalRank = sortedNews.findIndex((n) => n.id === item.id) + 1;
                          return <NewsRow key={item.id} item={item} rank={globalRank} />;
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Side: Sidebar Widgets */}
            <NewsSidebar />

          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
