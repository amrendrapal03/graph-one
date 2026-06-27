"use client";

import { useState, useEffect } from "react";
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
  const { news, searchTerm, subCategory, setSubCategory } = useSignals();
  const [sortBy, setSortBy] = useState<"hot" | "latest" | "discussed">("latest");
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 100;

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, subCategory, sortBy]);

  // Filter based on selected category and global navbar search term
  const filteredNews = news.filter((item) => {
    const globalTerm = searchTerm.toLowerCase();
    const globalMatch = !searchTerm ||
      item.title.toLowerCase().includes(globalTerm) ||
      item.category.toLowerCase().includes(globalTerm) ||
      item.startup_name.toLowerCase().includes(globalTerm) ||
      item.domain.toLowerCase().includes(globalTerm) ||
      (item.tags && item.tags.some((t) => t.toLowerCase().includes(globalTerm)));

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

  // Sort based on selected option
  const sortedNews = [...filteredNews].sort((a, b) => {
    if (sortBy === "discussed") {
      return b.comments_count - a.comments_count;
    }
    if (sortBy === "latest") {
      return news.indexOf(a) - news.indexOf(b);
    }
    // Default to "hot" (upvotes descending)
    return b.upvotes - a.upvotes;
  });

  const totalItems = sortedNews.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedNews = sortedNews.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Group by relative day groups
  const groupedNews: {
    Today: typeof paginatedNews;
    Yesterday: typeof paginatedNews;
    "Earlier This Week": typeof paginatedNews;
  } = {
    Today: [],
    Yesterday: [],
    "Earlier This Week": []
  };

  paginatedNews.forEach((item) => {
    const group = getGroupHeader(item.time);
    groupedNews[group].push(item);
  });

  // Flat array of currently rendered items in chronological display order
  const renderedOnPage = [
    ...groupedNews.Today,
    ...groupedNews.Yesterday,
    ...groupedNews["Earlier This Week"]
  ];

  // Precompute rank map for O(1) lookup to eliminate O(N^2) render loop latency
  const rankMap = new Map(renderedOnPage.map((n, idx) => [n.id, idx]));

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      {/* Main content — offset by sidebar on desktop */}
      <div className="lg:pl-[250px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="px-4 md:px-8 py-6 space-y-6">
          
          {/* Redesigned Hero Banner */}
          <div className="relative overflow-hidden bg-gradient-to-r from-[#EBECEF] via-[#F4E9EB] to-[#FADFE2] border border-[#E2D2D4] rounded-[24px] p-8 md:p-12 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Left Column Content */}
            <div className="z-10 flex-grow max-w-2xl space-y-4 select-none">
              {/* Live Status Badge */}
              <div className="flex items-center space-x-1.5 text-[10px] font-bold tracking-widest text-[#FF385C] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF385C] shrink-0"></span>
                <span>Live AI Intelligence</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl md:text-[36px] font-extrabold tracking-tight text-[#222222] leading-tight">
                  Trending AI News
                </h1>
                <p className="text-[14px] text-[#484848] font-medium leading-relaxed">
                  Real-time updates on breakthroughs, launches, and trends shaping the AI revolution.
                </p>
              </div>
            </div>

            {/* Right Column: Wireframe 3D Globe SVG */}
            <div className="hidden md:flex items-center justify-center shrink-0 w-32 h-32 md:w-40 md:h-40 relative select-none mr-4">
              <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
                <defs>
                  <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF385C" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#FF385C" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="100" cy="100" r="90" fill="url(#globeGlow)" />

                {/* Outer bounding circle */}
                <circle cx="100" cy="100" r="80" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" />

                {/* Tilted Latitudes (Horizontal Ellipses) */}
                <ellipse cx="100" cy="100" rx="80" ry="15" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />
                <ellipse cx="100" cy="100" rx="77" ry="32" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />
                <ellipse cx="100" cy="100" rx="69" ry="50" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />
                <ellipse cx="100" cy="100" rx="53" ry="65" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />

                {/* Tilted Longitudes (Vertical Ellipses) */}
                <ellipse cx="100" cy="100" rx="15" ry="80" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />
                <ellipse cx="100" cy="100" rx="32" ry="77" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />
                <ellipse cx="100" cy="100" rx="50" ry="69" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />
                <ellipse cx="100" cy="100" rx="65" ry="53" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-20 100 100)" />

                {/* Vertical and Horizontal Axis */}
                <line x1="20" y1="100" x2="180" y2="100" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.2" transform="rotate(-20 100 100)" />
                <line x1="100" y1="20" x2="100" y2="180" stroke="#FF385C" strokeWidth="0.6" strokeOpacity="0.2" transform="rotate(-20 100 100)" />

                {/* Solid pink dots at intersections */}
                <circle cx="100" cy="100" r="3" fill="#FF385C" />
                <circle cx="68" cy="88" r="3" fill="#FF385C" />
                <circle cx="132" cy="112" r="3" fill="#FF385C" />
                <circle cx="85" cy="55" r="3" fill="#FF385C" />
                <circle cx="115" cy="145" r="3" fill="#FF385C" />
                <circle cx="145" cy="80" r="4" fill="#FF385C" />
                <circle cx="55" cy="120" r="2.5" fill="#FF385C" />
                <circle cx="105" cy="35" r="3" fill="#FF385C" />
                <circle cx="95" cy="165" r="3.5" fill="#FF385C" />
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

            {/* Dynamic Sorting Dropdown */}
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
                <span>
                  {sortBy === "hot" && "Trending Hot"}
                  {sortBy === "latest" && "Latest News"}
                  {sortBy === "discussed" && "Most Discussed"}
                </span>
                <svg className="w-3 h-3 text-[#9CA3AF] ml-0.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {sortDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setSortDropdownOpen(false)} />
                  <div className="absolute right-0 mt-1.5 z-50 bg-white border border-[#EBEBEB] rounded-xl shadow-lg py-1.5 min-w-[140px] text-xs font-semibold text-[#484848]">
                    <button
                      onClick={() => {
                        setSortBy("hot");
                        setSortDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-[#F7F7F7] flex items-center justify-between ${sortBy === "hot" ? "text-[#FF385C]" : ""}`}
                    >
                      Trending Hot
                    </button>
                    <button
                      onClick={() => {
                        setSortBy("latest");
                        setSortDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-[#F7F7F7] flex items-center justify-between ${sortBy === "latest" ? "text-[#FF385C]" : ""}`}
                    >
                      Latest News
                    </button>
                    <button
                      onClick={() => {
                        setSortBy("discussed");
                        setSortDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-[#F7F7F7] flex items-center justify-between ${sortBy === "discussed" ? "text-[#FF385C]" : ""}`}
                    >
                      Most Discussed
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Grid Layout containing Main Feed and Right Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Side: Date Grouped News Feed */}
            <div className="col-span-1 lg:col-span-2 space-y-6">
              {paginatedNews.length === 0 ? (
                <div className="text-center py-12 bg-white border border-[#EBEBEB] rounded-2xl p-6 text-[#717171] text-xs">
                  No signals found matching &ldquo;{searchTerm}&rdquo;
                </div>
              ) : (
                <>
                  {(["Today", "Yesterday", "Earlier This Week"] as const).map((groupName) => {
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
                            const pageIndex = rankMap.get(item.id) ?? 0;
                            const globalRank = (currentPage - 1) * itemsPerPage + pageIndex + 1;
                            return <NewsRow key={item.id} item={item} rank={globalRank} />;
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {/* Pagination controls with deep violet/purple colors matching img 1 */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-3 py-6 select-none">
                      <button 
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="w-[42px] h-[42px] rounded-full bg-[#4F46E5] text-white hover:bg-[#4338CA] disabled:opacity-40 disabled:hover:bg-[#4F46E5] disabled:cursor-not-allowed flex items-center justify-center transition-all shadow-sm cursor-pointer"
                        aria-label="Previous Page"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="w-[42px] h-[42px] rounded-full bg-[#4F46E5] text-white hover:bg-[#4338CA] disabled:opacity-40 disabled:hover:bg-[#4F46E5] disabled:cursor-not-allowed flex items-center justify-center transition-all shadow-sm cursor-pointer"
                        aria-label="Next Page"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right Side: Sidebar Widgets */}
            <NewsSidebar />

          </div>
        </div>
      </div>
      <Footer plClassName="lg:pl-[250px]" />
    </div>
  );
}
