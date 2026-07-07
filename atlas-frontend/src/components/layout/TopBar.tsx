"use client";
import Link from "next/link";
import { useSignals } from "@/context/SignalContext";
import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ALL_STARTUPS } from "@/data/startups";
import { TOP_INVESTORS, TOP_PRODUCTS } from "@/data/homepage";
import { newsItems } from "@/data/news";

// Static jobs dataset for search indexing to avoid changing/importing from the jobs page component
const SEARCH_JOBS = [
  { id: "t1", title: "Principal Backend Engineer (Distributed Systems & Control Planes)", company: "SmartVerify.ai", location: "United States" },
  { id: "t2", title: "Founding Software Engineer", company: "Lexi", location: "Boston" },
  { id: "t3", title: "Frontend Engineer (Boston)", company: "General Medicine", location: "Boston" },
  { id: "t4", title: "Associate, BizOps & Analytics", company: "Jerry.ai", location: "New York" },
  { id: "t5", title: "Senior Account Manager", company: "VidMob", location: "New York" },
  { id: "e1", title: "Full-Stack Engineer (Boston)", company: "General Medicine", location: "Boston" },
  { id: "e2", title: "Staff Frontend Engineer", company: "Crosby", location: "New York City" },
  { id: "e3", title: "Senior Software Engineer (AI Agents)", company: "Traba", location: "San Francisco" },
  { id: "e4", title: "Forward Deployed Engineer", company: "PermitFlow", location: "New York City" },
  { id: "e5", title: "Senior Software Engineer", company: "Sardine", location: "United States" },
  { id: "p1", title: "Associate, Business Operations - Product Management", company: "Jerry.ai", location: "Toronto" },
  { id: "p2", title: "Senior Product Manager (AI Agents)", company: "Traba", location: "San Francisco" },
  { id: "p3", title: "Product Manager", company: "Skylight", location: "Remote" },
  { id: "p4", title: "Product Manager", company: "Corvee", location: "San Francisco" },
  { id: "p5", title: "Founding Head of Product", company: "Workshop Ventures", location: "United States" },
  { id: "d1", title: "Founding Designer — AI-Native Consumer Experience", company: "Product.ai", location: "Los Angeles" },
  { id: "d2", title: "Founding Designer", company: "kolo", location: "Canada" }
];

const SIDEBAR_W = 200;
const TRENDING_SEARCHES = ["Cursor", "Claude", "Vibe Coding", "Lovable", "Perplexity", "Midjourney", "Runway"];

// Slug Helper Functions
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/&/g, "-and-") // Replace & with 'and'
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
};

const getJobSlug = (title: string, company: string, id: string) => {
  const t = title ? slugify(title) : "job";
  const c = company ? slugify(company) : "company";
  return `${t}-${c}-${id}`;
};

