"use client";
import Link from "next/link";
import { useSignals } from "@/context/SignalContext";
import { useState, useEffect, useRef } from "react";

const SIDEBAR_W = 200;

export default function TopBar() {
  const { searchTerm, setSearchTerm } = useSignals();
  const inputRef = useRef<HTMLInputElement>(null);
  const [placeholder, setPlaceholder] = useState("Search...");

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
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", checkSize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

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

      {/* ── Search bar — left-aligned, flex-1, starts right after sidebar ── */}
      <div className="flex-1 min-w-0 flex items-center pl-2 sm:pl-4 lg:pl-6 pr-2">
        <div
          className="flex items-center gap-3 h-[38px] rounded-xl px-4 cursor-text transition-all w-full"
          style={{
            maxWidth: 580,
            background: "#F7F8FA",
            border: "1.5px solid #E8E8E8",
          }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Search icon */}
          <svg
            width="15"
            height="15"
            fill="none"
            stroke="#9CA3AF"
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
            placeholder={placeholder}
            className="flex-1 bg-transparent outline-none text-[13px] text-[#222] placeholder-[#B8B8B8] min-w-0"
            style={{ caretColor: "#FF5A5F" }}
          />

          {/* "/" kbd badge */}
          <kbd
            className="hidden sm:flex items-center justify-center text-[11px] font-medium text-[#B0B0B0] bg-white rounded-md flex-shrink-0"
            style={{
              border: "1.5px solid #E5E5E5",
              width: 22,
              height: 22,
              lineHeight: 1,
            }}
          >
            /
          </kbd>
        </div>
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

        {/* Avatar + chevron */}
        <button
          suppressHydrationWarning
          className="flex items-center gap-1 hover:bg-slate-50 p-0.5 rounded-xl transition-all cursor-pointer"
          aria-label="User profile"
        >
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
            alt="User Avatar"
            className="w-7 h-7 rounded-full object-cover border border-slate-100"
          />
          <svg
            className="w-3 h-3 text-slate-400 hidden sm:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}