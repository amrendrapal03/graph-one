"use client";
export const runtime = 'edge';
import React, { use, useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

// Types for components
interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
}

interface FundingRound {
  round: string;
  date: string;
  amount: string;
}

interface Product {
  name: string;
  desc: string;
  icon: string;
  color: string;
}

interface Leader {
  name: string;
  role: string;
  initials: string;
  bg: string;
}

interface Competitor {
  name: string;
  initial: string;
  bg: string;
}

// ─── High Fidelity Vector Logos ────────────────────────────────────────────────
const AnthropicLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=anthropic.com&sz=128" alt="Anthropic" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const PerplexityLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128" alt="Perplexity" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const ThinkingMachinesLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=thinkingmachin.es&sz=128" alt="Thinking Machines" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const SafeSuperintelligenceLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=ssi.inc&sz=128" alt="SSI" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const WorldLabsLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=worldlabs.ai&sz=128" alt="World Labs" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const XAILogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=x.ai&sz=128" alt="xAI" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const DeepMindLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=deepmind.google&sz=128" alt="DeepMind" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const MistralLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=mistral.ai&sz=128" alt="Mistral AI" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const CohereLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=cohere.com&sz=128" alt="Cohere" width={18} height={18} className="rounded object-cover flex-shrink-0" />
);

const CheckedBoxIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4" className="stroke-slate-300" />
    <path d="M9 12l2 2 4-4" className="stroke-[#F2135D] font-black" strokeWidth="3" />
  </svg>
);

// ─── Large Competitor Logos ──────────────────────────────────────────────────
const AnthropicLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=anthropic.com&sz=128" alt="Anthropic" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const DeepMindLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=deepmind.google&sz=128" alt="DeepMind" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const XAILogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=x.ai&sz=128" alt="xAI" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const MistralLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=mistral.ai&sz=128" alt="Mistral AI" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const CohereLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=cohere.com&sz=128" alt="Cohere" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const PerplexityLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128" alt="Perplexity" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const CursorLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=cursor.com&sz=128" alt="Cursor" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

const ReplitLogoLarge = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=replit.com&sz=128" alt="Replit" width={44} height={44} className="rounded-xl border border-slate-100 shadow-sm object-cover flex-shrink-0" />
);

// ─── Small Table Logos ────────────────────────────────────────────────────────
const RocksetLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=rockset.com&sz=128" alt="Rockset" width={20} height={20} className="rounded object-cover flex-shrink-0" />
);

const IoLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=apple.com&sz=128" alt="io" width={20} height={20} className="rounded object-cover flex-shrink-0" />
);

const FigureLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=figure.ai&sz=128" alt="Figure AI" width={20} height={20} className="rounded object-cover flex-shrink-0" />
);

const HarveyLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=harvey.ai&sz=128" alt="Harvey" width={20} height={20} className="rounded object-cover flex-shrink-0" />
);

const PhysicalIntelligenceLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://www.google.com/s2/favicons?domain=physicalintelligence.company&sz=128" alt="Physical Intelligence" width={20} height={20} className="rounded object-cover flex-shrink-0" />
);

// ─── Product Logos (inline SVG React components) ───
const ChatGptProductLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="black" />
    <g transform="translate(13, 13) scale(1.875)">
      <path d="M14.949 6.547a3.94 3.94 0 0 0-.348-3.273 4.11 4.11 0 0 0-4.4-1.934 4.1 4.1 0 0 0-2.126-1.14 4.15 4.15 0 0 0-2.118-.114 4.1 4.1 0 0 0-1.891.948 4.04 4.04 0 0 0-1.158 1.753 4.1 4.1 0 0 0-1.563.679 4 4 0 0 0-1.229 1.256 3.99 3.99 0 0 0 .502 4.731 3.94 3.94 0 0 0 .346 3.274 4.11 4.11 0 0 0 4.402 1.933c.382.425.852.764 1.377.995.526.231 1.095.35 1.67.346 1.78.002 3.358-1.132 3.901-2.804a4.1 4.1 0 0 0 1.563-.68 4 4 0 0 0 1.14-1.253 3.99 3.99 0 0 0-.506-4.716m-6.097 8.406a3.05 3.05 0 0 1-1.945-.694l.096-.054 3.23-1.838a.53.53 0 0 0 .265-.455v-4.49l1.366.778q.02.011.025.035v3.722c-.003 1.653-1.361 2.992-3.037 2.996m-6.53-2.75a2.95 2.95 0 0 1-.36-2.01l.095.057 3.228 1.83a.53.53 0 0 0 .527 0l3.949-2.246v1.555a.05.05 0 0 1-.022.041l-3.256 1.86a3 3 0 0 1-4.161-1.097m-.85-6.94a3.02 3.02 0 0 1 1.11-4.094v3.785a.51.51 0 0 0 .262.451l3.93 2.237-1.366.779a.05.05 0 0 1-.048 0L2.585 9.342a2.98 2.98 0 0 1-1.113-4.094zm11.216 2.571L8.747 5.576l1.362-.776a.05.05 0 0 1 .048 0l3.265 1.86a3 3 0 0 1 1.173 1.207 2.96 2.96 0 0 1-.27 3.2 3.05 3.05 0 0 1-1.36.997V8.279a.52.52 0 0 0-.276-.445m1.36-2.015-.097-.057-3.226-1.855a.53.53 0 0 0-.53 0L6.249 6.153V4.598a.04.04 0 0 1 .019-.04l3.265-1.86a3.07 3.07 0 0 1 3.257.139c.474.325.843.778 1.066 1.303.223.526.289 1.103.191 1.664zM5.503 8.575l-1.364-.775a.05.05 0 0 1-.026-.037V4.049c0-.57.166-1.127.476-1.607.31-.48.752-.864 1.275-1.105a3.08 3.08 0 0 1 3.226.126l.097.057-3.23 1.838a.53.53 0 0 0-.262.451zM6.9 8.001 5.536 7.224a.05.05 0 0 1-.026-.038v-3.72a3.03 3.03 0 0 1 3.038-2.996 3.05 3.05 0 0 1 1.945.694l-.096.054-3.23 1.838a.53.53 0 0 0-.265.456z" fill="white" />
    </g>
  </svg>
);