export default function TopBar() {
  const { searchTerm, setSearchTerm } = useSignals();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [placeholder, setPlaceholder] = useState("Search...");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Auth State
  const { user, authenticated, logout, loading } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const profileContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const clickHandler = (e: MouseEvent) => {
      if (profileContainerRef.current && !profileContainerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", clickHandler);
    return () => document.removeEventListener("mousedown", clickHandler);
  }, [dropdownOpen]);

  // Use static search jobs
  const allJobs = SEARCH_JOBS;

  // Filter items based on searchTerm
  const searchResults = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return [];

    const startups = ALL_STARTUPS.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.hqCity.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        s.tags.some((t) => t.toLowerCase().includes(query))
    ).slice(0, 3);

    const products = TOP_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    ).slice(0, 3);

    const investors = TOP_INVESTORS.filter(
      (i) =>
        i.name.toLowerCase().includes(query) ||
        i.type.toLowerCase().includes(query) ||
        i.notable.toLowerCase().includes(query)
    ).slice(0, 3);

    const jobs = allJobs.filter(
      (j) =>
        j.title.toLowerCase().includes(query) ||
        j.company.toLowerCase().includes(query) ||
        j.location.toLowerCase().includes(query)
    ).slice(0, 3);

    const news = newsItems.filter(
      (n) =>
        n.title.toLowerCase().includes(query) ||
        n.category.toLowerCase().includes(query) ||
        n.tags.some((t) => t.toLowerCase().includes(query)) ||
        n.startup_name.toLowerCase().includes(query)
    ).slice(0, 3);

    return { startups, products, investors, jobs, news };
  }, [searchTerm, allJobs]);

  // Flattened results for easy keyboard navigation
  const flatResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const { startups = [], products = [], investors = [], jobs = [], news = [] } = searchResults as any;
    
    return [
      ...startups.map((item: any) => ({ ...item, type: "Startup", title: item.name, subtitle: item.category, url: `/startups/${item.slug}`, badge: "🚀 Startup" })),
      ...products.map((item: any) => ({ ...item, type: "Product", title: item.name, subtitle: item.description, url: `/products/${item.id}`, badge: "📦 Product" })),
      ...investors.map((item: any) => ({ ...item, type: "Investor", title: item.name, subtitle: item.type, url: `/investors/${item.id}`, badge: "💰 Investor" })),
      ...jobs.map((item: any) => ({ ...item, type: "Job", title: item.title, subtitle: item.company, url: `/jobs/${getJobSlug(item.title, item.company, item.id)}`, badge: "💼 Job" })),
      ...news.map((item: any) => ({ ...item, type: "News", title: item.title, subtitle: item.category, url: `/comments/${item.comments_slug}`, badge: "📰 News" }))
    ];
  }, [searchResults, searchTerm]);

  // Reset keyboard selection on search query change
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchTerm]);

  useEffect(() => {
    // Dynamic placeholder to prevent hydration mismatch
    const checkSize = () => {
      if (window.innerWidth < 640) {
        setPlaceholder("Search...");
      } else {
        setPlaceholder("Search startups, products, investors, jobs and news");
      }
    };
    checkSize();
    window.addEventListener("resize", checkSize);

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input/textarea/contenteditable
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.getAttribute("contenteditable") === "true"
      ) {
        if (e.key === "Escape") {
          inputRef.current?.blur();
          setIsFocused(false);
        }
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("resize", checkSize);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (flatResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatResults[selectedIndex];
      if (target) {
        router.push(target.url);
        setIsFocused(false);
        inputRef.current?.blur();
      }
    }
  };

  const handleItemClick = (url: string) => {
    router.push(url);
    setIsFocused(false);
    inputRef.current?.blur();
  };

  return (
    <div
      className="fixed top-0 left-0 right-0 w-full z-30 flex items-center bg-white border-b border-[#F0F0F0]"
      style={{ height: 56 }}
      suppressHydrationWarning
    >
      {/* Desktop sidebar spacer */}
      <div
        className="hidden lg:flex items-center flex-shrink-0 border-r border-[#F0F0F0] h-full"
        style={{ width: SIDEBAR_W }}
      />

      {/* Mobile hamburger */}
      <button
        suppressHydrationWarning
        className="lg:hidden flex flex-col justify-center items-center gap-[5px] flex-shrink-0 ml-4 mr-2 w-8 h-8 rounded-lg hover:bg-[#F7F7F7] transition-colors"
        aria-label="Open menu"
        onClick={() => window.dispatchEvent(new CustomEvent("sidebar:open"))}
      >
        <span className="w-[15px] h-[1.5px] bg-[#484848] rounded-full" />
        <span className="w-[15px] h-[1.5px] bg-[#484848] rounded-full" />
        <span className="w-[15px] h-[1.5px] bg-[#484848] rounded-full" />
      </button>

      {/* ── Search bar with overlay dropdown ── */}
      <div ref={searchContainerRef} className="flex-1 min-w-0 flex items-center pl-2 sm:pl-4 lg:pl-6 pr-2 relative">
        <div
          className="flex items-center gap-3 h-[38px] rounded-xl px-4 cursor-text transition-all w-full relative z-50"
          style={{
            maxWidth: 580,
            background: "#F7F8FA",
            border: isFocused ? "1.5px solid #FF385C" : "1.5px solid #E8E8E8",
            boxShadow: isFocused ? "0 0 0 3px rgba(255, 56, 92, 0.1)" : "none",
          }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Search icon */}
          <svg
            width="15"
            height="15"
            fill="none"
            stroke={isFocused ? "#FF385C" : "#9CA3AF"}
            strokeWidth="1.9"
            viewBox="0 0 24 24"
            className="flex-shrink-0"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            ref={inputRef}
            suppressHydrationWarning
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-transparent outline-none text-[13px] text-[#222] placeholder-[#B8B8B8] min-w-0 font-medium"
            style={{ caretColor: "#FF385C" }}
          />

          {/* Clear button if text exists */}
          {searchTerm && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSearchTerm("");
                inputRef.current?.focus();
              }}
              className="flex items-center justify-center w-5 h-5 rounded-full hover:bg-slate-200 transition-colors"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}

          {/* "/" kbd badge */}
          {!searchTerm && (
            <kbd
              className="hidden sm:flex items-center justify-center text-[10px] font-bold text-[#B0B0B0] bg-white rounded-md flex-shrink-0"
              style={{
                border: "1.5px solid #E5E5E5",
                width: 20,
                height: 20,
                lineHeight: 1,
              }}
            >
              /
            </kbd>
          )}
        </div>

        {/* Global Search Dropdown Overlay */}
        {isFocused && (
          <div
            className="absolute left-2 sm:left-4 lg:left-6 top-full mt-2 w-full max-w-[580px] bg-white border border-[#E8E8E8] shadow-[0_12px_32px_rgba(0,0,0,0.12)] rounded-2xl overflow-hidden z-40 max-h-[480px] overflow-y-auto"
            style={{ animation: "fadeIn 0.15s ease-out" }}
          >
            {/* ── Focus but empty: show Trending Suggestions ── */}
            {!searchTerm.trim() ? (
              <div className="p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9CA3AF] mb-3">Trending Searches</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {TRENDING_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setSearchTerm(term);
                        inputRef.current?.focus();
                      }}
                      className="px-3.5 py-1.5 bg-[#F7F8FA] hover:bg-[#FFF0F2] text-[#484848] hover:text-[#FF385C] rounded-lg text-[12.5px] font-bold transition-all border border-[#E8E8E8] hover:border-[#FF385C]/20"
                    >
                      {term}
                    </button>
                  ))}
                </div>
                
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9CA3AF] mt-5 mb-3">Quick Navigation</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { label: "Startups", path: "/startups", icon: "🚀" },
                    { label: "Products", path: "/products", icon: "📦" },
                    { label: "Investors", path: "/investors", icon: "💰" },
                    { label: "Jobs Portal", path: "/jobs", icon: "💼" },
                    { label: "Latest News", path: "/news", icon: "📰" }
                  ].map((nav) => (
                    <button
                      key={nav.label}
                      onClick={() => handleItemClick(nav.path)}
                      className="flex items-center gap-2 p-2.5 rounded-xl border border-[#EAEAEA] hover:border-[#FF385C]/20 bg-white hover:bg-[#FFF0F2]/10 transition-all text-left"
                    >
                      <span className="text-[16px]">{nav.icon}</span>
                      <span className="text-[12.5px] font-bold text-[#222]">{nav.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* ── Query matching: show results grouped by category ── */
              <div>
                {flatResults.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="text-[28px] mb-2">🔍</div>
                    <p className="text-[13.5px] font-bold text-[#222]">No results found for &ldquo;{searchTerm}&rdquo;</p>
                    <p className="text-[12px] text-[#717171] mt-1">Double check your spelling or search another keyword.</p>
                  </div>
                ) : (
                  <div className="py-2.5">
                    {flatResults.map((item: any, idx: number) => {
                      const isSelected = idx === selectedIndex;
                      return (
                        <div
                          key={item.key}
                          onClick={() => handleItemClick(item.url)}
                          className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-all border-l-[3.5px] ${
                            isSelected
                              ? "bg-[#FFF0F2] border-[#FF385C] text-[#FF385C]"
                              : "border-transparent hover:bg-slate-50 text-[#222]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Entity Icon Fallback */}
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 text-[14px]">
                              {item.type === "Startup" && "🚀"}
                              {item.type === "Product" && "📦"}
                              {item.type === "Investor" && "💰"}
                              {item.type === "Job" && "💼"}
                              {item.type === "News" && "📰"}
                            </div>
                            <div className="min-w-0">
                              <p className={`text-[13px] font-bold truncate leading-tight ${isSelected ? "text-[#FF385C]" : "text-[#222]"}`}>
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[#717171] truncate mt-0.5 max-w-[380px]">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-[#9CA3AF] bg-slate-100 px-2 py-0.5 rounded-full flex-shrink-0 ml-3">
                            {item.badge}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Right: watchlist + divider + bell + avatar ── */}
      <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0 pr-2 sm:pr-5">
        {/* Watchlist Link */}
        <Link
          href="/watchlist"
          className="hidden md:flex items-center gap-1.5 text-[13px] font-semibold text-[#484848] hover:text-[#222] transition-colors"
        >
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
          Watchlist
        </Link>

        {/* Divider */}
        <div className="hidden md:block w-[1px] h-3.5 bg-slate-200" />

        {/* Bell — bare, no box */}
        <button
          suppressHydrationWarning
          className="relative flex items-center justify-center w-8 h-8 rounded-xl hover:bg-[#F7F7F7] transition-colors"
          aria-label="Notifications"
        >
          <svg
            width="18"
            height="18"
            fill="none"
            stroke="#4B5563"
            strokeWidth="1.65"
            viewBox="0 0 24 24"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span
            className="absolute -top-0.5 -right-0.5 bg-[#FF385C] text-white font-extrabold text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white"
          >
            12
          </span>
        </button>

        {/* ── Auth State Avatar / Sign In ── */}
        {!mounted || loading ? (
          <div className="w-8 h-8 rounded-xl bg-slate-100 animate-pulse" />
        ) : authenticated ? (
          <div ref={profileContainerRef} className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 hover:bg-slate-50 p-0.5 rounded-xl transition-all cursor-pointer"
              aria-label="User profile"
            >
              <img
                src={user?.imageUrl || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"}
                alt="User Avatar"
                className="w-7 h-7 rounded-full object-cover border border-slate-100"
              />
              <svg
                className={`w-3 h-3 text-slate-400 hidden sm:block transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 top-[38px] w-56 bg-white border border-[#EBEBEB] rounded-2xl shadow-xl py-3.5 px-4 z-50 flex flex-col gap-2">
                <div className="border-b border-[#F0F0F0] pb-2 mb-1">
                  <p className="text-[13px] font-black text-[#222] truncate">{user?.name || "User"}</p>
                  <p className="text-[11px] text-[#717171] truncate">{user?.email}</p>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFF0F2] text-[#FF5A5F] rounded-xl text-[13px] font-bold transition-all"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/auth/signin"
            className="flex items-center justify-center px-4 py-2 bg-[#FF5A5F] hover:bg-[#e04f53] text-white text-[13px] font-extrabold rounded-xl shadow-sm transition-all active:scale-[0.98]"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
}