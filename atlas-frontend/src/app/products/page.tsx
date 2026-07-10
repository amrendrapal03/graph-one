"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import { fetchApiProductsPage, fetchApiProductsSearch, mapApiToCard, type ProductCard } from "@/data/fetchProducts";

// Brand icon backgrounds
const ICON_BG: Record<string, string> = {
  black: "background:#15161A;color:#fff",
  whiteb: "background:#fff;color:#15161A;border:1px solid #E8E9EE",
  orange: "background:#D97757;color:#fff",
  purple: "background:#8B4DF6;color:#fff",
  pink: "background:linear-gradient(135deg,#FF7A93,#FF4D6D);color:#fff",
  blue: "background:#2F6FED;color:#fff",
  teal: "background:linear-gradient(135deg,#19C6C6,#2BA9D9);color:#fff",
  skyblue: "background:#EAF2FF;color:#2F6FED",
};

function bgStyle(key: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
    black: { background: "#15161A" },
    whiteb: { background: "#fff", border: "1px solid #E8E9EE" },
    orange: { background: "#D97757" },
    purple: { background: "#8B4DF6" },
    pink: { background: "linear-gradient(135deg,#FF7A93,#FF4D6D)" },
    blue: { background: "#2F6FED" },
    teal: { background: "linear-gradient(135deg,#19C6C6,#2BA9D9)" },
    skyblue: { background: "#EAF2FF" },
  };
  return map[key] || map.whiteb;
}

function BrandIcon({ name, size = 46, radius = 13 }: { name: string; size?: number; radius?: number }) {
  const s = Math.round(size * 0.42);
  const wrap = (bg: string, inner: React.ReactNode, extra: React.CSSProperties = {}) => (
    <div style={{ width: size, height: size, borderRadius: radius, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...bgStyle(bg), ...extra }}>{inner}</div>
  );
  switch (name) {
    case "Cursor":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M5 2 21 12 12 13l-2 7L5 2Z" fill="#fff"/></svg>);
    case "Claude":
      return wrap("orange", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4.2 4.2M14.8 14.8 19 19M19 5l-4.2 4.2M9.2 14.8 5 19"/></svg>);
    case "Midjourney":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v10"/><path d="M12 4 6 14h6V4Z"/><path d="M12 6 17 14h-5V6Z"/><path d="M3.5 17c1.1-1 2.2-1 3.3 0s2.2 1 3.3 0 2.2-1 3.3 0 2.2 1 3.3 0 2.2-1 3.3 0"/><path d="M5 20h14"/></svg>);
    case "ChatGPT": case "OpenAI":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97v5.68a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4 14.03A4.5 4.5 0 0 1 2.34 7.87Zm16.6 3.86-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1V12.44a.79.79 0 0 0-.4-.67Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68l-.01 6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z"/></svg>);
    case "Runway":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M4 12h16M12 4v16"/><circle cx="12" cy="12" r="3" fill="#fff" stroke="none"/></svg>);
    case "ElevenLabs":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><rect x="8" y="4" width="3" height="16" rx="1.5"/><rect x="13" y="4" width="3" height="16" rx="1.5"/></svg>);
    case "Perplexity":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><circle cx="7" cy="7" r="1.8"/><circle cx="12" cy="7" r="1.8"/><circle cx="17" cy="7" r="1.8"/><circle cx="7" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="17" cy="12" r="1.8"/><circle cx="7" cy="17" r="1.8"/><circle cx="12" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>);
    case "Notion AI":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M4 4.5h2.5L14 16V5h2.5v14H14L6.5 7.5V19H4V4.5Z"/></svg>);
    case "Descript": case "DescriptAI":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M3 12h2l2-6 3 14 3-11 2 5h6"/></svg>);
    case "Canva AI":
      return wrap("teal", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="9"/><path d="M9 10h6M9 14h4" stroke="#19C6C6" strokeWidth="2" strokeLinecap="round"/></svg>);
    case "Anthropic":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M13.83 4h3.34L22 20h-3.34l-4.83-16ZM6.83 4H2l4.83 16h3.34L6.83 4Z"/></svg>);
    case "Lovable":
      return wrap("pink", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M12 21s-7-4.6-9.7-9A5.6 5.6 0 0 1 12 6a5.6 5.6 0 0 1 9.7 6c-2.7 4.4-9.7 9-9.7 9Z"/></svg>);
    case "Databricks":
      return wrap("orange", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M12 2 3 7v4l9 5 9-5V7l-9-5ZM3 13v4l9 5 9-5v-4l-9 5-9-5Z"/></svg>);
    case "Pinecone":
      return wrap("teal", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M12 2c-1 3-3 5-6 6 3 1 5 3 6 6 1-3 3-5 6-6-3-1-5-3-6-6Z"/></svg>);
    case "Weaviate":
      return wrap("teal", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5Z"/></svg>);
    case "LangChain":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/><path d="M10 7h7v7M14 17H7v-7"/></svg>);
    case "GitHub Copilot":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.12-1.47-1.12-1.47-.91-.62.07-.61.07-.61 1.01.07 1.54 1.04 1.54 1.04.9 1.53 2.35 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.16.58.67.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10Z"/></svg>);
    case "Stable Diffusion":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="9" fill="none" stroke="#fff" strokeWidth="1.8"/><path d="M7 14c1-2 3-3 5-3s4 1 5 3" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/></svg>);
    case "Sora":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><polygon points="5,3 19,12 5,21"/></svg>);
    case "Google Gemini":
      return wrap("blue", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M12 2c-1.5 4-4.5 7-8.5 8.5C7.5 12 10.5 15 12 19c1.5-4 4.5-7 8.5-8.5-4-1.5-7-4.5-8.5-8.5Z"/></svg>);
    case "DALL\u00B7E 3":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="10" r="2" fill="#fff"/><path d="m4 18 5-5 3 3 4-4 4 4"/></svg>);
    case "Suno":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M12 3v18M8 6v12M4 9v6M16 6v12M20 9v6"/></svg>);
    case "Devin":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9l3 3-3 3M13 15h3"/></svg>);
    case "v0 by Vercel":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M1 4l11 16L23 4H1Z"/></svg>);
    case "Figma AI":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8Zm0-20a4 4 0 0 0 0 8h4V4H8Zm0 8a4 4 0 0 0 0 8h4v-8H8Zm8-8h-4v8h4a4 4 0 0 0 0-8Zm0 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/></svg>);
    case "Grammarly":
      return wrap("teal", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>);
    case "Jasper":
      return wrap("orange", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 10h6M9 14h4" stroke="#D97757" strokeWidth="2" strokeLinecap="round"/></svg>);
    case "Synthesia":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="4"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>);
    case "HeyGen":
      return wrap("blue", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="4"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><polygon points="18,4 22,7 18,10"/></svg>);
    case "Lindy AI":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="4" cy="12" r="2"/><circle cx="20" cy="12" r="2"/></svg>);
    case "Replit AI":
      return wrap("orange", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><rect x="6" y="3" width="12" height="5.5" rx="1.5"/><rect x="6" y="9.5" width="12" height="5.5" rx="1.5" opacity="0.7"/><rect x="6" y="16" width="12" height="5" rx="1.5" opacity="0.4"/></svg>);
    case "Pika":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><polygon points="6,3 18,12 6,21"/></svg>);
    case "Copy.ai":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>);
    case "Superhuman":
      return wrap("blue", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M22 6L12 13 2 6"/></svg>);
    case "Leonardo AI":
      return wrap("purple", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>);
    case "Udio":
      return wrap("black", <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M12 3v18M8 6v12M4 9v6M16 6v12M20 9v6"/></svg>);
    default:
      return wrap("black", <span style={{ color: "#fff", fontWeight: 800, fontSize: size * 0.36 }}>{name.charAt(0)}</span>);
  }
}

