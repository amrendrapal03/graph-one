"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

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
function GPTopBar() {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-[250px] h-[60px] bg-white border-b border-[#EBEBEB] z-30 flex items-center gap-2 sm:gap-4 px-2 sm:px-5">
      <button className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F3F4F6] flex-shrink-0" aria-label="Menu">
        <svg width="20" height="20" fill="none" stroke="#4B5563" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      {/* Center search */}
      <div className="flex-1 max-w-[200px] sm:max-w-[560px] mx-auto relative min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2.5 h-11 px-3 sm:px-4 rounded-full border border-[#EBEBEB] bg-[#FAFAFA] overflow-hidden">
          <svg width="16" height="16" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input className="flex-1 bg-transparent outline-none text-[13px] text-[#1F2430] placeholder:text-[#9CA3AF] truncate min-w-0" placeholder="Search startups, products, investors, jobs and news" />
          <kbd className="hidden sm:inline-flex items-center justify-center w-5 h-5 rounded border border-[#E5E7EB] bg-white text-[11px] text-[#9CA3AF]">/</kbd>
          <button className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#EF3050" }}>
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


const products = [
  { id: 1, slug: "cursor", name: "Cursor", tagline: "The AI-first code editor built for speed and productivity.", categories: ["Code", "Developer Tools"], badge: "🔥 Trending in Coding", likes: "8.3K", comments: "173", domain: "cursor.sh" },
  { id: 2, slug: "claude", name: "Claude", tagline: "AI assistant for thoughtful work and collaboration.", categories: ["Chat", "Productivity"], badge: "❤️ Most used this week", likes: "6.7K", comments: "89", domain: "claude.ai" },
  { id: 3, slug: "midjourney", name: "Midjourney", tagline: "AI image generator for creators and designers.", categories: ["Image", "Design"], badge: "⭐ Top rated in Image", likes: "5.5K", comments: "386", domain: "midjourney.com" },
  { id: 4, slug: "chatgpt", name: "ChatGPT", tagline: "Conversational AI for any question or task.", categories: ["Chat", "Artificial Intelligence"], badge: "❤️ Most used this week", likes: "5.1K", comments: "341", domain: "chat.openai.com" },
  { id: 5, slug: "runway", name: "Runway", tagline: "AI video creation platform for everyone.", categories: ["Video", "Audio"], badge: "⬆️ Fastest growing", likes: "3.9K", comments: "210", domain: "runwayml.com" },
  { id: 6, slug: "elevenlabs", name: "ElevenLabs", tagline: "AI voice synthesis and audio tools.", categories: ["Voice", "Audio"], badge: "🔥 Trending in Voice", likes: "3.2K", comments: "175", domain: "elevenlabs.io" },
  { id: 7, slug: "perplexity", name: "Perplexity", tagline: "AI search engine for real-time answers.", categories: ["Search", "Productivity"], badge: "❤️ Most used this week", likes: "2.9K", comments: "144", domain: "perplexity.ai" },
  { id: 8, slug: "notion-ai", name: "Notion AI", tagline: "AI notes, docs and knowledge workspace.", categories: ["Productivity", "Writing"], badge: "", likes: "2.6K", comments: "128", domain: "notion.so" },
  { id: 9, slug: "descript", name: "DescriptAI", tagline: "Edit audio & video like a doc.", categories: ["Video", "Audio"], badge: "", likes: "2.3K", comments: "98", domain: "descript.com" },
  { id: 10, slug: "canva-ai", name: "Canva AI", tagline: "Design anything with AI, together.", categories: ["Design", "Productivity"], badge: "", likes: "2.1K", comments: "86", domain: "canva.com" },
  { id: 11, slug: "github-copilot", name: "GitHub Copilot", tagline: "AI pair programmer that suggests code in real time.", categories: ["Code", "Developer Tools"], badge: "🔥 Trending in Coding", likes: "7.8K", comments: "412", domain: "github.com" },
  { id: 12, slug: "stable-diffusion", name: "Stable Diffusion", tagline: "Open-source AI image generation model.", categories: ["Image", "Design"], badge: "", likes: "4.2K", comments: "267", domain: "stability.ai" },
  { id: 13, slug: "sora", name: "Sora", tagline: "AI video generation from text prompts by OpenAI.", categories: ["Video", "Agents"], badge: "⬆️ Fastest growing", likes: "4.8K", comments: "523", domain: "openai.com" },
  { id: 14, slug: "gemini", name: "Google Gemini", tagline: "Multimodal AI model by Google for text, code, and images.", categories: ["Chat", "Agents"], badge: "❤️ Most used this week", likes: "4.5K", comments: "198", domain: "gemini.google.com" },
  { id: 15, slug: "dall-e", name: "DALL·E 3", tagline: "Generate images from natural language descriptions.", categories: ["Image", "Artificial Intelligence"], badge: "", likes: "3.8K", comments: "245", domain: "openai.com" },
  { id: 16, slug: "suno", name: "Suno", tagline: "Generate full songs with vocals and instruments from text.", categories: ["Voice", "Audio"], badge: "🔥 Trending in Voice", likes: "3.1K", comments: "189", domain: "suno.com" },
  { id: 17, slug: "devin", name: "Devin", tagline: "Autonomous AI software engineer that codes, tests, and deploys.", categories: ["Code", "Agents"], badge: "⬆️ Fastest growing", likes: "5.2K", comments: "634", domain: "cognition.ai" },
  { id: 18, slug: "v0", name: "v0 by Vercel", tagline: "Generate production-ready UI from text prompts.", categories: ["Code", "Design"], badge: "🔥 Trending in Coding", likes: "4.1K", comments: "312", domain: "v0.dev" },
  { id: 19, slug: "figma-ai", name: "Figma AI", tagline: "AI design tools built into Figma for faster workflows.", categories: ["Design", "Productivity"], badge: "", likes: "2.8K", comments: "156", domain: "figma.com" },
  { id: 20, slug: "grammarly", name: "Grammarly", tagline: "AI writing assistant for grammar, tone, and clarity.", categories: ["Productivity", "Writing"], badge: "", likes: "3.4K", comments: "201", domain: "grammarly.com" },
  { id: 21, slug: "jasper", name: "Jasper", tagline: "AI platform for marketing content and brand copy.", categories: ["Productivity", "Writing"], badge: "", likes: "1.9K", comments: "87", domain: "jasper.ai" },
  { id: 22, slug: "synthesia", name: "Synthesia", tagline: "Create AI avatar videos in minutes, no camera needed.", categories: ["Video", "Productivity"], badge: "", likes: "2.4K", comments: "134", domain: "synthesia.io" },
  { id: 23, slug: "heygen", name: "HeyGen", tagline: "AI video generation with talking avatars for business.", categories: ["Video", "Productivity"], badge: "", likes: "2.0K", comments: "98", domain: "heygen.com" },
  { id: 24, slug: "lindy", name: "Lindy AI", tagline: "Build AI agents that handle email, scheduling, and workflows.", categories: ["Agents", "Productivity"], badge: "⬆️ Fastest growing", likes: "1.6K", comments: "67", domain: "lindy.ai" },
  { id: 25, slug: "replit", name: "Replit AI", tagline: "AI coding assistant built into the Replit cloud IDE.", categories: ["Code", "Developer Tools"], badge: "", likes: "2.7K", comments: "156", domain: "replit.com" },
  { id: 26, slug: "pika", name: "Pika", tagline: "Turn text or images into short stylized video clips.", categories: ["Video", "Image"], badge: "", likes: "1.8K", comments: "94", domain: "pika.art" },
  { id: 27, slug: "copy-ai", name: "Copy.ai", tagline: "AI copywriting for emails, ads, and marketing at scale.", categories: ["Productivity", "Writing"], badge: "", likes: "1.5K", comments: "72", domain: "copy.ai" },
  { id: 28, slug: "superhuman", name: "Superhuman", tagline: "AI-powered email client built for speed and inbox zero.", categories: ["Productivity", "Chat"], badge: "", likes: "1.9K", comments: "104", domain: "superhuman.com" },
  { id: 29, slug: "leonardo-ai", name: "Leonardo AI", tagline: "AI image generation for game art and concept design.", categories: ["Image", "Design"], badge: "", likes: "1.7K", comments: "88", domain: "leonardo.ai" },
  { id: 30, slug: "udio", name: "Udio", tagline: "Create original music tracks in any style with AI.", categories: ["Voice", "Audio"], badge: "", likes: "2.2K", comments: "145", domain: "udio.com" },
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

function OrbCard({
  website,
  label,
  slug,
  style,
  delay,
  size = 82,
}: {
  website: string;
  label: string;
  slug: string;
  style: React.CSSProperties;
  delay: string;
  size?: number;
}) {
  return (
    <Link
      href={`/products/${slug}`}
      className="absolute flex flex-col items-center justify-center gap-2 bg-white rounded-2xl border border-[#F0F0F0] shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{
        width: size,
        height: size,
        ...style,
        animation: `floatY 4s ease-in-out ${delay} infinite`,
      }}
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=128&domain=${website}`}
        alt={label}
        width={24}
        height={24}
        style={{ objectFit: "contain" }}
      />
      <span className="text-[11px] font-semibold text-[#222] text-center leading-tight px-1">
        {label}
      </span>
    </Link>
  );
}

function SearchPill({
  name,
  website,
  label,
  onClick,
}: {
  name: string;
  website: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 flex items-center gap-1.5 bg-white border border-[#E5E5E5] rounded-lg px-2.5 py-1.5 hover:border-[#C8C8C8] hover:shadow-sm transition-all duration-200"
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=64&domain=${website}`}
        alt={label}
        width={16}
        height={16}
        className="flex-shrink-0"
        style={{ objectFit: "contain" }}
      />
      <span className="text-[12.5px] font-semibold text-[#374151] whitespace-nowrap">
        {label}
      </span>
    </button>
  );
}

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState<"popular" | "newest">("popular");
  const [email, setEmail] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [apiProducts, setApiProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        console.log("Fetching products from Cloudflare Worker API...");
        const res = await fetch("https://graph-one-api.vcscorecard.workers.dev/api/v1/products");
        if (!res.ok) throw new Error("API failed");
        const json = await res.json();
        if (json.success && json.data) {
          setApiProducts(json.data);
          console.log(`Fetched ${json.data.length} products.`);
        }
      } catch (err) {
        console.error("Failed to fetch products from API, using fallback preseeded data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = (() => {
    const activeProductList = apiProducts.length > 0 ? apiProducts : products;
    let list = activeCategory === "All"
      ? activeProductList
      : activeProductList.filter((p) => {
          const cats = p.categories || (p.category ? [p.category] : []);
          return cats.some((c: string) => c.toLowerCase().includes(activeCategory.toLowerCase()));
        });
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) => {
        const cats = p.categories || (p.category ? [p.category] : []);
        const tagline = p.tagline || p.description || p.about || "";
        return p.name.toLowerCase().includes(q) || tagline.toLowerCase().includes(q) || cats.some((c: string) => c.toLowerCase().includes(q));
      });
    }
    return list;
  })();

  return (
    <div className="min-h-screen bg-white font-sans">
      <style>{`
        /* Airbnb-feel typography */
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; }
        h1, h2, h3, h4 { letter-spacing: -0.4px; color: #111827; }
        p, span, div { letter-spacing: -0.1px; }
        button { letter-spacing: -0.1px; font-weight: 600; }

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

        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }

        /* Smooth scroll for horizontal rows */
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      <Sidebar />
      <TopBar />
      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <main className="w-full">
            {/* Hero Section */}
            <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 py-4 lg:py-6">
              <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-center min-h-[380px]">
                {/* ── LEFT ── */}
                <div className="relative z-10 flex flex-col justify-center max-w-[580px]">
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold mb-5 tracking-wide w-fit"
                    style={{ background: "#FEF0F0", color: "#FF5A5F" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] inline-block animate-pulse" />
                    LIVE AI INTELLIGENCE
                  </div>

                  <h1 className="text-[clamp(28px,4.5vw,50px)] font-black text-[#111] leading-[1.1] tracking-tight mb-4">
                    The Global Intelligence<br />
                    Layer <span style={{ color: "#FF5A5F" }}>for AI.</span>
                  </h1>

                  <p className="text-[15px] text-[#717171] leading-relaxed mb-7 max-w-[460px]">
                    One graph connecting companies, founders, investors, products,
                    funding and talent.
                  </p>

                  <div className="flex items-center gap-3 bg-white border border-[#EBEBEB] rounded-2xl px-4 py-3 shadow-sm hover:border-[#D0D0D0] focus-within:border-[#FF5A5F] focus-within:ring-2 focus-within:ring-[#FF5A5F]/10 transition-all max-w-[560px] mb-5">
                    <svg width="17" height="17" fill="none" stroke="#9CA3AF" strokeWidth="1.8" viewBox="0 0 24 24" className="flex-shrink-0">
                      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                      suppressHydrationWarning
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search startups, products, investors, jobs and news"
                      className="flex-1 outline-none bg-transparent text-[13px] text-[#222] placeholder-[#B0B0B0] min-w-0"
                    />
                    <button
                      suppressHydrationWarning
                      className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                      style={{ background: "#FF5A5F" }}
                      aria-label="Search"
                    >
                      <svg width="15" height="15" fill="none" stroke="white" strokeWidth="2.4" viewBox="0 0 24 24">
                        <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <span className="text-[12px] font-semibold text-[#9CA3AF]">Most searched</span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {mostSearched.map((term) => (
                        <SearchPill
                          key={term.name}
                          name={term.name.toLowerCase()}
                          website={term.domain}
                          label={term.name}
                          onClick={() => setSearchQuery(term.name)}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── RIGHT: orbital diagram ── */}
                <div className="relative hidden lg:flex items-center justify-center w-full">
                  <div className="relative flex-shrink-0" style={{ width: 360, height: 360 }}>
                    {/* SVG */}
                    <svg
                      viewBox="0 0 360 360"
                      width="360"
                      height="360"
                      className="absolute inset-0"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="bgWash" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.06" />
                          <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.30" />
                          <stop offset="35%" stopColor="#FF5A5F" stopOpacity="0.14" />
                          <stop offset="70%" stopColor="#FF5A5F" stopOpacity="0.05" />
                          <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      <circle cx={180} cy={180} r="230" fill="url(#bgWash)" />
                      <circle cx={180} cy={180} r="170" fill="url(#coreGlow)" />
                      <circle cx={180} cy={180} r="90" fill="url(#innerGlow)" />

                      {[40, 70, 100, 130, 160].map((r) => (
                        <circle
                          key={r}
                          cx={180} cy={180} r={r}
                          fill="none"
                          stroke="#FF5A5F"
                          strokeOpacity={r <= 95 ? 0.18 : 0.14}
                          strokeWidth="0.8"
                          strokeDasharray="5 7"
                        />
                      ))}

                      {[-90, -18, 54, 126, 198].map((a, i) => {
                        const end = {
                          x: 180 + 165 * Math.cos((a * Math.PI) / 180),
                          y: 180 + 165 * Math.sin((a * Math.PI) / 180),
                        };
                        return (
                          <line
                            key={`spoke-${i}`}
                            x1={180} y1={180}
                            x2={end.x} y2={end.y}
                            stroke="#FF5A5F"
                            strokeOpacity="0.19"
                            strokeWidth="0.9"
                          />
                        );
                      })}

                      {[-90, -18, 54, 126, 198].map((a, i) => {
                        const end = {
                          x: 180 + 165 * Math.cos((a * Math.PI) / 180),
                          y: 180 + 165 * Math.sin((a * Math.PI) / 180),
                        };
                        return (
                          <circle
                            key={`endpoint-${i}`}
                            cx={end.x} cy={end.y}
                            r="4.5"
                            fill="#FF5A5F"
                            fillOpacity="0.75"
                            stroke="white"
                            strokeWidth="1.5"
                          />
                        );
                      })}

                      {[
                        { r: 55, angles: [0, 72, 144, 216, 288], size: 2.5, opacity: 0.35 },
                        { r: 95, angles: [20, 92, 164, 236, 308, 56, 128], size: 3, opacity: 0.30 },
                        { r: 140, angles: [10, 46, 82, 118, 190, 262, 334], size: 3, opacity: 0.25 },
                        { r: 185, angles: [0, 36, 72, 108, 144, 216, 252, 288, 324], size: 3.5, opacity: 0.55 },
                        { r: 225, angles: [18, 54, 90, 126, 162, 198, 234, 270, 306, 342], size: 2.5, opacity: 0.20 },
                      ].map(({ r, angles: dotAngles, size, opacity }) =>
                        dotAngles.map((a, i) => {
                          const x = 180 + r * Math.cos((a * Math.PI) / 180);
                          const y = 180 + r * Math.sin((a * Math.PI) / 180);
                          return (
                            <circle
                              key={`dot-${r}-${i}`}
                              cx={parseFloat(x.toFixed(4))} cy={parseFloat(y.toFixed(4))}
                              r={size}
                              fill="#FF5A5F"
                              fillOpacity={opacity}
                            />
                          );
                        })
                      )}
                    </svg>

                    {/* Center Logo */}
                    <div
                      className="absolute flex items-center justify-center"
                      style={{ left: 180, top: 180, transform: "translate(-50%, -50%)", zIndex: 20, width: 160, height: 160 }}
                    >
                      <svg width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                        <path
                          d="M80 8 L140 43 L140 117 L80 152 L20 117 L20 43 Z"
                          fill="rgba(255,90,95,0.06)"
                          stroke="rgba(255,90,95,0.08)"
                          strokeWidth="1"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M80 14 L134 46 L134 110 L80 142 L26 110 L26 46 Z"
                          fill="white"
                          stroke="rgba(255,90,95,0.08)"
                          strokeWidth="1"
                          strokeLinejoin="round"
                          style={{ filter: "drop-shadow(0 4px 16px rgba(255,90,95,0.10))" }}
                        />
                        <path
                          d="M80 26 L122 50 L122 98 L80 122 L38 98 L38 50 Z"
                          fill="#FFF3F3"
                          strokeLinejoin="round"
                          stroke="rgba(255,90,95,0.08)"
                          strokeWidth="1"
                        />
                        <path
                          d="M80 40 L108 57 L108 91 L80 108 L52 91 L52 57 Z"
                          fill="#FF5A5F"
                          strokeLinejoin="round"
                          style={{ filter: "drop-shadow(0 4px 14px rgba(255,90,95,0.40))" }}
                        />
                        <g transform="translate(67, 62)">
                          <path d="M13 0L0 6.5l13 6.5 13-6.5L13 0z" fill="white" />
                          <path d="M0 19.5l13 6.5 13-6.5M0 13l13 6.5 13-6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                        </g>
                      </svg>
                    </div>

                    {/* Orbital Cards */}
                    <OrbCard website="openai.com" label="OpenAI" slug="openai" size={82} delay="0s" style={{ left: 139, top: -5 }} />
                    <OrbCard website="cursor.com" label="Cursor" slug="cursor" size={82} delay="0.5s" style={{ right: -5, top: 115 }} />
                    <OrbCard website="perplexity.ai" label="Perplexity" slug="perplexity" size={82} delay="1s" style={{ right: 20, bottom: 20 }} />
                    <OrbCard website="midjourney.com" label="Midjourney" slug="midjourney" size={82} delay="1.5s" style={{ left: 20, bottom: 20 }} />
                    <OrbCard website="anthropic.com" label="Anthropic" slug="anthropic" size={82} delay="2s" style={{ left: -5, top: 105 }} />
                  </div>
                </div>
              </div>
            </section>

            <div className="flex">
              {/* Main Content */}
              <div className="flex-1 min-w-0">

                {/* Collection of the Week Banner — hide when searching */}
                {!searchQuery.trim() && (
            <section className="px-4 sm:px-6 lg:px-10 mb-6 sm:mb-8">
              <div className="rounded-[20px] border border-[#FBE4E2] p-6 lg:p-7 flex flex-col lg:flex-row items-start lg:items-center gap-6 relative overflow-hidden"
                style={{ background: "linear-gradient(120deg,#FFF3F2,#FFF8F2 60%,#FFF3F4)" }}>
                <div className="flex-1 min-w-0">
                  {/* Label with fire emoji */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <span>🔥</span>
                    <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: "#EF3050" }}>COLLECTION OF THE WEEK</span>
                  </div>
                  {/* Title */}
                  <h3 className="text-[24px] font-bold text-[#15161A] mb-2 flex items-center gap-2">
                    <span>🔥</span> Vibe Coding Tools
                  </h3>
                  <p className="text-[13.5px] mb-4" style={{ color: "#74778A" }}>
                    The best AI tools for vibe coding, building and shipping faster.
                  </p>
                  {/* Avatar stack + count */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex -space-x-2">
                      <img src="https://i.pravatar.cc/56?img=1" alt="" className="w-7 h-7 rounded-full border-2 border-white flex-shrink-0 object-cover" />
                      <img src="https://i.pravatar.cc/56?img=5" alt="" className="w-7 h-7 rounded-full border-2 border-white flex-shrink-0 object-cover" />
                      <img src="https://i.pravatar.cc/56?img=8" alt="" className="w-7 h-7 rounded-full border-2 border-white flex-shrink-0 object-cover" />
                      <div className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[9.5px] font-bold text-white flex-shrink-0" style={{ background: "#262730" }}>+2K</div>
                    </div>
                    <span className="text-[13px]" style={{ color: "#74778A" }}>2,341 products</span>
                  </div>
                </div>

                <button onClick={() => setActiveCategory("Code")} className="gp-btn lg:hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[13.5px] font-semibold text-white" style={{ background: "#EF3050", boxShadow: "0 8px 18px rgba(239,48,80,0.28)" }}>
                  Explore Collection
                  <svg width="14" height="14" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>

                {/* Mock code editor screenshot + Explore button (right column) */}
                <div className="hidden lg:flex flex-col items-end flex-shrink-0 gap-4">
                  <div className="relative w-[260px] h-[130px]">
                    {/* Light card 1 — hexagon + lines + Generate pill */}
                    <div className="absolute left-0 top-0 w-[120px] h-[120px] bg-white rounded-xl shadow-md overflow-hidden border border-[#EFEDF0]">
                      <div className="flex gap-1 p-2.5 pb-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#FF6B6B]"/>
                        <div className="w-2 h-2 rounded-full bg-[#FFC857]"/>
                        <div className="w-2 h-2 rounded-full bg-[#3FBF7F]"/>
                      </div>
                      <div className="px-2.5">
                        <div className="flex items-center gap-1.5 mb-2">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="#8B4DF6"><path d="M12 2 21 7 12 12 3 7l9-5Z"/></svg>
                          <div className="h-1.5 rounded bg-[#EFEFF3] flex-1"/>
                        </div>
                        <div className="h-1.5 rounded bg-[#EFEFF3] mb-1.5 w-4/5"/>
                        <div className="h-1.5 rounded bg-[#EFEFF3] mb-2 w-3/5"/>
                        <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[7px] font-bold text-white" style={{ background: "#8B4DF6" }}>
                          <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                          Generate
                        </div>
                      </div>
                    </div>
                    {/* Light card 2 — code/file preview */}
                    <div className="absolute left-[130px] top-[8px] w-[120px] h-[120px] bg-white rounded-xl shadow-md overflow-hidden border border-[#EFEDF0]">
                      <div className="flex gap-1 p-2.5 pb-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#FF6B6B]"/>
                        <div className="w-2 h-2 rounded-full bg-[#FFC857]"/>
                        <div className="w-2 h-2 rounded-full bg-[#3FBF7F]"/>
                      </div>
                      <div className="px-2.5">
                        <div className="h-1.5 rounded bg-[#EFEFF3] mb-1.5 w-4/5"/>
                        <div className="h-1.5 rounded bg-[#EFEFF3] mb-1.5 w-3/5"/>
                        <div className="h-1.5 rounded bg-[#EFEFF3] mb-1.5 w-4/5"/>
                        <div className="h-1.5 rounded bg-[#EFEFF3] mb-2 w-2/5"/>
                        <div className="flex justify-center mt-1">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF3050" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                        </div>
                      </div>
                    </div>
                    {/* Floating white circular badge with purple </> at the seam */}
                    <div className="absolute left-[112px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center z-10 border border-[#EFEDF0]">
                      <span className="text-[#8B4DF6] font-mono text-[12px] font-bold">&lt;/&gt;</span>
                    </div>
                  </div>
                  <button onClick={() => setActiveCategory("Code")} className="gp-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[13.5px] font-semibold text-white"
                    style={{ background: "#EF3050", boxShadow: "0 8px 18px rgba(239,48,80,0.28)" }}>
                    Explore Collection
                    <svg width="14" height="14" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  </button>
                </div>
              </div>
            </section>
            )}

            {/* Category Tabs */}
            <section className="px-4 sm:px-6 lg:px-10 mb-5 sm:mb-6">
              <div className="relative">
                <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => setActiveCategory(cat.label)}
                    className={`gp-tab flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap ${
                      activeCategory === cat.label
                        ? "text-[#EF3050] bg-[#FFF0F0] border border-[#EF3050]/20"
                        : "text-[#6B7280] bg-[#F3F4F6] hover:bg-[#E5E7EB] border border-transparent"
                    }`}
                  >
                    <span style={{ color: activeCategory === cat.label ? "#EF3050" : "#9498A6" }}>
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
            <section className="px-6 lg:px-10 mb-6 relative">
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
              {/* Scroll arrow */}
              <button onClick={() => { const el = document.getElementById("popular-scroll"); if (el) el.scrollBy({ left: 200, behavior: "smooth" }); }} className="absolute right-4 top-[52px] w-7 h-7 rounded-full bg-white border border-[#E8E9EE] flex items-center justify-center shadow-sm hover:bg-[#F9F9FB]">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#74778A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>
              </button>
            </section>
            )}

            {/* Sort Bar */}
            <section className="px-4 sm:px-6 lg:px-10 mb-4">
              {/* Search results indicator */}
              {searchQuery.trim() && (
                <div className="flex items-center justify-between py-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-[#1F2430]">
                      {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""} for &ldquo;{searchQuery}&rdquo;
                    </span>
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
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold transition-colors min-h-[44px] ${
                      activeSort === "popular" ? "text-[#EF3050] bg-[#FFF1F3]" : "text-[#74778A] hover:text-[#15161A]"
                    }`}
                  >
                    🔥 Most Popular
                  </button>
                  <button
                    onClick={() => setActiveSort("newest")}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold transition-colors min-h-[44px] ${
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
            <section className="px-4 sm:px-6 lg:px-10 pb-10">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
                  <div className="w-8 h-8 rounded-full border-4 border-[#EFEDF0] border-t-[#EF3050] animate-spin" />
                  <span className="text-sm font-medium text-[#74778A]">Loading live products...</span>
                </div>
              ) : (
                filteredProducts.map((product, index) => {
                  const logoDomain = product.domain || (product.website ? new URL(product.website).hostname : "google.com");
                  const logoUrl = product.logoUrl || `https://www.google.com/s2/favicons?sz=128&domain=${logoDomain}`;
                  const tagline = product.tagline || product.description || product.about || "An AI Product.";
                  const categoriesList = product.categories || (product.category ? [product.category] : ["AI Tool"]);
                  
                  const isFeatured = product.isFeatured || false;
                  const pricingText = product.pricingModel ? `✨ ${product.pricingModel}` : "";
                  const badgeText = product.badge || (isFeatured ? "🔥 Featured" : pricingText);
                  
                  const likes = product.likes || (product.confidenceScore ? `${Math.round(product.confidenceScore * 100)}% Match` : "0");
                  const comments = product.comments || "0";

                  return (
                    <div key={product.id}>
                      {/* Product Row */}
                      <Link href={`/products/${product.slug}`} className="gp-row gp-fade flex items-start sm:items-center gap-3 sm:gap-4 py-3.5 border-b border-[#EFEDF0] px-1 rounded-lg cursor-pointer group" style={{ textDecoration: "none", color: "inherit" }}>
                        {/* Logo */}
                        <div className="gp-logo flex-shrink-0">
                          <img src={logoUrl} alt={product.name} className="w-[36px] h-[36px] sm:w-[46px] sm:h-[46px] rounded-[10px] sm:rounded-[13px] object-contain" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5 sm:mb-1">
                            <span className="gp-name text-[14px] sm:text-[15px] font-bold text-[#15161A]">{product.name}</span>
                          </div>
                          <p className="text-[12px] sm:text-[13px] text-[#74778A] mb-1.5 sm:mb-2 line-clamp-1 sm:line-clamp-none">{tagline}</p>
                          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                            {categoriesList.map((cat: string) => (
                              <span key={cat} className="px-2.5 py-0.5 rounded-[7px] text-[11.5px] font-semibold" style={{ background: "#EEF1F8", color: "#5C6B8A" }}>
                                {cat}
                              </span>
                            ))}
                            {badgeText && (() => {
                              const isPurple = badgeText.includes("Top rated") || badgeText.includes("Fastest growing") || badgeText.includes("Featured");
                              return (
                                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-semibold"
                                  style={isPurple ? { background: "#F1ECFE", color: "#7C3AED" } : { background: "#E7F8EF", color: "#13A555" }}>
                                  {badgeText}
                                </span>
                              );
                            })()}
                          </div>
                          {/* Mobile stats */}
                          <div className="sm:hidden flex items-center gap-3 mt-1.5">
                            <span className="flex items-center gap-1 text-[12px] font-semibold text-[#5B5E68]">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="#EF3050" stroke="#EF3050" strokeWidth="1.5"><path d="M12 20s-7-4.4-9.5-9A5.4 5.4 0 0 1 12 5.7 5.4 5.4 0 0 1 21.5 11c-2.5 4.6-9.5 9-9.5 9Z"/></svg>
                              {likes}
                            </span>
                            <span className="flex items-center gap-1 text-[12px] font-semibold text-[#5B5E68]">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9498A6" strokeWidth="1.8"><path d="M21 11.5a8.4 8.4 0 1 1-3.4-6.8L21 3.5v5h-5"/></svg>
                              {comments}
                            </span>
                          </div>
                        </div>

                        {/* Stats — horizontal, hidden on mobile */}
                        <div className="hidden sm:flex items-center gap-5 flex-shrink-0">
                          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#5B5E68]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#EF3050" stroke="#EF3050" strokeWidth="1.5">
                              <path d="M12 20s-7-4.4-9.5-9A5.4 5.4 0 0 1 12 5.7 5.4 5.4 0 0 1 21.5 11c-2.5 4.6-9.5 9-9.5 9Z" />
                            </svg>
                            {likes}
                          </div>
                          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#5B5E68]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9498A6" strokeWidth="1.8">
                              <path d="M21 11.5a8.4 8.4 0 1 1-3.4-6.8L21 3.5v5h-5" />
                            </svg>
                            {comments}
                          </div>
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
                      <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-white flex-shrink-0 w-full sm:w-auto whitespace-normal sm:whitespace-nowrap justify-center sm:justify-start"
                        style={{ background: "#8B4DF6", boxShadow: "0 8px 18px rgba(139,77,246,0.28)" }}>
                        Try GraphOne Studio
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}

              {/* Load More */}
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setShowMore(!showMore)}
                  className="px-6 py-2.5 rounded-full text-[13px] font-medium text-[#6B7280] border border-[#EBEBEB] hover:bg-[#F3F4F6] transition-colors"
                >
                  Load more products ˅
                </button>
              </div>

              {/* Mobile sidebar widgets */}
              <div className="xl:hidden mt-10 space-y-6">
                {/* Product of the Day */}
                <div className="p-5 rounded-[18px] border border-[#EFEDF0]" style={{ background: "var(--white, #fff)" }}>
                  <div className="flex items-center gap-2 text-[14px] font-bold text-[#15161A] mb-3.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#F0A23A"><path d="M7 3h10v3a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3Z"/><path d="M7 4H4a3 3 0 0 0 3 4M17 4h3a3 3 0 0 1-3 4"/><path d="M12 11v3M9 19h6l-1-3H10l-1 3Z"/></svg>
                    Product of the Day
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-[13px] border border-[#EFEDF0] mb-3" style={{ background: "linear-gradient(135deg,#FFF9F5,#FFF4F1)" }}>
                    <img src="https://www.google.com/s2/favicons?sz=128&domain=cursor.sh" alt="Cursor" className="w-[44px] h-[44px] rounded-[12px]" />
                    <div>
                      <p className="text-[14.5px] font-bold text-[#15161A]">Cursor</p>
                      <p className="text-[12px] text-[#74778A] mt-0.5">AI-first code editor</p>
                    </div>
                  </div>
                  <Link href="/products/cursor" className="flex items-center justify-center w-full py-3 rounded-full text-[13.5px] font-semibold text-white"
                    style={{ background: "#EF3050", boxShadow: "0 8px 18px rgba(239,48,80,0.28)" }}>
                    View Product
                  </Link>
                </div>

                {/* Trending Searches */}
                <div className="p-5 rounded-[18px] border border-[#EFEDF0]">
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
                <div className="p-5 rounded-[18px] border border-[#EFEDF0]">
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
              </div>
            </section>
          </div>

          {/* Right Sidebar — aligned with Vibe Coding Tools section */}
          <aside className="hidden xl:block w-[310px] flex-shrink-0 pl-5 pr-10 pt-0">
            {/* Product of the Day */}
            <div className="mb-6 p-5 rounded-[18px] border border-[#EFEDF0]" style={{ background: "var(--white, #fff)" }}>
              <div className="flex items-center gap-2 text-[14px] font-bold text-[#15161A] mb-3.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#F0A23A"><path d="M7 3h10v3a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3Z"/><path d="M7 4H4a3 3 0 0 0 3 4M17 4h3a3 3 0 0 1-3 4"/><path d="M12 11v3M9 19h6l-1-3H10l-1 3Z"/></svg>
                Product of the Day
              </div>
              <div className="flex items-center gap-3 p-3 rounded-[13px] border border-[#EFEDF0] mb-3" style={{ background: "linear-gradient(135deg,#FFF9F5,#FFF4F1)" }}>
                <img src="https://www.google.com/s2/favicons?sz=128&domain=cursor.sh" alt="Cursor" className="w-[44px] h-[44px] rounded-[12px]" />
                <div>
                  <p className="text-[14.5px] font-bold text-[#15161A]">Cursor</p>
                  <p className="text-[12px] text-[#74778A] mt-0.5">AI-first code editor</p>
                </div>
              </div>
              <Link href="/products/cursor" className="flex items-center justify-center w-full py-3 rounded-full text-[13.5px] font-semibold text-white"
                style={{ background: "#EF3050", boxShadow: "0 8px 18px rgba(239,48,80,0.28)" }}>
                View Product
              </Link>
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

            {/* Footer Links */}
            <div className="pt-2">
              <div className="flex flex-wrap gap-x-5 gap-y-3 mb-3.5">
                {["About", "Advertise", "API", "Newsletter"].map((link) => (
                  <span key={link} className="text-[12.5px] font-medium text-[#74778A]">{link}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-3 mb-4">
                {["Blog", "Privacy", "Terms", "Contact"].map((link) => (
                  <span key={link} className="text-[12.5px] font-medium text-[#74778A]">{link}</span>
                ))}
              </div>
              <p className="text-[12px] text-[#9498A6] leading-relaxed">© 2026 GraphOne.<br />All rights reserved.</p>
            </div>
          </aside>
        </div>
      </main>
      </div>
    </div>
  );
}