const Gpt4oProductLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gpt4o-grad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="50%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <rect width="56" height="56" rx="16" fill="url(#gpt4o-grad)" />
    <g transform="translate(13, 12)">
      <polygon points="15 2 28 9.5 28 24.5 15 32 2 24.5 2 9.5" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="15" cy="17" r="5.5" stroke="white" strokeWidth="2.2" />
      <line x1="15" y1="2" x2="15" y2="11.5" stroke="white" strokeWidth="2.2" />
      <line x1="15" y1="22.5" x2="15" y2="32" stroke="white" strokeWidth="2.2" />
    </g>
  </svg>
);

const CodexProductLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#111827" />
    <g transform="translate(13, 12)">
      <polygon points="15 2 28 9.5 28 24.5 15 32 2 24.5 2 9.5" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="15" y1="32" x2="15" y2="17" stroke="white" strokeWidth="2.2" />
      <line x1="15" y1="17" x2="2" y2="9.5" stroke="white" strokeWidth="2.2" />
      <line x1="15" y1="17" x2="28" y2="9.5" stroke="white" strokeWidth="2.2" />
      <circle cx="15" cy="17" r="3" fill="white" />
    </g>
  </svg>
);

const SoraProductLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sora-grad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4F46E5" />
        <stop offset="50%" stopColor="#7C3AED" />
        <stop offset="100%" stopColor="#DB2777" />
      </linearGradient>
    </defs>
    <rect width="56" height="56" rx="16" fill="url(#sora-grad)" />
    <g transform="translate(13, 12)">
      <polygon points="15 2 28 9.5 28 24.5 15 32 2 24.5 2 9.5" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M8 12C8 12 11 9 15 9C19 9 22 12 22 12" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8 17C8 17 11 14 15 14C19 14 22 17 22 17" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8 22C8 22 11 19 15 19C19 19 22 22 22 22" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </svg>
);

const OperatorProductLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="operator-grad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E3A8A" />
        <stop offset="50%" stopColor="#1E40AF" />
        <stop offset="100%" stopColor="#1E1B4B" />
      </linearGradient>
    </defs>
    <rect width="56" height="56" rx="16" fill="url(#operator-grad)" />
    <g transform="translate(13, 12)">
      <circle cx="15" cy="17" r="9.5" stroke="white" strokeWidth="2.2" />
      <circle cx="15" cy="17" r="4.5" stroke="white" stroke-width="2.2" />
      <circle cx="15" cy="17" r="0.75" fill="white" />
    </g>
  </svg>
);

const AgentsProductLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="56" height="56" rx="16" fill="#111827" />
    <g transform="translate(13, 12)">
      <polygon points="15 2 28 9.5 28 24.5 15 32 2 24.5 2 9.5" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M15 17V26" stroke="white" stroke-width="2.2" stroke-linecap="round" />
      <path d="M15 17L9 13" stroke="white" stroke-width="2.2" stroke-linecap="round" />
      <path d="M15 17L21 13" stroke="white" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="15" cy="17" r="3" fill="none" stroke="white" stroke-width="2.2" />
    </g>
  </svg>
);


// Data Sets
const TIMELINE_EVENTS: TimelineEvent[] = [
  { year: "2015", title: "OpenAI Founded", desc: "Established as a non-profit AI research lab with $1B in commitments." },
  { year: "2019", title: "GPT-2 & Capped-Profit", desc: "Released GPT-2; transitioned to capped-profit model to secure compute." },
  { year: "2020", title: "GPT-3 Released", desc: "Announced state-of-the-art 175B parameter language model." },
  { year: "2022", title: "ChatGPT Launch", desc: "Released conversational interface, sparking the global AI wave." },
  { year: "2023", title: "GPT-4 & Multimodal", desc: "Released advanced GPT-4 model with image and text inputs." },
  { year: "2024", title: "Sora Video Generation", desc: "Showcased highly realistic text-to-video capabilities." },
  { year: "2025", title: "Operator AI Agent", desc: "Released computer-using agent to automate complex tasks." }
];

const FUNDING_ROUNDS: FundingRound[] = [
  { round: "Seed Round", date: "2016-04-12", amount: "$120M" },
  { round: "Series A", date: "2019-07-22", amount: "$100M" },
  { round: "Series B", date: "2021-05-18", amount: "$300M" },
  { round: "Growth Round", date: "2023-01-23", amount: "$10B" },
  { round: "Growth II", date: "2025-10-02", amount: "$40B" }
];

type PageProps = { params: Promise<{ slug: string }> };