// ── Custom TopBar matching reference design ──
function GPTopBar({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  onSearchSubmit: () => void;
}) {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-[250px] h-[60px] bg-white border-b border-[#EBEBEB] z-30 flex items-center gap-2 sm:gap-4 px-2 sm:px-5">
      <button className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F3F4F6] flex-shrink-0" aria-label="Menu">
        <svg width="20" height="20" fill="none" stroke="#4B5563" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      {/* Center search */}
      <div className="flex-1 max-w-[200px] sm:max-w-[560px] mx-auto relative min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2.5 h-11 px-3 sm:px-4 rounded-full border border-[#EBEBEB] bg-[#FAFAFA] overflow-hidden">
          <svg width="16" height="16" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input
            className="flex-1 bg-transparent outline-none text-[13px] text-[#1F2430] placeholder:text-[#9CA3AF] truncate min-w-0"
            placeholder="Search startups, products, investors, jobs and news"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") onSearchSubmit(); }}
          />
          <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 rounded border border-[#E5E7EB] bg-white text-[11px] text-[#9CA3AF]">/</kbd>
          <button
            onClick={onSearchSubmit}
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "#EF3050" }}
          >
            <svg width="13" height="13" fill="none" stroke="white" strokeWidth="2.2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <button className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center hover:bg-[#F3F4F6] transition-colors">
          <svg width="18" height="18" fill="none" stroke="#4B5563" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <span className="absolute top-1.5 right-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#EF3050] text-white text-[9px] font-bold flex items-center justify-center">12</span>
        </button>
        <button className="flex items-center gap-1.5">
          <img src="https://i.pravatar.cc/64?img=12" alt="Profile" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover" />
          <svg className="hidden sm:block" width="14" height="14" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
        </button>
      </div>
    </header>
  );
}


// Domains that are placeholders in the source data — skip favicon, use letter avatar.
const PLACEHOLDER_DOMAINS = new Set(["theresanaiforthat.com"]);

