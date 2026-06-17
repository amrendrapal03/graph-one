"use client";
import { useState, useEffect, useRef } from "react";

const SIDEBAR_W = 200;

export default function TopBar() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div

      className="fixed
top-0
left-0
right-0
w-full
z-30
flex
items-center
bg-white
border-b
border-[#F0F0F0]
"
      style={{height: 56 }}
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
  typeof window !== "undefined" && window.innerWidth < 640
    ? "Search..."
    : "Search startups, products, investors, jobs and news"
}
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

      {/* ── Right: bell + avatar ── */}
      <div className="flex items-center gap-1 pr-2 sm:pr-5 flex-shrink-0">
        {/* Bell — bare, no box */}
        <button
          suppressHydrationWarning
          className="relative flex items-center justify-center w-9 h-9 rounded-xl hover:bg-[#F7F7F7] transition-colors"
          aria-label="Notifications"
        >
          <svg
            width="19"
            height="19"
            fill="none"
            stroke="#4B5563"
            strokeWidth="1.65"
            viewBox="0 0 24 24"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span
            className="absolute top-[5px] right-[4px] min-w-[16px] h-[16px] rounded-full flex items-center justify-center text-[8px] font-bold text-white leading-none px-[3px]"
            style={{ background: "#FF5A5F" }}
          >
            12
          </span>
        </button>

        {/* Avatar + chevron */}
        <button
          suppressHydrationWarning
          className="flex items-center gap-1.5 pl-1.5 pr-1 py-1 rounded-xl hover:bg-[#F7F7F7] transition-colors"
          aria-label="Account"
        >
          <div
            className="w-[30px] h-[30px] rounded-full overflow-hidden flex-shrink-0"
            style={{ border: "2px solid #E8E8E8" }}
          >
            <img
              src="https://i.pravatar.cc/56?img=47"
              alt="User avatar"
              width={30}
              height={30}
              className="w-full h-full object-cover"
            />
          </div>
          <svg
          className="hidden sm:block"
            width="12"
            height="12"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>
    </div>
  );
}