export default function CompanyProfilePage({ params }: PageProps) {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Unwrap params using use
  const { slug } = use(params);

  // Handle active sub-navigation highlight on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["overview", "timeline", "funding", "ownership", "investors", "leadership", "products"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabClick = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Height of headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />
      <div className="lg:pl-[250px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        
        <div className="min-h-screen bg-[#F8F9FB] text-slate-900 font-sans antialiased">
          
          {/* ── Sub Navigation Tabs (Sticky) ── */}
          <nav className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
            <div className="max-w-[1280px] mx-auto px-6 h-12 flex items-center justify-center overflow-x-auto no-scrollbar">
              <div className="flex items-center justify-center gap-8 h-full">
                {[
                  { id: "overview", label: "1. Overview" },
                  { id: "timeline", label: "2. Timeline" },
                  { id: "funding", label: "3. Funding" },
                  { id: "ownership", label: "4. Ownership" },
                  { id: "investors", label: "5. Investors" },
                  { id: "leadership", label: "6. Leadership" },
                  { id: "products", label: "7. Products" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`h-full text-sm font-bold whitespace-nowrap tracking-wide border-b-2 transition-all cursor-pointer flex items-center justify-center relative -bottom-[1px] ${
                      activeTab === tab.id 
                        ? "border-rose-500 text-rose-500 font-extrabold" 
                        : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* ── Main Page Content ── */}
          <main className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col gap-8">
            
            {/* ── 1. Overview Header Section ── */}
            <section id="overview" className="scroll-mt-32">
              <div className="relative overflow-hidden bg-white border border-slate-200/60 rounded-[32px] p-8 sm:p-10 shadow-sm flex flex-col gap-6">
                
                {/* Main top row: Logo + Identity & Info */}
                <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                  
                  {/* Squircle Brand Logo */}
                  <div className="w-[140px] h-[140px] rounded-[32px] bg-[#111111] flex items-center justify-center flex-shrink-0 shadow-sm border border-slate-900/5 select-none relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src="https://www.google.com/s2/favicons?domain=openai.com&sz=256" 
                      alt="OpenAI Logo" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Brand Details, Description, and Metadata Row */}
                  <div className="flex-1 mt-1">
                    {/* Brand Name + Verified Badge */}
                    <div className="flex items-center gap-2">
                      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 leading-none">OpenAI</h1>
                      <svg className="w-5 h-5 mt-0.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="#8592A6" />
                        <path d="M8.5 12.5l2.5 2.5 5-5" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>

                    {/* Subtitle / Bio */}
                    <p className="text-slate-600 text-[13.5px] font-medium mt-3.5 max-w-[500px] leading-relaxed">
                      AI research and deployment company building safe and beneficial artificial general intelligence.
                    </p>

                    {/* Info Metadata Columns (Two clean rows matching mockup) */}
                    <div className="flex flex-col gap-2.5 mt-5 text-[12.5px] text-[#8592A6] font-medium tracking-tight">
                      {/* Row 1 */}
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <div className="flex items-center gap-1.5">
                          <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                          </svg>
                          <a href="https://openai.com" target="_blank" className="hover:text-slate-900 transition-colors">openai.com</a>
                          <svg className="w-3.5 h-3.5 ml-0.5 text-[#8592A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                          </svg>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                            <line x1="16" y1="2" x2="16" y2="6"/>
                            <line x1="8" y1="2" x2="8" y2="6"/>
                            <line x1="3" y1="10" x2="21" y2="10"/>
                          </svg>
                          <span>Founded <span className="font-semibold text-slate-700">2015</span></span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                            <circle cx="12" cy="10" r="3"/>
                          </svg>
                          <span>San Francisco, CA, USA</span>
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <div className="flex items-center gap-1.5">
                          <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                          </svg>
                          <span>1,000+ employees (est.)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                            <rect x="9" y="9" width="6" height="6"/>
                            <line x1="9" y1="1" x2="9" y2="4"/>
                            <line x1="15" y1="1" x2="15" y2="4"/>
                            <line x1="9" y1="20" x2="9" y2="23"/>
                            <line x1="15" y1="20" x2="15" y2="23"/>
                            <line x1="20" y1="9" x2="23" y2="9"/>
                            <line x1="20" y1="14" x2="23" y2="14"/>
                            <line x1="1" y1="9" x2="4" y2="9"/>
                            <line x1="1" y1="14" x2="4" y2="14"/>
                          </svg>
                          <span>Artificial Intelligence</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                          </svg>
                          <span>Privately Held</span>
                        </div>
                      </div>
                    </div>

                    {/* Social Links Row */}
                    <div className="flex items-center gap-4 mt-5 text-[#8592A6]">
                      {/* Twitter / X */}
                      <a href="#" className="hover:text-slate-900 transition-colors">
                        <svg className="w-[17px] h-[17px] fill-current" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                      {/* LinkedIn */}
                      <a href="#" className="hover:text-slate-900 transition-colors">
                        <svg className="w-[17px] h-[17px] fill-current" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </a>
                      {/* YouTube */}
                      <a href="#" className="hover:text-slate-900 transition-colors">
                        <svg className="w-[19px] h-[19px] fill-current" viewBox="0 0 24 24">
                          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.53 3.545 12 3.545 12 3.545s-7.53 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.022 0 12 0 12s0 3.978.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.858.508 9.388.508 9.388.508s7.53 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.978 24 12 24 12s0-3.978-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </a>
                      {/* GitHub */}
                      <a href="#" className="hover:text-slate-900 transition-colors">
                        <svg className="w-[17px] h-[17px] fill-current" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    </div>

                    {/* Bottom Row: Pill Category Tags (rose borders/text, white background) */}
                    <div className="flex flex-wrap gap-2.5 mt-5 relative z-10">
                      {["Artificial Intelligence", "Machine Learning", "Generative AI", "Foundation Models", "AI Research"].map(tag => (
                        <span key={tag} className="text-[11.5px] font-bold text-rose-500 bg-white px-3.5 py-1.5 rounded-full border border-rose-200/80 shadow-[0_1px_2px_rgba(225,29,72,0.05)] cursor-pointer hover:bg-rose-50 transition-all select-none">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Premium Decorative Abstract Soft Pink Shape (Mockup Swooshes) */}
                <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none hidden md:block overflow-hidden rounded-r-[32px]">
                  {/* Primary sweeping curve */}
                  <div className="absolute top-[-20%] right-[-20%] w-[130%] h-[140%] bg-gradient-to-bl from-rose-100/90 via-rose-50/50 to-transparent rounded-l-[100%] transform -rotate-6"></div>
                  {/* Secondary deeper curve */}
                  <div className="absolute top-[20%] right-[-15%] w-[80%] h-[120%] bg-gradient-to-l from-rose-200/40 to-transparent rounded-l-[100%]"></div>
                </div>

              </div>
            </section>

            {/* ── 2. Timeline Section ── */}
            <section id="timeline" className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-6">2. Timeline</h2>
              <div className="relative overflow-x-auto pb-4 no-scrollbar">
                <div className="min-w-[800px] relative py-8">
                  
                  {/* Central Track Line */}
                  <div className="absolute top-[49px] left-0 right-0 h-1 bg-rose-100 rounded"></div>
                  
                  {/* Timeline nodes */}
                  <div className="flex justify-between relative">
                    {TIMELINE_EVENTS.map((event, idx) => (
                      <div key={event.year} className="flex flex-col items-center text-center px-4 w-32 relative">
                        <span className="text-sm font-black text-rose-500 mb-2">{event.year}</span>
                        <div className="w-4 h-4 rounded-full border-4 border-white bg-rose-500 ring-2 ring-rose-300 shadow-sm z-10 mb-4 transition-transform hover:scale-125"></div>
                        <h4 className="text-xs font-bold text-slate-900 whitespace-nowrap">{event.title}</h4>
                        <p className="text-[10px] text-slate-500 mt-1.5 leading-relaxed">{event.desc}</p>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </section>

            {/* ── 3. Funding & 4. Ownership Grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* 3. Funding Timeline */}
              <section id="funding" className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-6">3. Funding Timeline</h2>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="pb-3">Round</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {FUNDING_ROUNDS.map(row => (
                        <tr key={row.round} className="text-sm text-slate-700 hover:bg-slate-50/50">
                          <td className="py-3.5 font-semibold text-slate-900">{row.round}</td>
                          <td className="py-3.5 text-slate-500">{row.date}</td>
                          <td className="py-3.5 text-right font-extrabold text-slate-950">{row.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <a href="#" className="text-rose-500 hover:text-rose-600 text-sm font-bold mt-6 inline-block transition-colors">
                  View funding history →
                </a>
              </section>

              {/* 4. Ownership */}
              <section id="ownership" className="scroll-mt-32 bg-white border border-slate-200/80 rounded-[32px] p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-[22px] font-bold tracking-tight text-slate-900 mb-8">4. Ownership</h2>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-10">
                    
                    {/* SVG Donut Chart with Gaps and Fixed ViewBox (No Clipping) */}
                    <div className="relative w-[180px] h-[180px] flex items-center justify-center flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90 drop-shadow-sm" viewBox="0 0 42 42">
                        {/* Microsoft Segment (49%) - length 47, gap 2 */}
                        <circle cx="21" cy="21" r="15.915" fill="none" stroke="#FF3A5C" strokeWidth="8" strokeDasharray="47 53" strokeDashoffset="0"></circle>
                        
                        {/* Employees Segment (18%) - length 16, gap 2 */}
                        <circle cx="21" cy="21" r="15.915" fill="none" stroke="#FFA7B9" strokeWidth="8" strokeDasharray="16 84" strokeDashoffset="-49"></circle>
                        
                        {/* Founders Segment (12%) - length 10, gap 2 */}
                        <circle cx="21" cy="21" r="15.915" fill="none" stroke="#FFCCD7" strokeWidth="8" strokeDasharray="10 90" strokeDashoffset="-67"></circle>
                        
                        {/* Investors Segment (21%) - length 19, gap 2 */}
                        <circle cx="21" cy="21" r="15.915" fill="none" stroke="#A9B0C0" strokeWidth="8" strokeDasharray="19 81" strokeDashoffset="-79"></circle>
                      </svg>
                    </div>

                    {/* Legend list */}
                    <div className="flex-1 flex flex-col gap-6 w-full">
                      {[
                        { name: "Microsoft", value: "49%", hex: "#FF3A5C" },
                        { name: "Employees", value: "18%", hex: "#FFA7B9" },
                        { name: "Founders", value: "12%", hex: "#FFCCD7" },
                        { name: "Investors", value: "21%", hex: "#A9B0C0" }
                      ].map(item => (
                        <div key={item.name} className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-4">
                            <span className="w-4 h-4 rounded-md shadow-[0_1px_2px_rgba(0,0,0,0.1)] flex-shrink-0" style={{ backgroundColor: item.hex }}></span>
                            <span className="text-[15.5px] font-medium text-slate-800">{item.name}</span>
                          </div>
                          <span className="text-[15.5px] font-medium text-slate-800">{item.value}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              </section>

            </div>

            {/* ── 5. Investors Section ── */}
            <section id="investors" className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-6">5. Investors</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                
                {/* Seed */}
                <div className="pt-6 md:pt-0 md:pl-0">
                  <h3 className="text-[15px] font-bold text-slate-900 mb-6">Seed Investors</h3>
                  <ul className="flex flex-col gap-6">
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/s2/favicons?domain=ycombinator.com&sz=128" alt="Y Combinator" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Y Combinator</span>
                    </li>
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg/330px-Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg" alt="Sam Altman" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Sam Altman</span>
                    </li>
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Peter_Thiel_by_Gage_Skidmore.jpg/330px-Peter_Thiel_by_Gage_Skidmore.jpg" alt="Peter Thiel" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Peter Thiel</span>
                    </li>
                  </ul>
                </div>

                {/* Series */}
                <div className="pt-6 md:pt-0 md:pl-12">
                  <h3 className="text-[15px] font-bold text-slate-900 mb-6">Series Investors</h3>
                  <ul className="flex flex-col gap-6">
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/s2/favicons?domain=sequoiacap.com&sz=128" alt="Sequoia Capital" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Sequoia Capital</span>
                    </li>
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/s2/favicons?domain=a16z.com&sz=128" alt="Andreessen Horowitz" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Andreessen Horowitz</span>
                    </li>
                  </ul>
                </div>

                {/* Growth */}
                <div className="pt-6 md:pt-0 md:pl-12">
                  <h3 className="text-[15px] font-bold text-slate-900 mb-6">Growth Investors</h3>
                  <ul className="flex flex-col gap-6">
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/s2/favicons?domain=microsoft.com&sz=128" alt="Microsoft" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Microsoft</span>
                    </li>
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/s2/favicons?domain=softbank.jp&sz=128" alt="SoftBank" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">SoftBank</span>
                    </li>
                    <li className="flex items-center gap-4 group cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://www.google.com/s2/favicons?domain=tigerglobal.com&sz=128" alt="Tiger Global" className="w-5 h-5 flex-shrink-0 rounded-[4px] object-cover" />
                      <span className="text-[15px] font-semibold text-slate-800 group-hover:text-rose-500 transition-colors">Tiger Global</span>
                    </li>
                  </ul>
                </div>

              </div>
            </section>

            {/* ── 6. Founders & Leadership Section ── */}
            <section id="leadership" className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-6">6. Founders & Leadership</h2>
              
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
                  {/* Sam Altman */}
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg/330px-Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg" 
                      alt="Sam Altman" 
                      className="w-[56px] h-[56px] rounded-full object-cover border border-slate-100 flex-shrink-0"
                    />
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-900">Sam Altman</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">CEO</p>
                    </div>
                  </div>

                  {/* Greg Brockman */}
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Disrupt_SF_TechCrunch_Disrupt_San_Francisco_2019_-_Day_2_%2848838200316%29_%28cropped%29.jpg/330px-Disrupt_SF_TechCrunch_Disrupt_San_Francisco_2019_-_Day_2_%2848838200316%29_%28cropped%29.jpg" 
                      alt="Greg Brockman" 
                      className="w-[56px] h-[56px] rounded-full object-cover border border-slate-100 flex-shrink-0"
                    />
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-900">Greg Brockman</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">President & Co-founder</p>
                    </div>
                  </div>

                  {/* Ilya Sutskever */}
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/d/d4/Ilya_Sutskever_and_Sam_Altman_in_TAU_%28cropped%29.jpg" 
                      alt="Ilya Sutskever" 
                      className="w-[56px] h-[56px] rounded-full object-cover border border-slate-100 flex-shrink-0 object-top"
                    />
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-900">Ilya Sutskever</h3>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">Chief Scientist & Co-founder</p>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <a href="#" className="text-rose-500 hover:text-rose-600 text-sm font-bold transition-colors flex items-center gap-1.5">
                    View all leadership <span className="text-[16px] leading-none">→</span>
                  </a>
                </div>
              </div>
            </section>

            {/* ── 7. Products Section ── */}
            <section id="products" className="scroll-mt-32 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-8">7. Products</h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                {/* ChatGPT */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <ChatGptProductLogo className="w-12 h-12" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900">ChatGPT</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-snug">Conversational AI assistant</p>
                </div>

                {/* GPT-4o */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <Gpt4oProductLogo className="w-12 h-12" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900">GPT-4o</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-snug">Multimodal AI model</p>
                </div>

                {/* Codex */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <CodexProductLogo className="w-12 h-12" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900">Codex</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-snug">AI for software development</p>
                </div>

                {/* Sora */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <SoraProductLogo className="w-12 h-12" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900">Sora</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-snug">Text-to-video model</p>
                </div>

                {/* Operator */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <OperatorProductLogo className="w-12 h-12" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900">Operator</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-snug">AI agent for tasks</p>
                </div>

                {/* Agents */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <AgentsProductLogo className="w-12 h-12" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900">Agents</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 leading-snug">Autonomous AI agents</p>
                </div>
              </div>
            </section>

            {/* ── 8. Acquisitions & 9. Investments Grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* 8. Acquisitions */}
              <section id="acquisitions" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[250px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">8. Acquisitions</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[350px]">
                      <thead>
                        <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          <th className="pb-3 font-bold">Company</th>
                          <th className="pb-3 font-bold">Date</th>
                          <th className="pb-3 font-bold">Focus</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        <tr className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors">
                          <td className="py-2.5 font-semibold text-slate-800 flex items-center gap-2">
                            <RocksetLogo />
                            <span>Rockset</span>
                          </td>
                          <td className="py-2.5 text-slate-500 font-medium">2024</td>
                          <td className="py-2.5 text-slate-500 font-medium">Database technology</td>
                        </tr>
                        <tr className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors">
                          <td className="py-2.5 font-semibold text-slate-800 flex items-center gap-2">
                            <IoLogo />
                            <span>io</span>
                          </td>
                          <td className="py-2.5 text-slate-500 font-medium">2025</td>
                          <td className="py-2.5 text-slate-500 font-medium">AI device startup</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all acquisitions <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

              {/* 9. Investments */}
              <section id="investments" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[250px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">9. Investments</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[350px]">
                      <thead>
                        <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          <th className="pb-3 font-bold">Company</th>
                          <th className="pb-3 font-bold">Focus</th>
                          <th className="pb-3 font-bold">Stage</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        <tr className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors">
                          <td className="py-2.5 font-semibold text-slate-800 flex items-center gap-2">
                            <FigureLogo />
                            <span>Figure</span>
                          </td>
                          <td className="py-2.5 text-slate-500 font-medium">Humanoid Robotics</td>
                          <td className="py-2.5 text-slate-500 font-medium">Series B</td>
                        </tr>
                        <tr className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors">
                          <td className="py-2.5 font-semibold text-slate-800 flex items-center gap-2">
                            <HarveyLogo />
                            <span>Harvey</span>
                          </td>
                          <td className="py-2.5 text-slate-500 font-medium">Legal AI</td>
                          <td className="py-2.5 text-slate-500 font-medium">Series C</td>
                        </tr>
                        <tr className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors">
                          <td className="py-2.5 font-semibold text-slate-800 flex items-center gap-2">
                            <PhysicalIntelligenceLogo />
                            <span>Physical Intelligence</span>
                          </td>
                          <td className="py-2.5 text-slate-500 font-medium">Robotics AI</td>
                          <td className="py-2.5 text-slate-500 font-medium">Series A</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all investments <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

            </div>

            {/* ── 10. Competitor Landscape ── */}
            <section id="competitors" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-5">10. Competitor Landscape</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                
                {/* Direct Competitors */}
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Direct Competitors</h3>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex flex-col items-center">
                      <AnthropicLogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">Anthropic</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <DeepMindLogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">Google DeepMind</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <XAILogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">xAI</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MistralLogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">Mistral AI</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <CohereLogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">Cohere</span>
                    </div>
                  </div>
                </div>

                {/* Adjacent Competitors */}
                <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8 flex flex-col justify-start">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Adjacent Competitors</h3>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex flex-col items-center">
                      <PerplexityLogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">Perplexity</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <CursorLogoLarge />
                      <span className="text-[11.5px] font-semibold text-slate-500 mt-2">Cursor</span>
                    </div>
                    <div className="flex items-center gap-2 mb-4 self-center md:self-auto">
                      <ReplitLogoLarge />
                      <span className="text-[13px] font-bold text-slate-700">Replit</span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* ── 11. AI Ecosystem Graph ── */}
            <section id="ecosystem" className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-6">11. AI Ecosystem Graph</h2>

              <div className="flex gap-6">
                {/* Legend */}
                <div className="flex flex-col gap-2.5 flex-shrink-0 pt-1">
                  {[
                    { bg: "#C8F0E8", border: "#A8DDD0", label: "Products" },
                    { bg: "#FDDDE6", border: "#F9BAC8", label: "Investors" },
                    { bg: "#FDDDE6", border: "#F9BAC8", label: "Acquisitions" },
                    { bg: "#D6EEFF", border: "#B4D6F5", label: "Investments" },
                    { bg: "#FEF0D6", border: "#FCD9A0", label: "Competitors" },
                    { bg: "#FEF0D6", border: "#FCD9A0", label: "Alumni / Talent Flow" },
                    { bg: "#DCF3FF", border: "#B9E4FF", label: "Research" },
                  ].map(({ bg, border, label }) => (
                    <div key={label} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: bg, border: `1.5px solid ${border}` }} />
                      <span className="text-[12px] text-slate-500 font-medium whitespace-nowrap">{label}</span>
                    </div>
                  ))}
                </div>

                {/* SVG Mind-map */}
                <div className="flex-1 overflow-x-auto">
                  <svg viewBox="0 0 860 490" style={{ minWidth: 700, minHeight: 490, width: "100%" }} xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="at" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill="#A8DDD0"/></marker>
                      <marker id="ap" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill="#F9BAC8"/></marker>
                      <marker id="ab" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill="#B4D6F5"/></marker>
                      <marker id="ao" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill="#FCD9A0"/></marker>
                      <marker id="ag" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0 0,6 3,0 6" fill="#F5D87A"/></marker>
                    </defs>

                    {/* Lines → Products (top) */}
                    <line x1="430" y1="195" x2="192" y2="56"  stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="430" y1="195" x2="296" y2="44"  stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="430" y1="195" x2="393" y2="40"  stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="430" y1="195" x2="478" y2="40"  stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="430" y1="195" x2="568" y2="44"  stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="430" y1="195" x2="662" y2="56"  stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>

                    {/* Lines → Investors (left) */}
                    <line x1="335" y1="210" x2="228" y2="118" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>
                    <line x1="326" y1="218" x2="218" y2="155" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>
                    <line x1="320" y1="228" x2="212" y2="192" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>
                    <line x1="320" y1="238" x2="212" y2="229" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>
                    <line x1="323" y1="248" x2="214" y2="265" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>
                    <line x1="330" y1="258" x2="220" y2="302" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>

                    {/* Lines → Acquisitions (right) */}
                    <line x1="530" y1="210" x2="636" y2="163" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>
                    <line x1="532" y1="224" x2="636" y2="210" stroke="#F9BAC8" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ap)"/>

                    {/* Lines → Investments (right-center) */}
                    <line x1="534" y1="242" x2="636" y2="310" stroke="#B4D6F5" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ab)"/>
                    <line x1="528" y1="252" x2="680" y2="338" stroke="#B4D6F5" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ab)"/>
                    <line x1="520" y1="260" x2="628" y2="368" stroke="#B4D6F5" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ab)"/>

                    {/* Lines → Competitors (bottom-center) */}
                    <line x1="430" y1="270" x2="196" y2="400" stroke="#FCD9A0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ao)"/>
                    <line x1="430" y1="270" x2="316" y2="398" stroke="#FCD9A0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ao)"/>
                    <line x1="430" y1="270" x2="428" y2="400" stroke="#FCD9A0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ao)"/>
                    <line x1="430" y1="270" x2="514" y2="398" stroke="#FCD9A0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ao)"/>
                    <line x1="430" y1="270" x2="600" y2="400" stroke="#FCD9A0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ao)"/>

                    {/* Lines → Alumni (bottom-left) */}
                    <line x1="390" y1="268" x2="76"  y2="442" stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="396" y1="270" x2="186" y2="442" stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="404" y1="271" x2="310" y2="442" stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="412" y1="272" x2="416" y2="442" stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>
                    <line x1="418" y1="272" x2="506" y2="442" stroke="#A8DDD0" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#at)"/>

                    {/* Lines → Research (bottom-right) */}
                    <line x1="516" y1="258" x2="748" y2="390" stroke="#F5D87A" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ag)"/>
                    <line x1="518" y1="264" x2="748" y2="430" stroke="#F5D87A" strokeWidth="1.4" strokeDasharray="5,4" markerEnd="url(#ag)"/>

                    {/* ── Central OpenAI Node ── */}
                    <circle cx="430" cy="232" r="60" fill="white" stroke="#CBD5E1" strokeWidth="2"/>
                    <image href="https://www.google.com/s2/favicons?domain=openai.com&sz=128" x="395" y="197" width="70" height="70" />

                    {/* ── PRODUCTS — teal pills, top row ── */}
                    {(["ChatGPT","GPT-4o","Codex","Sora","Operator","Agents"] as const).map((name, i) => {
                      const xs = [158, 265, 362, 454, 536, 630];
                      const w = name.length * 7.4 + 20;
                      return (
                        <g key={name}>
                          <rect x={xs[i]} y="24" width={w} height="22" rx="11" fill="#C8F0E8" stroke="#A8DDD0" strokeWidth="1.2"/>
                          <text x={xs[i] + w/2} y="39" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1a7a63" fontFamily="Inter,sans-serif">{name}</text>
                        </g>
                      );
                    })}

                    {/* ── INVESTORS — pink pills, left ── */}
                    {[
                      { y: 110, label: "Microsoft",            domain: "microsoft.com" },
                      { y: 147, label: "Sequoia Capital",      domain: "sequoiacap.com" },
                      { y: 184, label: "Andreessen Horowitz",  domain: "a16z.com" },
                      { y: 221, label: "SoftBank",             domain: "softbank.jp" },
                      { y: 258, label: "Tiger Global",         domain: "tigerglobal.com" },
                      { y: 295, label: "Y Combinator",         domain: "ycombinator.com" },
                    ].map(({ y, label, domain }) => {
                      const w = label.length * 7.2 + 36;
                      return (
                        <g key={label}>
                          <rect x={100} y={y - 11} width={w} height="22" rx="11" fill="#FDDDE6" stroke="#F9BAC8" strokeWidth="1.2"/>
                          <image href={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`} x={108} y={y - 7} width={14} height={14} />
                          <text x={126} y={y + 4} textAnchor="start" fontSize="10.5" fontWeight="600" fill="#c44569" fontFamily="Inter,sans-serif">{label}</text>
                        </g>
                      );
                    })}

                    {/* ── ACQUISITIONS — pink pills, right ── */}
                    {[
                      { y: 155, label: "Rockset (2024)", domain: "rockset.com" },
                      { y: 202, label: "io (2025)", domain: "apple.com" },
                    ].map(({ y, label, domain }) => {
                      const w = label.length * 7.2 + 36;
                      return (
                        <g key={label}>
                          <rect x={630} y={y - 11} width={w} height="22" rx="11" fill="#FDDDE6" stroke="#F9BAC8" strokeWidth="1.2"/>
                          <image href={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`} x={638} y={y - 7} width={14} height={14} />
                          <text x={658} y={y + 4} fontSize="10.5" fontWeight="600" fill="#c44569" fontFamily="Inter,sans-serif">{label}</text>
                        </g>
                      );
                    })}

                    {/* ── INVESTMENTS — blue pills, right-center ── */}
                    {[
                      { x: 602, y: 303, label: "Figure" },
                      { x: 650, y: 331, label: "Harvey" },
                      { x: 592, y: 360, label: "Physical Intelligence" },
                    ].map(({ x, y, label }) => {
                      const w = label.length * 7.4 + 20;
                      return (
                        <g key={label}>
                          <rect x={x} y={y - 11} width={w} height="22" rx="11" fill="#D6EEFF" stroke="#B4D6F5" strokeWidth="1.2"/>
                          <text x={x + w/2} y={y + 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1a6fb5" fontFamily="Inter,sans-serif">{label}</text>
                        </g>
                      );
                    })}

                    {/* ── COMPETITORS — orange pills, bottom-center ── */}
                    {[
                      { x: 160, label: "Anthropic" },
                      { x: 273, label: "Google DeepMind" },
                      { x: 407, label: "xAI" },
                      { x: 457, label: "Mistral AI" },
                      { x: 555, label: "Cohere" },
                    ].map(({ x, label }) => {
                      const w = label.length * 7.4 + 20;
                      return (
                        <g key={label}>
                          <rect x={x} y={388} width={w} height="22" rx="11" fill="#FEF0D6" stroke="#FCD9A0" strokeWidth="1.2"/>
                          <text x={x + w/2} y={403} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#a05e0a" fontFamily="Inter,sans-serif">{label}</text>
                        </g>
                      );
                    })}

                    {/* ── ALUMNI — light teal pills, bottom-left ── */}
                    {[
                      { x: 40,  label: "Anthropic" },
                      { x: 148, label: "Perplexity" },
                      { x: 254, label: "Thinking Machines Lab" },
                      { x: 398, label: "SSI" },
                      { x: 444, label: "World Labs" },
                    ].map(({ x, label }) => {
                      const w = label.length * 7.4 + 20;
                      return (
                        <g key={`al-${label}`}>
                          <rect x={x} y={430} width={w} height="22" rx="11" fill="#DCF3FF" stroke="#B9E4FF" strokeWidth="1.2"/>
                          <text x={x + w/2} y={445} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1a6a9a" fontFamily="Inter,sans-serif">{label}</text>
                        </g>
                      );
                    })}

                    {/* ── RESEARCH — gold pills, bottom-right ── */}
                    {[
                      { y: 382, label: "Research Papers" },
                      { y: 422, label: "Patents" },
                    ].map(({ y, label }) => {
                      const w = label.length * 7.4 + 36;
                      return (
                        <g key={label}>
                          <rect x={720} y={y - 11} width={w} height="22" rx="11" fill="#FFFBE6" stroke="#F5D87A" strokeWidth="1.2"/>
                          <text x={734} y={y + 4} fontSize="10" fill="#9a7000">📄</text>
                          <text x={748} y={y + 4} fontSize="10.5" fontWeight="600" fill="#9a7000" fontFamily="Inter,sans-serif">{label}</text>
                        </g>
                      );
                    })}

                  </svg>
                </div>
              </div>
            </section>

            {/* ── 12. News & 13. Open Jobs Grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* 12. News */}
              <section id="news" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[300px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">12. News</h2>
                  <ul className="flex flex-col gap-1">
                    {[
                      { title: "OpenAI launches GPT-4o with improved multimodal capabilities", date: "May 13, 2025" },
                      { title: "OpenAI raises $40B in new funding round led by SoftBank", date: "Mar 31, 2025" },
                      { title: "OpenAI releases Operator, an AI agent for everyday tasks", date: "Jan 23, 2025" },
                      { title: "OpenAI acquires io, co-founded by Jony Ive", date: "May 21, 2025" },
                      { title: "OpenAI announces Sora API for video generation", date: "Feb 15, 2025" }
                    ].map((item, index) => (
                      <li key={index} className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0 last:pb-0 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                        <span className="text-[13px] font-semibold text-slate-700 leading-snug">{item.title}</span>
                        <span className="text-[11.5px] font-medium text-slate-400 whitespace-nowrap ml-4">{item.date}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all news <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

              {/* 13. Open Jobs */}
              <section id="jobs" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[300px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">13. Open Jobs</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[400px]">
                      <tbody className="divide-y divide-slate-50">
                        {[
                          { role: "Research Scientist", cat: "Research", loc: "San Francisco, CA", type: "Full-time" },
                          { role: "Software Engineer, Infrastructure", cat: "Engineering", loc: "San Francisco, CA", type: "Full-time" },
                          { role: "Product Manager, ChatGPT", cat: "Product", loc: "San Francisco, CA", type: "Full-time" },
                          { role: "Safety Systems Engineer", cat: "Safety", loc: "San Francisco, CA", type: "Full-time" },
                          { role: "ML Engineer, Training", cat: "Engineering", loc: "San Francisco, CA", type: "Full-time" }
                        ].map((job, idx) => (
                          <tr key={idx} className="text-[13px] hover:bg-slate-50/50 transition-colors">
                            <td className="py-2.5 font-semibold text-slate-800">{job.role}</td>
                            <td className="py-2.5">
                              <span className="inline-block text-[11px] font-bold text-slate-500 bg-slate-100 rounded-md px-2.5 py-0.5 border border-slate-200/40">
                                {job.cat}
                              </span>
                            </td>
                            <td className="py-2.5 text-slate-500 font-medium">{job.loc}</td>
                            <td className="py-2.5 text-right text-slate-400 font-medium">{job.type}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all jobs <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

            </div>

            {/* ── 14. Research Papers & 15. Patents Grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* 14. Research Papers */}
              <section id="papers" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[300px] lg:col-span-1">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">14. Research Papers</h2>
                  <ul className="flex flex-col gap-1">
                    {[
                      { title: "GPT-4 Technical Report", date: "Mar 2023" },
                      { title: "GPT-4o System Card", date: "May 2024" },
                      { title: "Sora: A Review", date: "Feb 2024" },
                      { title: "DALL-E 3 Technical Report", date: "Oct 2023" },
                      { title: "Whisper: Robust Speech Recognition", date: "Sep 2022" }
                    ].map((paper, idx) => (
                      <li key={idx} className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0 last:pb-0 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                        <span className="text-[13px] font-semibold text-slate-700">{paper.title}</span>
                        <span className="text-[11.5px] font-medium text-slate-400 whitespace-nowrap">{paper.date}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all papers <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

              {/* 15. Patents */}
              <section id="patents" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[300px] lg:col-span-2">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">15. Patents</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                      <thead>
                        <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          <th className="pb-3 font-bold">Patent</th>
                          <th className="pb-3 font-bold">Category</th>
                          <th className="pb-3 font-bold">Owner</th>
                          <th className="pb-3 font-bold">Filed</th>
                          <th className="pb-3 font-bold">Published</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {[
                          { patent: "System for training large language models", cat: "AI / ML", owner: "OpenAI", filed: "2022-03-14", pub: "2023-09-21" },
                          { patent: "Methods for aligning AI models", cat: "AI Safety", owner: "OpenAI", filed: "2022-07-11", pub: "2023-12-28" },
                          { patent: "Efficient inference for transformer models", cat: "AI / ML", owner: "OpenAI", filed: "2022-05-09", pub: "2023-11-02" }
                        ].map((row, idx) => (
                          <tr key={idx} className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors">
                            <td className="py-3 font-semibold text-slate-800">{row.patent}</td>
                            <td className="py-3 text-slate-500">{row.cat}</td>
                            <td className="py-3 text-slate-500">{row.owner}</td>
                            <td className="py-3 text-slate-500">{row.filed}</td>
                            <td className="py-3 text-slate-500">{row.pub}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all patents <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

            </div>

            {/* ── Bottom Directory Grid (Alumni, Collections, Similar) ── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* 16. Alumni Companies */}
              <section id="alumni" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[260px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">16. Alumni Companies</h2>
                  <ul className="flex flex-col gap-1 text-slate-700">
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <AnthropicLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Anthropic</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <PerplexityLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Perplexity</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <ThinkingMachinesLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Thinking Machines Lab</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <SafeSuperintelligenceLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Safe Superintelligence</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <WorldLabsLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">World Labs</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <XAILogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">xAI</span>
                    </li>
                  </ul>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all alumni companies <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

              {/* 17. Collections */}
              <section id="collections" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[260px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">17. Collections</h2>
                  <ul className="flex flex-col gap-1 text-slate-700">
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <CheckedBoxIcon />
                      <span className="text-[13.5px] font-semibold text-slate-700">AI Labs</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <CheckedBoxIcon />
                      <span className="text-[13.5px] font-semibold text-slate-700">Foundation Models</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <CheckedBoxIcon />
                      <span className="text-[13.5px] font-semibold text-slate-700">Generative AI</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <CheckedBoxIcon />
                      <span className="text-[13.5px] font-semibold text-slate-700">Top AI Companies</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <CheckedBoxIcon />
                      <span className="text-[13.5px] font-semibold text-slate-700">YC AI Companies</span>
                    </li>
                  </ul>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View all collections <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

              {/* 18. Similar Companies */}
              <section id="similar" className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[260px]">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800 tracking-tight mb-4">18. Similar Companies</h2>
                  <ul className="flex flex-col gap-1 text-slate-700">
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <AnthropicLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Anthropic</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <DeepMindLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Google DeepMind</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <MistralLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Mistral AI</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <CohereLogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">Cohere</span>
                    </li>
                    <li className="flex items-center gap-3 py-1.5 hover:bg-slate-50/50 rounded-lg px-1 -mx-1 transition-colors cursor-pointer">
                      <XAILogo />
                      <span className="text-[13.5px] font-semibold text-slate-700">xAI</span>
                    </li>
                  </ul>
                </div>
                <a href="#" className="text-[#F2135D] hover:text-[#d90f52] text-xs font-bold mt-4 transition-colors inline-flex items-center gap-1">
                  View more similar companies <span className="text-[13px] font-extrabold">→</span>
                </a>
              </section>

            </div>

          </main>

        </div>

      </div>
    </div>
  );
}