// Product logo with graceful fallback: API logoUrl → favicon → letter avatar.
function ProductLogo({
  domain,
  name,
  logoUrl,
  className,
}: {
  domain: string;
  name: string;
  logoUrl?: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const source =
    logoUrl ||
    (domain && !PLACEHOLDER_DOMAINS.has(domain)
      ? `https://www.google.com/s2/favicons?sz=128&domain=${domain}`
      : "");

  if (errored || !source) {
    return (
      <div
        className={`flex items-center justify-center bg-[#1F2430] text-white font-bold ${className ?? ""}`}
      >
        {name?.charAt(0)?.toUpperCase() ?? "?"}
      </div>
    );
  }

  return (
    <img src={source} alt={name} className={className} onError={() => setErrored(true)} />
  );
}

const fallbackProducts: ProductCard[] = [
  { id: 1,  slug: "cursor",           name: "Cursor",           description: "The AI-first code editor built for speed and productivity.",              category: "Code",         badge: "🔥 Trending",          likesCount: 8300,  commentsCount: 173, likes: "8.3K",  comments: "173", domain: "cursor.sh",          launchDate: "2023-03-01" },
  { id: 2,  slug: "claude",           name: "Claude",           description: "AI assistant for thoughtful work and collaboration.",                     category: "Chat",         badge: "❤️ Most used this week", likesCount: 6700, commentsCount: 89,  likes: "6.7K",  comments: "89",  domain: "claude.ai",          launchDate: "2023-07-11" },
  { id: 3,  slug: "midjourney",       name: "Midjourney",       description: "AI image generator for creators and designers.",                          category: "Image",        badge: "⭐ Top rated",          likesCount: 5500,  commentsCount: 386, likes: "5.5K",  comments: "386", domain: "midjourney.com",     launchDate: "2022-07-12" },
  { id: 4,  slug: "chatgpt",          name: "ChatGPT",          description: "Conversational AI for any question or task.",                             category: "Chat",         badge: "❤️ Most used this week", likesCount: 5100, commentsCount: 341, likes: "5.1K",  comments: "341", domain: "chat.openai.com",    launchDate: "2022-11-30" },
  { id: 5,  slug: "runway",           name: "Runway",           description: "AI video creation platform for everyone.",                                category: "Video",        badge: "⬆️ Fastest growing",    likesCount: 3900, commentsCount: 210, likes: "3.9K",  comments: "210", domain: "runwayml.com",       launchDate: "2023-02-06" },
  { id: 6,  slug: "elevenlabs",       name: "ElevenLabs",       description: "AI voice synthesis and audio tools.",                                     category: "Voice",        badge: "🔥 Trending",          likesCount: 3200,  commentsCount: 175, likes: "3.2K",  comments: "175", domain: "elevenlabs.io",      launchDate: "2023-01-23" },
  { id: 7,  slug: "perplexity",       name: "Perplexity",       description: "AI search engine for real-time answers.",                                 category: "Search",       badge: "❤️ Most used this week", likesCount: 2900, commentsCount: 144, likes: "2.9K",  comments: "144", domain: "perplexity.ai",      launchDate: "2022-12-07" },
  { id: 8,  slug: "notion-ai",        name: "Notion AI",        description: "AI notes, docs and knowledge workspace.",                                 category: "Productivity", badge: "",                      likesCount: 2600,  commentsCount: 128, likes: "2.6K",  comments: "128", domain: "notion.so",          launchDate: "2023-02-22" },
  { id: 9,  slug: "descript",         name: "DescriptAI",       description: "Edit audio & video like a doc.",                                          category: "Video",        badge: "",                      likesCount: 2300,  commentsCount: 98,  likes: "2.3K",  comments: "98",  domain: "descript.com",       launchDate: "2022-09-14" },
  { id: 10, slug: "canva-ai",         name: "Canva AI",         description: "Design anything with AI, together.",                                      category: "Design",       badge: "",                      likesCount: 2100,  commentsCount: 86,  likes: "2.1K",  comments: "86",  domain: "canva.com",          launchDate: "2023-03-23" },
  { id: 11, slug: "github-copilot",   name: "GitHub Copilot",   description: "AI pair programmer that suggests code in real time.",                     category: "Code",         badge: "🔥 Trending",          likesCount: 7800,  commentsCount: 412, likes: "7.8K",  comments: "412", domain: "github.com",         launchDate: "2021-10-29" },
  { id: 12, slug: "stable-diffusion", name: "Stable Diffusion", description: "Open-source AI image generation model.",                                 category: "Image",        badge: "",                      likesCount: 4200,  commentsCount: 267, likes: "4.2K",  comments: "267", domain: "stability.ai",       launchDate: "2022-08-22" },
  { id: 13, slug: "sora",             name: "Sora",             description: "AI video generation from text prompts by OpenAI.",                        category: "Video",        badge: "⬆️ Fastest growing",    likesCount: 4800, commentsCount: 523, likes: "4.8K",  comments: "523", domain: "openai.com",         launchDate: "2024-02-15" },
  { id: 14, slug: "gemini",           name: "Google Gemini",    description: "Multimodal AI model by Google for text, code, and images.",               category: "Chat",         badge: "❤️ Most used this week", likesCount: 4500, commentsCount: 198, likes: "4.5K",  comments: "198", domain: "gemini.google.com",  launchDate: "2023-12-06" },
  { id: 15, slug: "dall-e",           name: "DALL·E 3",         description: "Generate images from natural language descriptions.",                     category: "Image",        badge: "",                      likesCount: 3800,  commentsCount: 245, likes: "3.8K",  comments: "245", domain: "openai.com",         launchDate: "2023-09-20" },
  { id: 16, slug: "suno",             name: "Suno",             description: "Generate full songs with vocals and instruments from text.",              category: "Voice",        badge: "🔥 Trending",          likesCount: 3100,  commentsCount: 189, likes: "3.1K",  comments: "189", domain: "suno.com",           launchDate: "2024-03-21" },
  { id: 17, slug: "devin",            name: "Devin",            description: "Autonomous AI software engineer that codes, tests, and deploys.",         category: "Agents",       badge: "⬆️ Fastest growing",    likesCount: 5200, commentsCount: 634, likes: "5.2K",  comments: "634", domain: "cognition.ai",       launchDate: "2024-03-12" },
  { id: 18, slug: "v0",               name: "v0 by Vercel",     description: "Generate production-ready UI from text prompts.",                         category: "Code",         badge: "🔥 Trending",          likesCount: 4100,  commentsCount: 312, likes: "4.1K",  comments: "312", domain: "v0.dev",             launchDate: "2023-11-01" },
  { id: 19, slug: "figma-ai",         name: "Figma AI",         description: "AI design tools built into Figma for faster workflows.",                  category: "Design",       badge: "",                      likesCount: 2800,  commentsCount: 156, likes: "2.8K",  comments: "156", domain: "figma.com",          launchDate: "2023-06-21" },
  { id: 20, slug: "grammarly",        name: "Grammarly",        description: "AI writing assistant for grammar, tone, and clarity.",                    category: "Productivity", badge: "",                      likesCount: 3400,  commentsCount: 201, likes: "3.4K",  comments: "201", domain: "grammarly.com",      launchDate: "2009-07-01" },
  { id: 21, slug: "jasper",           name: "Jasper",           description: "AI platform for marketing content and brand copy.",                       category: "Productivity", badge: "",                      likesCount: 1900,  commentsCount: 87,  likes: "1.9K",  comments: "87",  domain: "jasper.ai",          launchDate: "2021-02-01" },
  { id: 22, slug: "synthesia",        name: "Synthesia",        description: "Create AI avatar videos in minutes, no camera needed.",                   category: "Video",        badge: "",                      likesCount: 2400,  commentsCount: 134, likes: "2.4K",  comments: "134", domain: "synthesia.io",       launchDate: "2020-01-01" },
  { id: 23, slug: "heygen",           name: "HeyGen",           description: "AI video generation with talking avatars for business.",                  category: "Video",        badge: "",                      likesCount: 2000,  commentsCount: 98,  likes: "2.0K",  comments: "98",  domain: "heygen.com",         launchDate: "2022-07-01" },
  { id: 24, slug: "lindy",            name: "Lindy AI",         description: "Build AI agents that handle email, scheduling, and workflows.",           category: "Agents",       badge: "⬆️ Fastest growing",    likesCount: 1600, commentsCount: 67,  likes: "1.6K",  comments: "67",  domain: "lindy.ai",           launchDate: "2023-09-01" },
  { id: 25, slug: "replit",           name: "Replit AI",        description: "AI coding assistant built into the Replit cloud IDE.",                    category: "Code",         badge: "",                      likesCount: 2700,  commentsCount: 156, likes: "2.7K",  comments: "156", domain: "replit.com",         launchDate: "2023-05-01" },
  { id: 26, slug: "pika",             name: "Pika",             description: "Turn text or images into short stylized video clips.",                    category: "Video",        badge: "",                      likesCount: 1800,  commentsCount: 94,  likes: "1.8K",  comments: "94",  domain: "pika.art",           launchDate: "2023-11-27" },
  { id: 27, slug: "copy-ai",          name: "Copy.ai",          description: "AI copywriting for emails, ads, and marketing at scale.",                 category: "Productivity", badge: "",                      likesCount: 1500,  commentsCount: 72,  likes: "1.5K",  comments: "72",  domain: "copy.ai",            launchDate: "2020-10-01" },
  { id: 28, slug: "superhuman",       name: "Superhuman",       description: "AI-powered email client built for speed and inbox zero.",                 category: "Productivity", badge: "",                      likesCount: 1900,  commentsCount: 104, likes: "1.9K",  comments: "104", domain: "superhuman.com",     launchDate: "2019-06-01" },
  { id: 29, slug: "leonardo-ai",      name: "Leonardo AI",      description: "AI image generation for game art and concept design.",                   category: "Image",        badge: "",                      likesCount: 1700,  commentsCount: 88,  likes: "1.7K",  comments: "88",  domain: "leonardo.ai",        launchDate: "2022-12-01" },
  { id: 30, slug: "udio",             name: "Udio",             description: "Create original music tracks in any style with AI.",                      category: "Voice",        badge: "",                      likesCount: 2200,  commentsCount: 145, likes: "2.2K",  comments: "145", domain: "udio.com",           launchDate: "2024-04-10" },
];

const categories = [
  { label: "All", svg: (<><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>) },
  { label: "Chat", svg: (<path d="M21 11.5a8.4 8.4 0 0 1-9.8 8.3 8.6 8.6 0 0 1-3.2-1.2L3 20l1.4-4.9A8.4 8.4 0 1 1 21 11.5Z"/>) },
  { label: "Code", svg: (<path d="m9 18-6-6 6-6M15 6l6 6-6 6"/>) },
  { label: "Agents", svg: (<><circle cx="12" cy="7.5" r="3.3"/><path d="M5 20c0-3.6 3-6.2 7-6.2s7 2.6 7 6.2"/></>) },
  { label: "Image", svg: (<><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5.5-5.5 3 3L18 10l3 4"/></>) },
  { label: "Video", svg: (<><rect x="2.5" y="6.5" width="13" height="11" rx="2"/><path d="m15.5 10.5 5-3v9l-5-3"/></>) },
  { label: "Voice", svg: (<><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/></>) },
  { label: "Productivity", svg: (<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V7M3 12h18"/></>) },
  { label: "More", svg: null, hasArrow: true },
];

const popularNow = [
  { name: "Cursor", category: "AI code editor", domain: "cursor.sh" },
  { name: "Claude", category: "AI assistant", domain: "claude.ai" },
  { name: "Lovable", category: "AI app builder", domain: "lovable.dev" },
  { name: "Midjourney", category: "Image generator", domain: "midjourney.com" },
  { name: "Perplexity", category: "AI search", domain: "perplexity.ai" },
  { name: "Runway", category: "Video gen", domain: "runwayml.com" },
];

const trendingSearches = ["Cursor", "Claude", "Vibe Coding", "Lovable", "Perplexity", "Midjourney", "Runway", "MCP", "AI Agents", "AI Notetaker"];
const mostSearched = [
  { name: "Databricks", domain: "databricks.com" },
  { name: "Notion", domain: "notion.so" },
  { name: "Pinecone", domain: "pinecone.io" },
  { name: "Weaviate", domain: "weaviate.io" },
  { name: "LangChain", domain: "langchain.com" },
];

const heroLogos = [
  { name: "OpenAI", domain: "openai.com", top: "10%", left: "5%" },
  { name: "Anthropic", domain: "anthropic.com", top: "5%", left: "55%" },
  { name: "Cursor", domain: "cursor.sh", top: "40%", left: "30%" },
  { name: "Midjourney", domain: "midjourney.com", top: "60%", left: "0%" },
  { name: "Perplexity", domain: "perplexity.ai", top: "55%", left: "60%" },
];

export default function ProductsPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState<"popular" | "newest">("popular");
  const [email, setEmail] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [products, setProducts] = useState<ProductCard[]>(fallbackProducts);
  const [visibleCount, setVisibleCount] = useState(20);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<ProductCard[] | null>(null);
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Backend pagination bookkeeping — the API now holds 500+ products across
  // many pages, so we page through it instead of only ever loading page 1.
  const [apiPage, setApiPage] = useState(1);
  const [apiPages, setApiPages] = useState(1);
  // Real total product count reported by the backend (e.g. 525) — used for
  // the "Total Products" stat card, since `products.length` only reflects
  // how many have been fetched into memory so far, not the true dataset size.
  const [apiTotal, setApiTotal] = useState<number | null>(null);
  const PAGE_SIZE = 30;

  // Fetch live products from the backend; fall back to dummy data on failure.
  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchApiProductsPage(1, PAGE_SIZE);
      if (!active || !result || result.items.length === 0) return;

      // Overlay API data on matching dummy records (keeps curated likes/comments).
      const dummyBySlug = new Map(fallbackProducts.map((p) => [p.slug, p]));
      const mapped = result.items.map((api) => mapApiToCard(api, dummyBySlug.get(api.slug)));

      // Keep dummy-only products that the API doesn't have yet, so the page stays full.
      const apiSlugs = new Set(result.items.map((a) => a.slug));
      const dummyOnly = fallbackProducts.filter((p) => !apiSlugs.has(p.slug));

      setProducts([...mapped, ...dummyOnly]);
      setApiPage(result.page);
      setApiPages(result.pages);
      setApiTotal(result.total);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Fetch the next page of real products from the backend and merge them in.
  const loadNextApiPage = async () => {
    if (apiPage >= apiPages) return;
    const nextPage = apiPage + 1;
    const result = await fetchApiProductsPage(nextPage, PAGE_SIZE);
    if (!result || result.items.length === 0) return;

    setProducts((prev) => {
      const existingSlugs = new Set(prev.map((p) => p.slug));
      const newCards = result.items
        .filter((api) => !existingSlugs.has(api.slug))
        .map((api) => mapApiToCard(api));
      return [...prev, ...newCards];
    });
    setApiPage(result.page);
  };

  // Backend full-text search with debouncing (300ms).
  // Searches the entire dataset via GET /products?q=... instead of only the
  // handful of pages already loaded into `products` state, so a match on
  // page 140 of 175 is still found.
  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);

    const q = searchQuery.trim();
    if (q.length < 2) {
      setSearchResults(null);
      setSearchLoading(false);
      return;
    }

    setSearchLoading(true);
    searchTimer.current = setTimeout(async () => {
      const cards = await fetchApiProductsSearch(q);

      if (cards && cards.length > 0) {
        setSearchResults(cards);
      } else {
        // Fall back to filtering whatever's already loaded (e.g. API down,
        // or matches only exist among dummy/fallback products).
        const lower = q.toLowerCase();
        const filtered = products.filter(
          (p) =>
            p.name.toLowerCase().includes(lower) ||
            p.description.toLowerCase().includes(lower) ||
            p.category.toLowerCase().includes(lower)
        );
        setSearchResults(filtered.length > 0 ? filtered : null);
      }
      setSearchLoading(false);
    }, 300);

    return () => {
      if (searchTimer.current) clearTimeout(searchTimer.current);
    };
  }, [searchQuery, products]);

  // Live vote counts — seeded from product.likesCount so +1/-1 works from real numbers
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>({});
  // Track which slugs the current user has voted on
  const [votedSlugs, setVotedSlugs] = useState<Set<string>>(new Set());

  // Seed voteCounts once products load so we have real baseline numbers
  useEffect(() => {
    setVoteCounts((prev) => {
      const next = { ...prev };
      products.forEach((p) => {
        if (!(p.slug in next)) next[p.slug] = p.likesCount;
      });
      return next;
    });
  }, [products]);

  // Handle upvote — real +1/-1 on the numeric count, formatted at render time
  const handleVote = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const isVoted = votedSlugs.has(slug);
    setVotedSlugs((prev) => {
      const next = new Set(prev);
      if (isVoted) next.delete(slug); else next.add(slug);
      return next;
    });
    setVoteCounts((prev) => ({
      ...prev,
      [slug]: Math.max(0, (prev[slug] ?? 0) + (isVoted ? -1 : 1)),
    }));
    // TODO: POST /api/v1/products/:slug/vote when auth is live
  };

  // Format a raw count number → "8.3K" style string for display
  const fmtCount = (n: number): string =>
    n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);

  // Derive badge from real likesCount — no more hardcoded strings
  const deriveBadge = (p: ProductCard): string => {
    const n = voteCounts[p.slug] ?? p.likesCount;
    if (n >= 6000) return "🔥 Trending";
    if (n >= 4000) return "❤️ Most used this week";
    if (n >= 3000) return "⬆️ Fastest growing";
    if (p.badge.includes("Top rated") || p.badge.includes("⭐")) return "⭐ Top rated";
    return p.badge; // keep curated badge for lower-ranked products
  };

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(20);
  }, [activeCategory, searchQuery, activeSort]);

  const filteredProducts = (() => {
    // If backend search returned results, use those (already ranked by relevance).
    if (searchQuery.trim().length >= 2 && searchResults) {
      let list: ProductCard[] = searchResults;
      if (activeCategory !== "All") {
        list = list.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());
      }
      return list;
    }

    // Client-side filtering with exact category match (#7 fix).
    let list = activeCategory === "All"
      ? products
      : products.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Real date-based sort (#2 fix).
    if (activeSort === "newest") {
      list = [...list].sort((a, b) => {
        const da = a.launchDate ? new Date(a.launchDate).getTime() : 0;
        const db = b.launchDate ? new Date(b.launchDate).getTime() : 0;
        return db - da;
      });
    } else {
      // popular: sort by current live vote count (#8 fix — rank = real vote order)
      list = [...list].sort((a, b) =>
        (voteCounts[b.slug] ?? b.likesCount) - (voteCounts[a.slug] ?? a.likesCount)
      );
    }
    return list;
  })();

  // Paginated slice
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length || apiPage < apiPages;

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      // If we're about to run out of already-loaded products, pull the next
      // page from the backend first so "load more" keeps working past 30/60/90...
      if (visibleCount + 20 >= products.length && apiPage < apiPages) {
        await loadNextApiPage();
      }
      setVisibleCount((prev) => prev + 20);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <style>{`
        /* Clean typography — matching Product Hunt */
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; }
        h1, h2, h3, h4 { letter-spacing: -0.3px; color: #111827; }
        p, span, div { letter-spacing: 0px; }
        button { letter-spacing: 0px; }

        html, body { overflow-x: hidden; }

        /* ── Products page CSS polish (no layout changes) ── */

        /* Product row hover — subtle lift + accent */
        .gp-row { transition: background .18s ease, box-shadow .18s ease, transform .18s ease; }
        .gp-row:hover { background: #FAFAFA; box-shadow: 0 2px 12px rgba(16,24,40,.05); }
        .gp-row:hover .gp-logo { transform: scale(1.06); box-shadow: 0 4px 12px rgba(0,0,0,.08); }
        .gp-row:hover .gp-name { color: #EF3050; }
        .gp-logo { transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease; }
        .gp-name { transition: color .15s ease; }

        /* Hero orbit logos — gentle float on hover */
        .gp-orbit-logo { transition: transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s ease; }
        .gp-orbit-logo:hover { transform: translateY(-4px) scale(1.05); box-shadow: 0 8px 20px rgba(0,0,0,.1); }

        /* Pills — smooth hover */
        .gp-pill { transition: background .15s ease, color .15s ease, transform .12s ease; }
        .gp-pill:hover { transform: translateY(-1px); }
        .gp-pill:active { transform: translateY(0) scale(.97); }

        /* Buttons — press + glow */
        .gp-btn { transition: transform .15s ease, box-shadow .2s ease, opacity .2s ease; }
        .gp-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(255,90,95,.28); }
        .gp-btn:active { transform: translateY(0) scale(.98); }

        /* Cards — refined hover shadow */
        .gp-card { transition: box-shadow .2s ease, border-color .2s ease, transform .2s ease; }
        .gp-card:hover { box-shadow: 0 8px 28px rgba(16,24,40,.08); transform: translateY(-2px); }

        /* Search bar focus glow */
        .gp-search { transition: border-color .2s ease, box-shadow .2s ease; }
        .gp-search:focus-within { border-color: #EF3050; box-shadow: 0 0 0 4px rgba(255,90,95,.1); }

        /* Category tab smooth */
        .gp-tab { transition: background .15s ease, color .15s ease, border-color .15s ease, transform .12s ease; }
        .gp-tab:hover { transform: translateY(-1px); }

        /* Popular-now tiles */
        .gp-pop { transition: transform .2s cubic-bezier(.34,1.56,.64,1); }
        .gp-pop:hover { transform: translateY(-3px); }
        .gp-pop:hover .gp-pop-logo { box-shadow: 0 6px 16px rgba(0,0,0,.1); }
        .gp-pop-logo { transition: box-shadow .2s ease; }

        /* Collection thumbnails */
        .gp-thumb { transition: transform .25s ease, box-shadow .25s ease; }
        .gp-thumb:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 10px 24px rgba(0,0,0,.1); }

        /* Heart / comment icons */
        .gp-action { transition: color .15s ease, transform .15s ease; }
        .gp-row:hover .gp-action-heart { color: #EF3050; }

        /* Fade-in on load */
        @keyframes gpFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .gp-fade { animation: gpFade .4s ease both; }

        /* Smooth scroll for horizontal rows */
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      <Sidebar />
      <GPTopBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={() => { /* search already filters live via searchQuery state */ }}
      />

      <main className="lg:pl-[250px] pt-[60px]">
        <div className="flex">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Page Header - matching homepage style with data visualization */}
            <section className="px-4 pt-6 pb-5 sm:px-6 lg:px-8 bg-white">
              <div className="mx-auto flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                {/* Left: Heading */}
                <div className="flex-shrink-0">
                  <h1 className="text-[clamp(28px,4.5vw,50px)] font-black text-[#111] leading-[1.1] tracking-tight mb-3">
                    Discover <span style={{ color: "#FF5A5F" }}>AI</span> Products
                  </h1>
                  <p className="text-[14px] text-[#717171] leading-relaxed max-w-[460px]">
                    The latest AI tools and platforms reviewed and ranked by the community
                  </p>
                </div>

                {/* Right: Data Visualization - Animated Stats */}
                <div className="flex gap-4 items-center flex-shrink-0 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                  {/* Card 1: Total Products - Animated Counter */}
                  <div className="group relative bg-gradient-to-br from-[#FF5A5F] to-[#FF7A7E] rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-[140px] cursor-pointer overflow-hidden">
                    {/* Animated background circles */}
                    <div className="absolute -top-8 -right-8 w-24 h-24 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-500" />
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white opacity-10 rounded-full group-hover:scale-150 transition-transform duration-700" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                            <rect x="3" y="3" width="7" height="7" rx="2"/>
                            <rect x="14" y="3" width="7" height="7" rx="2"/>
                            <rect x="14" y="14" width="7" height="7" rx="2"/>
                            <rect x="3" y="14" width="7" height="7" rx="2"/>
                          </svg>
                        </div>
                      </div>
                      <div className="text-[10px] font-bold text-white/80 mb-1 uppercase tracking-widest">Total Products</div>
                      <div className="text-[36px] font-black text-white leading-none mb-2 group-hover:scale-110 transition-transform duration-300">{(apiTotal ?? products.length).toLocaleString()}</div>
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full w-fit">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                          <polyline points="17 6 23 6 23 12"/>
                        </svg>
                        <span className="text-[10px] font-bold text-white">+24 this week</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Categories - Icon Grid */}
                  <div className="group relative bg-gradient-to-br from-[#3B82F6] to-[#60A5FA] rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-[140px] cursor-pointer overflow-hidden">
                    {/* Animated pulse effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white opacity-0 rounded-full group-hover:opacity-20 group-hover:scale-150 transition-all duration-500" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:-rotate-12 transition-transform duration-300">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="none">
                            <rect x="3" y="3" width="5" height="5" rx="1"/>
                            <rect x="10.5" y="3" width="5" height="5" rx="1"/>
                            <rect x="18" y="3" width="3" height="5" rx="1"/>
                            <rect x="3" y="10.5" width="5" height="5" rx="1"/>
                            <rect x="10.5" y="10.5" width="5" height="5" rx="1"/>
                            <rect x="3" y="18" width="5" height="3" rx="1"/>
                          </svg>
                        </div>
                      </div>
                      <div className="text-[10px] font-bold text-white/80 mb-1 uppercase tracking-widest">Categories</div>
                      <div className="text-[36px] font-black text-white leading-none mb-2 group-hover:scale-110 transition-transform duration-300">{categories.length - 1}</div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-[9px] font-semibold text-white">Code</span>
                        <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-[9px] font-semibold text-white">Chat</span>
                        <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-[9px] font-semibold text-white">+6</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Upvotes - Animated Arrow */}
                  <div className="group relative bg-gradient-to-br from-[#F59E0B] to-[#FBBF24] rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-[140px] cursor-pointer overflow-hidden">
                    {/* Animated sparkle effect */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full opacity-60 animate-ping" />
                    <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-white rounded-full opacity-40 animate-ping" style={{ animationDelay: "0.5s" }} />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:translate-y-[-4px] transition-transform duration-300">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="none">
                            <path d="M12 4L12 20M12 4L7 9M12 4L17 9"/>
                          </svg>
                        </div>
                      </div>
                      <div className="text-[10px] font-bold text-white/80 mb-1 uppercase tracking-widest">Total Upvotes</div>
                      <div className="text-[36px] font-black text-white leading-none mb-2 group-hover:scale-110 transition-transform duration-300">
                        {Math.round(products.reduce((sum, p) => sum + (p.likesCount || 0), 0) / 1000)}K
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="flex -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-white/30 backdrop-blur-sm border border-white/40" />
                          <div className="w-5 h-5 rounded-full bg-white/30 backdrop-blur-sm border border-white/40" />
                          <div className="w-5 h-5 rounded-full bg-white/30 backdrop-blur-sm border border-white/40" />
                        </div>
                        <span className="text-[9px] font-semibold text-white/90">Active voters</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Category Tabs */}
            <section className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
              <div className="relative">
                <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => setActiveCategory(cat.label)}
                    className={`gp-tab flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap ${
                      activeCategory === cat.label
                        ? "text-white bg-[#EF3050]"
                        : "text-[#6B7280] bg-[#F3F4F6] hover:bg-[#E5E7EB]"
                    }`}
                  >
                    <span style={{ color: activeCategory === cat.label ? "#fff" : "#9498A6" }}>
                      {cat.svg && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{cat.svg}</svg>
                      )}
                    </span>
                    {cat.label}
                    {(cat as any).hasArrow && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    )}
                  </button>
                ))}
              </div>
                <div className="absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none lg:hidden" />
              </div>
            </section>

            {/* Popular Right Now — hide when searching */}
            {!searchQuery.trim() && (
            <section className="px-6 lg:px-8 py-5 relative">
              <div className="flex items-center gap-2 mb-3.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#EF3050"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>
                <span className="text-[13px] font-bold uppercase tracking-wide text-[#15161A]">POPULAR RIGHT NOW</span>
              </div>
              <div id="popular-scroll" className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {popularNow.map((item) => (
                  <div key={item.name} className="gp-pop flex items-center gap-2.5 flex-shrink-0 px-3.5 py-2.5 bg-white border border-[#EFEDF0] rounded-xl cursor-pointer hover:border-[#D0D0D0] transition-colors" style={{ minWidth: "150px" }}>
                    <img src={`https://www.google.com/s2/favicons?sz=64&domain=${item.domain}`} alt={item.name} className="w-9 h-9 rounded-[10px]" />
                    <div>
                      <div className="text-[13px] font-bold text-[#15161A]">{item.name}</div>
                      <div className="text-[11.5px] text-[#9498A6]">{item.category}</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Left scroll arrow */}
              <button onClick={() => { const el = document.getElementById("popular-scroll"); if (el) el.scrollBy({ left: -200, behavior: "smooth" }); }} className="absolute left-4 top-[52px] w-7 h-7 rounded-full bg-white border border-[#E8E9EE] flex items-center justify-center shadow-sm hover:bg-[#F9F9FB] transition-colors" aria-label="Scroll left">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#74778A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              {/* Right scroll arrow */}
              <button onClick={() => { const el = document.getElementById("popular-scroll"); if (el) el.scrollBy({ left: 200, behavior: "smooth" }); }} className="absolute right-4 top-[52px] w-7 h-7 rounded-full bg-white border border-[#E8E9EE] flex items-center justify-center shadow-sm hover:bg-[#F9F9FB] transition-colors" aria-label="Scroll right">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#74778A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
              </button>
            </section>
            )}

            {/* Sort Bar */}
            <section className="px-4 sm:px-6 lg:px-8 pt-4 pb-2">
              {/* Heading above product feed */}
              {!searchQuery.trim() && (
                <h2 className="text-[20px] font-bold text-[#111827] mb-4" style={{ letterSpacing: "-0.4px" }}>
                  Top AI Products Today
                </h2>
              )}
              {/* Search results indicator */}
              {searchQuery.trim() && (
                <div className="flex items-center justify-between py-3 mb-2">
                  <div className="flex items-center gap-2">
                    {searchLoading ? (
                      <span className="text-[14px] font-semibold text-[#9CA3AF]">
                        Searching&hellip;
                      </span>
                    ) : (
                      <span className="text-[14px] font-semibold text-[#1F2430]">
                        {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""} for &ldquo;{searchQuery}&rdquo;
                      </span>
                    )}
                    <button onClick={() => setSearchQuery("")} className="text-[12px] text-[#EF3050] font-medium hover:underline">
                      Clear search
                    </button>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between py-3 border-b border-[#EBEBEB]">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setActiveSort("popular")}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                      activeSort === "popular" ? "text-[#EF3050] bg-[#FFF1F3]" : "text-[#74778A] hover:text-[#15161A]"
                    }`}
                  >
                    🔥 Most Popular
                  </button>
                  <button
                    onClick={() => setActiveSort("newest")}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                      activeSort === "newest" ? "text-[#EF3050] bg-[#FFF1F3]" : "text-[#74778A] hover:text-[#15161A]"
                    }`}
                  >
                    ✨ Newest
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[12px] text-[#9CA3AF] hidden sm:inline">{filteredProducts.length.toLocaleString()} products</span>
                  <button className="flex items-center gap-1 text-[12px] text-[#6B7280] hover:text-[#1F2430] transition-colors">
                    Sort by: Popular
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </section>

            {/* Product List */}
            <section className="px-4 sm:px-6 lg:px-8 pb-16">
              {visibleProducts.map((product, index) => (
                <div key={product.id}>
                  {/* Product Row */}
                  <Link href={`/products/${product.slug}`} className="gp-row gp-fade flex items-center gap-4 sm:gap-5 py-4 sm:py-5 border-b border-[#F0F0F2] px-2 -mx-2 rounded-lg cursor-pointer group" style={{ textDecoration: "none", color: "inherit" }}>
                    {/* Rank */}
                    <span className="hidden sm:block text-[14px] font-medium text-[#C2C5CE] w-5 text-center flex-shrink-0 tabular-nums">{index + 1}</span>

                    {/* Logo */}
                    <div className="gp-logo flex-shrink-0">
                      <ProductLogo domain={product.domain} name={product.name} logoUrl={product.logoUrl} className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] rounded-[12px] text-lg" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      {/* Name + description (description stacked below name) */}
                      <div className="flex flex-col gap-0.5 mb-1 sm:mb-1.5">
                        <span className="gp-name text-[15px] sm:text-[16px] font-semibold text-[#15161A] leading-tight">{product.name}</span>
                        <span className="text-[13px] sm:text-[14px] text-[#6B6F7B] font-normal leading-snug line-clamp-1">{product.description}</span>
                      </div>
                      {/* Category Tags — Product Hunt style with link icon and dots */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                        </svg>
                        {product.category && (
                          <>
                            <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">
                              {product.category}
                            </span>
                            {/* Add related categories based on main category */}
                            {product.category === "Code" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Developer Tools</span>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Productivity</span>
                              </>
                            )}
                            {product.category === "Chat" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                              </>
                            )}
                            {product.category === "Image" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Design Tools</span>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                              </>
                            )}
                            {product.category === "Video" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Video Tools</span>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                              </>
                            )}
                            {product.category === "Voice" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Audio Tools</span>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                              </>
                            )}
                            {product.category === "Productivity" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                              </>
                            )}
                            {product.category === "Design" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Design Tools</span>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Productivity</span>
                              </>
                            )}
                            {product.category === "Agents" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Automation</span>
                              </>
                            )}
                            {product.category === "Search" && (
                              <>
                                <span className="text-[#D5D7DE] text-[10px]">•</span>
                                <span className="inline-flex items-center text-[12px] text-[#74778A] font-medium hover:text-[#15161A] transition-colors cursor-pointer">Artificial Intelligence</span>
                              </>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Right actions — comments + upvote (ProductHunt style) */}
                    <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                      {/* Comment count - clickable to navigate to slug page */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          router.push(`/products/${product.slug}#comments`);
                        }}
                        className="hidden sm:flex flex-col items-center justify-center text-[#6B6F7B] hover:text-[#EF3050] transition-colors w-8 cursor-pointer"
                        aria-label={`View ${product.comments} comments`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        <span className="text-[10px] font-medium mt-0.5">{product.comments}</span>
                      </button>
                      {/* Upvote button — live +1/-1 from real numeric count */}
                      <button
                        onClick={(e) => handleVote(e, product.slug)}
                        className={`flex flex-col items-center justify-center w-[42px] h-[42px] sm:w-[48px] sm:h-[48px] rounded-lg border transition-colors ${
                          votedSlugs.has(product.slug)
                            ? "border-[#EF3050] bg-[#EF3050]"
                            : "border-[#E6E7EB] hover:border-[#FF5A5F]"
                        }`}
                        aria-label={`Upvote ${product.name}`}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={votedSlugs.has(product.slug) ? "#fff" : "#EF3050"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 15 6-6 6 6"/></svg>
                        <span className={`text-[12px] font-semibold mt-0.5 ${votedSlugs.has(product.slug) ? "text-white" : "text-[#15161A]"}`}>
                          {fmtCount(voteCounts[product.slug] ?? product.likesCount)}
                        </span>
                      </button>
                    </div>
                  </Link>

                  {/* Sponsored Card after item 5 */}
                  {index === 4 && (
                    <div className="my-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-[#ECE2FB] px-5 py-4"
                      style={{ background: "linear-gradient(120deg,#F4EEFE,#FBF1FE)" }}>
                      {/* Purple hexagon icon */}
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#8B4DF6" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2 21 7 12 12 3 7l9-5Z"/></svg>
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[10.5px] font-bold text-[#9498A6] tracking-wide">SPONSORED</span>
                        <h4 className="text-[14.5px] font-bold text-[#15161A] mt-1">Build AI agents in minutes</h4>
                        <p className="text-[12.5px] text-[#74778A] mt-1">The all-in-one platform to design, deploy and scale AI workflows.</p>
                      </div>
                      {/* Icon stack */}
                      <div className="hidden sm:flex items-center flex-shrink-0">
                        <div className="w-[26px] h-[26px] rounded-lg bg-[#FFEDE3] flex items-center justify-center border border-white shadow-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="#FF7A45"><circle cx="12" cy="12" r="9"/></svg></div>
                        <div className="w-[26px] h-[26px] rounded-lg bg-[#FCE7F3] flex items-center justify-center border border-white shadow-sm -ml-1.5"><svg width="12" height="12" viewBox="0 0 24 24" fill="#E0529C"><rect x="4" y="4" width="16" height="16" rx="4"/></svg></div>
                        <div className="w-1 h-1 rounded-full bg-[#C7CAD3] mx-1.5" />
                        <div className="w-[26px] h-[26px] rounded-lg bg-[#EAF2FF] flex items-center justify-center border border-white shadow-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="#2F6FED"><polygon points="12,3 21,18 3,18"/></svg></div>
                        <div className="w-1 h-1 rounded-full bg-[#C7CAD3] mx-1.5" />
                        <div className="w-[26px] h-[26px] rounded-lg bg-[#F1ECFF] flex items-center justify-center border border-white shadow-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="#8B5CF6"><circle cx="12" cy="12" r="9"/></svg></div>
                      </div>
                      {/* CTA */}
                      <button
                        onClick={() => router.push("/studio")}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-white flex-shrink-0 w-full sm:w-auto whitespace-normal sm:whitespace-nowrap justify-center sm:justify-start"
                        style={{ background: "#8B4DF6", boxShadow: "0 8px 18px rgba(139,77,246,0.28)" }}>
                        Try GraphOne Studio
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {/* Load More */}
              {hasMore && (
                <div className="flex justify-center mt-8">
                  <button
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="px-6 py-2.5 rounded-full text-[13px] font-medium text-[#6B7280] border border-[#EBEBEB] hover:bg-[#F3F4F6] transition-colors disabled:opacity-50"
                  >
                    {loadingMore ? "Loading..." : `Load more products (${filteredProducts.length - visibleCount} remaining) ˅`}
                  </button>
                </div>
              )}

              {/* Sidebar widgets */}
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="hidden xl:block w-[310px] flex-shrink-0 border-l border-[#EFEDF0] pl-5 pr-2 pt-0">
            {/* Spacer to align sidebar with content below header */}
            <div className="h-[240px]"></div>
            {/* Product of the Day */}
            <div className="mb-6 p-5 rounded-[18px] border border-[#EFEDF0]" style={{ background: "var(--white, #fff)" }}>
              <div className="flex items-center gap-2 text-[14px] font-bold text-[#15161A] mb-3.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#F0A23A"><path d="M7 3h10v3a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3Z"/><path d="M7 4H4a3 3 0 0 0 3 4M17 4h3a3 3 0 0 1-3 4"/><path d="M12 11v3M9 19h6l-1-3H10l-1 3Z"/></svg>
                Product of the Day
              </div>
              {(() => {
                // Always the product with the highest current live vote count
                const top = [...products].sort(
                  (a, b) => (voteCounts[b.slug] ?? b.likesCount) - (voteCounts[a.slug] ?? a.likesCount)
                )[0];
                if (!top) return null;
                return (
                  <>
                    <div className="flex items-center gap-3 p-3 rounded-[13px] border border-[#EFEDF0] mb-3" style={{ background: "linear-gradient(135deg,#FFF9F5,#FFF4F1)" }}>
                      <ProductLogo domain={top.domain} name={top.name} logoUrl={top.logoUrl} className="w-[44px] h-[44px] rounded-[12px] text-lg" />
                      <div>
                        <p className="text-[14.5px] font-bold text-[#15161A]">{top.name}</p>
                        <p className="text-[12px] text-[#74778A] mt-0.5">{top.category}</p>
                        <p className="text-[11px] text-[#EF3050] font-semibold mt-0.5">{fmtCount(voteCounts[top.slug] ?? top.likesCount)} votes</p>
                      </div>
                    </div>
                    <Link href={`/products/${top.slug}`} className="flex items-center justify-center w-full py-3 rounded-full text-[13.5px] font-semibold text-white"
                      style={{ background: "#EF3050", boxShadow: "0 8px 18px rgba(239,48,80,0.28)" }}>
                      View Product
                    </Link>
                  </>
                );
              })()}
            </div>

            {/* Trending Searches */}
            <div className="mb-6 p-5 rounded-[18px] border border-[#EFEDF0]">
              <div className="flex items-center gap-2 text-[14px] font-bold text-[#15161A] mb-3.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF3050" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17 9 11 13 15 21 7"/><path d="M15 7h6v6"/></svg>
                Trending Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((term) => (
                  <span key={term} onClick={() => setSearchQuery(term)} className="px-3 py-1.5 rounded-full text-[12.5px] font-medium cursor-pointer transition-colors" style={{ background: "#F4EFFE", color: "#5B5E68" }}>
                    {term}
                  </span>
                ))}
              </div>
            </div>

            {/* Stay ahead in AI */}
            <div className="mb-6 p-5 rounded-[18px] border border-[#EFEDF0]">
              <div className="flex items-center gap-2 text-[14px] font-bold text-[#15161A] mb-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF3050" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 6.5 8 6 8-6"/></svg>
                Stay ahead in AI
              </div>
              <p className="text-[13px] text-[#74778A] leading-relaxed mb-3.5">Get weekly updates on new tools and trends.</p>
              <input
                type="email"
                value={email}
                onChange={(e: any) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-10 px-3.5 rounded-xl border border-[#E8E9EE] text-[13px] text-[#15161A] placeholder:text-[#9498A6] focus:outline-none focus:border-[#EF3050] mb-2.5"
              />
              <button onClick={() => { if (email.includes("@")) setSubscribed(true); }}
                className="w-full flex items-center justify-center py-3 rounded-full text-[13.5px] font-semibold text-white"
                style={{ background: subscribed ? "#13A555" : "#EF3050", boxShadow: subscribed ? "none" : "0 8px 18px rgba(239,48,80,0.28)" }}>
                {subscribed ? "✓ Subscribed" : "Subscribe"}
              </button>
            </div>

          </aside>
        </div>
      </main>

      {/* Footer — using shared Footer component */}
      <Footer plClassName="lg:pl-[250px]" />
    </div>
  );
}
