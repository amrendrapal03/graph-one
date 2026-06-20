"use client";

export const runtime = 'edge';

import { use, useState, useRef } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function InvestorProfilePage({ params }: PageProps) {
  const { slug } = use(params);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showAllInvestments, setShowAllInvestments] = useState(false);
  const [showAllTeam, setShowAllTeam] = useState(false);
  const [showAllCoInvestors, setShowAllCoInvestors] = useState(false);
  const [showAllResearch, setShowAllResearch] = useState(false);

  // Key People Data
  const keyPeople = [
    {
      name: "Roelof Botha",
      role: "Managing Partner",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    },
    {
      name: "Pat Grady",
      role: "Managing Partner",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    },
    {
      name: "Doug Leone",
      role: "Managing Partner",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    },
    {
      name: "Alfred Lin",
      role: "Partner",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    }
  ];

  const extraTeam = [
    {
      name: "Bill Coughran",
      role: "Partner",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80"
    },
    {
      name: "Jim Goetz",
      role: "Partner",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    }
  ];

  // Stats Data
  const stats = [
    { 
      label: "Deals", 
      sub: "Last 90 Days", 
      value: "+12", 
      color: "text-[#FF385C]", 
      bg: "bg-[#FFF0F2]", 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      )
    },
    { 
      label: "Lead Investments", 
      sub: "Active Boards", 
      value: "+4", 
      color: "text-[#10B981]", 
      bg: "bg-[#E6F9F3]", 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
        </svg>
      )
    },
    { 
      label: "Most Active Stage", 
      sub: "Early Growth focus", 
      value: "Series A", 
      color: "text-[#3B82F6]", 
      bg: "bg-[#EBF3FF]", 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
        </svg>
      )
    },
    { 
      label: "Top Partner", 
      sub: "Frequent Co-investor", 
      value: "a16z", 
      color: "text-[#10B981]", 
      bg: "bg-[#E6F9F3]", 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581a1.44 1.44 0 002.036 0l5.859-5.859a1.44 1.44 0 000-2.036l-9.581-9.581a2.25 2.25 0 00-1.591-.659z" />
          <circle cx="7.5" cy="7.5" r="1.125" fill="currentColor" />
        </svg>
      )
    },
    { 
      label: "AI Share", 
      sub: "Portfolio Allocation", 
      value: "38%", 
      color: "text-[#8B5CF6]", 
      bg: "bg-[#F3E8FF]", 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21a7.5 7.5 0 00-7.5-7.5v7.5z" />
        </svg>
      )
    },
    { 
      label: "Top Focus Area", 
      sub: "Autonomous Systems", 
      value: "Agents", 
      color: "text-[#FF385C]", 
      bg: "bg-[#FFF0F2]", 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.64 4.57a14.978 14.978 0 00-6.16 12.12c0 2.45.59 4.76 1.63 6.8l7.63-7.63 3.85 3.85zm3.17-10.15a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
        </svg>
      )
    }
  ];

  // Recent Investments Data (Startup Custom Logos matching image)
  const recentInvestments = [
    { 
      name: "Harvey", 
      category: "Legal AI", 
      stage: "Series D", 
      amount: "$150M", 
      date: "May 2024", 
      role: "Lead Investor", 
      cardBg: "bg-zinc-950 border-zinc-800",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow-sm">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="2" x2="12" y2="20" />
            <line x1="12" y1="18" x2="12" y2="20" strokeWidth="3" />
            <line x1="7" y1="20" x2="17" y2="20" />
            <line x1="4" y1="7" x2="20" y2="7" />
            <path d="M4 7c0 4 2 6 4 6s4-2 4-6" />
            <path d="M12 7c0 4 2 6 4 6s4-2 4-6" />
          </svg>
        </div>
      )
    },
    { 
      name: "Luma AI", 
      category: "AI Video", 
      stage: "Series C", 
      amount: "$90M", 
      date: "Apr 2024", 
      role: "Co-led", 
      cardBg: "bg-gradient-to-br from-slate-950 via-[#022D3C] to-slate-950 border-cyan-950/60",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-700 flex items-center justify-center shadow-sm">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2 L22 8.5 L22 15.5 L12 22 L2 15.5 L2 8.5 Z" fill="url(#luma-grad)" />
            <defs>
              <linearGradient id="luma-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )
    },
    { 
      name: "Mistral AI", 
      category: "Foundation Models", 
      stage: "Series B", 
      amount: "$60M", 
      date: "Mar 2024", 
      role: "Lead Investor", 
      cardBg: "bg-gradient-to-br from-slate-950 via-[#3F1B0B] to-slate-950 border-orange-950/60",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-orange-950 border border-orange-700 flex items-center justify-center shadow-sm">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="5" width="4" height="14" fill="#F97316" />
            <rect x="8" y="9" width="4" height="10" fill="#EF4444" />
            <rect x="14" y="9" width="4" height="10" fill="#EF4444" />
            <rect x="18" y="5" width="4" height="14" fill="#F97316" />
          </svg>
        </div>
      )
    },
    { 
      name: "Perplexity", 
      category: "AI Search", 
      stage: "Series D", 
      amount: "$73.6M", 
      date: "Jan 2024", 
      role: "Co-led", 
      cardBg: "bg-gradient-to-br from-slate-950 via-[#1E1B4B] to-slate-950 border-indigo-950/60",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-indigo-950 border border-indigo-700 flex items-center justify-center shadow-sm">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2.5" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/>
          </svg>
        </div>
      )
    },
    { 
      name: "Clarity", 
      category: "AI Platform", 
      stage: "Series A", 
      amount: "$15M", 
      date: "Jan 2024", 
      role: "Lead Investor", 
      cardBg: "bg-gradient-to-br from-slate-950 via-[#022C22] to-slate-950 border-emerald-950/60",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-700 flex items-center justify-center shadow-sm">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2 A10 10 0 0 0 2 12 A10 10 0 0 0 12 22 A10 10 0 0 0 22 12" stroke="#2563EB" strokeWidth="3" fill="none" />
            <path d="M12 7 L12 17 M7 12 L17 12" stroke="#2563EB" strokeWidth="3" />
          </svg>
        </div>
      )
    }
  ];

  const extraInvestments = [
    { 
      name: "Cognition", 
      category: "AI Software", 
      stage: "Series A", 
      amount: "$21M", 
      date: "Dec 2023", 
      role: "Lead Investor", 
      cardBg: "bg-gradient-to-br from-slate-950 via-[#1E3A8A] to-slate-950 border-blue-950/60",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-700 flex items-center justify-center shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2.5" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 3" />
          </svg>
        </div>
      )
    },
    { 
      name: "Scale AI", 
      category: "AI Data", 
      stage: "Series E", 
      amount: "$120M", 
      date: "Nov 2023", 
      role: "Co-led", 
      cardBg: "bg-gradient-to-br from-slate-950 via-[#581C87] to-slate-950 border-purple-950/60",
      logo: (
        <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-700 flex items-center justify-center shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C084FC" strokeWidth="2.5" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <circle cx="12" cy="12" r="3" fill="#C084FC" />
          </svg>
        </div>
      )
    }
  ];

  // Ref for horizontal scroll container
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.6;
      sliderRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      {/* Main content offset by sidebar */}
      <div className="lg:pl-[200px] pt-[56px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="px-4 md:px-8 lg:px-10 py-8 space-y-8 max-w-[1400px] mx-auto font-sans">
          
          {/* Breadcrumbs & Profile Header Card */}
          <div className="space-y-4">
            {/* Breadcrumb path */}
            <div className="flex items-center space-x-2 text-[11px] font-bold text-[#717171] select-none uppercase tracking-wider">
              <Link href="/" className="hover:text-[#FF385C]">Home</Link>
              <span>&gt;</span>
              <Link href="/investors" className="hover:text-[#FF385C]">Investors</Link>
              <span>&gt;</span>
              <span className="text-[#222222]">Sequoia Capital</span>
            </div>

            {/* Profile Overview Card */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                
                {/* Left Column: Logo & Metadata */}
                <div className="lg:col-span-2 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                  {/* Sequoia Tree Logo (Pixel Perfect Cutouts Match to Image) */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-[#EBECEF] flex items-center justify-center shrink-0 shadow-sm p-3">
                    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Green square background */}
                      <rect x="15" y="15" width="70" height="70" rx="10" fill="#008B57" />
                      {/* White diagonal cut-out trunk line */}
                      <line x1="15" y1="85" x2="85" y2="15" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                      {/* Vertical white lines on the left side */}
                      <line x1="32.5" y1="15" x2="32.5" y2="67.5" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                      <line x1="50" y1="15" x2="50" y2="50" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                      <line x1="67.5" y1="15" x2="67.5" y2="32.5" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                      {/* Horizontal white lines on the right side */}
                      <line x1="32.5" y1="67.5" x2="85" y2="67.5" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                      <line x1="50" y1="50" x2="85" y2="50" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                      <line x1="67.5" y1="32.5" x2="85" y2="32.5" stroke="white" strokeWidth="5.2" strokeLinecap="square" />
                    </svg>
                  </div>

                  {/* Core metadata text */}
                  <div className="space-y-3.5 flex-grow min-w-0">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
                        <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#222222] tracking-tight">Sequoia Capital</h1>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FF385C] text-white animate-pulse" title="Verified Investor">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider scale-95">
                          Verified Investor
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#717171] mt-1 italic">Backing the daring from idea to iconic.</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-bold text-[#717171]">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        Menlo Park, California, USA
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75" />
                        </svg>
                        Founded in 1972
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 select-none">
                      {["VC", "Growth Equity", "Private Equity"].map((tag) => (
                        <span key={tag} className="bg-slate-50 border border-slate-200 text-[#222222] text-[10px] font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-center sm:justify-start gap-3 pt-1">
                      <button
                        onClick={() => setFollowed(!followed)}
                        className={`px-5 py-2.5 rounded-xl font-extrabold text-xs transition-all shadow-md active:scale-95 cursor-pointer flex items-center gap-2 ${
                          followed
                            ? "bg-slate-900 text-white shadow-slate-900/10"
                            : "bg-[#FF385C] hover:bg-[#E31C5F] text-white shadow-[#FF385C]/15"
                        }`}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          {followed ? (
                            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1.17 14.414l-3.535-3.536 1.414-1.414 2.121 2.121 4.95-4.95 1.414 1.414-6.364 6.365z" />
                          ) : (
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
                          )}
                        </svg>
                        <span>{followed ? "Following" : "Follow Investor"}</span>
                      </button>
                      <button
                        onClick={() => setSaved(!saved)}
                        className={`p-2.5 rounded-xl border transition-all active:scale-95 cursor-pointer flex items-center justify-center ${
                          saved
                            ? "bg-amber-50 text-amber-500 border-amber-300"
                            : "bg-white text-[#717171] border-[#E2E8F0] hover:bg-slate-50"
                        }`}
                        title="Bookmark Investor"
                      >
                        <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Key People - Horizontal Row matching Mockup */}
                <div className="space-y-4 border-t lg:border-t-0 lg:border-l border-[#F0F0F0] pt-6 lg:pt-0 lg:pl-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#717171]">Key people</h3>
                    <div className="flex space-x-1">
                      <button 
                        onClick={() => setShowAllTeam(true)}
                        className="w-6 h-6 rounded-full border border-[#EBECEF] hover:bg-slate-50 flex items-center justify-center text-xs font-bold text-[#717171] transition-all cursor-pointer"
                      >
                        &gt;
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 overflow-x-auto no-scrollbar py-2">
                    {keyPeople.map((person) => (
                      <div key={person.name} className="flex flex-col items-center text-center space-y-1.5 shrink-0 w-[72px]">
                        <img 
                          src={person.avatar} 
                          alt={person.name} 
                          className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm"
                        />
                        <div className="min-w-0 w-full">
                          <p className="text-[10px] font-extrabold text-[#222222] truncate leading-tight">{person.name.split(' ')[0]}</p>
                          <p className="text-[8px] font-bold text-[#717171] truncate leading-tight mt-0.5">{person.role.split(' ')[0]}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div 
                    onClick={() => setShowAllTeam(true)}
                    className="pt-2 border-t border-[#F0F0F0] flex justify-between items-center text-[10px] font-extrabold text-[#FF385C] hover:underline cursor-pointer select-none"
                  >
                    <span>View all team members &rarr;</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Stats Bar (Single Horizontal Card as per Mockup) */}
          <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6 lg:gap-y-0 lg:divide-x lg:divide-slate-100">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col justify-between pl-4 pr-2 space-y-2 first:pl-2">
                  <div className="flex items-center space-x-2.5">
                    <div className={`p-1.5 rounded-lg ${stat.color} ${stat.bg} shrink-0`}>
                      {stat.icon}
                    </div>
                    <span className={`text-base sm:text-lg font-extrabold ${stat.color} tracking-tight`}>
                      {stat.value}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-[#222222] leading-tight">{stat.label}</p>
                    <p className="text-[10px] font-semibold text-[#717171] leading-none">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Thesis & Concentration Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            
            {/* Investment Thesis (Left 2/3) */}
            <div className="lg:col-span-2 bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)] flex flex-col justify-between space-y-6">
              <div>
                {/* Beautiful large inverted quotation marks matching image */}
                <div className="flex items-start space-x-4 border-b border-[#F0F0F0] pb-4">
                  <span className="text-[52px] leading-[0.6] text-rose-300 font-serif select-none font-bold align-top">
                    “
                  </span>
                  <h2 className="text-lg font-bold text-[#222222] tracking-tight pt-1">Investment Thesis</h2>
                </div>

                <div className="mt-4">
                  <p className="text-[13.5px] text-[#4A5568] leading-relaxed font-medium">
                    Sequoia partners with visionary founders building category-defining companies. Our focus is on technology and innovation that creates long-term impact and shapes the future.
                  </p>
                </div>
              </div>

              {/* Focus areas comes before the stages */}
              <div className="space-y-5 pt-4 border-t border-[#F0F0F0]">
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">Focus Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: "AI Agents", color: "bg-slate-50 border-slate-200 text-[#222222]", icon: (
                        <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )},
                      { name: "AI Infrastructure", color: "bg-slate-50 border-slate-200 text-[#222222]", icon: (
                        <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                        </svg>
                      )},
                      { name: "Developer Tools", color: "bg-slate-50 border-slate-200 text-[#222222]", icon: (
                        <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.07c.19-.03.38-.08.58-.15m-5.83-.5c-.15-.19-.28-.4-.38-.62a3.75 3.75 0 010-3.75c.1-.22.23-.43.38-.62M15 3.75a3.75 3.75 0 00-3.75 3.75c0 .59.14 1.15.39 1.65M15 3.75v5.25" />
                        </svg>
                      )},
                      { name: "Healthcare AI", color: "bg-slate-50 border-slate-200 text-[#222222]", icon: (
                        <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9h18M3 12h18" />
                        </svg>
                      )},
                      { name: "Security AI", color: "bg-slate-50 border-slate-200 text-[#222222]", icon: (
                        <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="4" />
                        </svg>
                      )}
                    ].map((area) => (
                      <span key={area.name} className={`border text-[11px] font-extrabold px-3.5 py-1.5 rounded-full flex items-center gap-2 select-none ${area.color}`}>
                        {area.icon}
                        {area.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">Preferred Stages</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Seed", "Series A", "Series B", "Growth"].map((stage) => (
                      <span key={stage} className="bg-white border border-slate-200 text-[#222222] text-[11px] font-extrabold px-4 py-2 rounded-xl shadow-2xs">
                        {stage}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio Concentration (Right 1/3) - Redesigned: Graph UP, Legend BELOW */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)] flex flex-col justify-between space-y-6">
              <div className="flex items-center space-x-3 border-b border-[#F0F0F0] pb-4">
                <h2 className="text-base font-extrabold text-[#222222] tracking-tight">Portfolio Concentration</h2>
              </div>

              {/* Stacked Vertical: Circle graph at top, legend below */}
              <div className="flex flex-col items-center space-y-6 w-full py-2">
                {/* SVG Donut Graph (Empty center, centered) */}
                <div className="relative w-36 h-36 shrink-0 flex-none mx-auto">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3.2" />
                    
                    {/* Segment 1: AI Infrastructure (35%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#E11D48" strokeWidth="3.2" strokeDasharray="35 65" strokeDashoffset="0" />
                    
                    {/* Segment 2: AI Agents (22%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#3B82F6" strokeWidth="3.2" strokeDasharray="22 78" strokeDashoffset="-35" />
                    
                    {/* Segment 3: AI Coding (18%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#8B5CF6" strokeWidth="3.2" strokeDasharray="18 82" strokeDashoffset="-57" />
                    
                    {/* Segment 4: Healthcare AI (15%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#A78BFA" strokeWidth="3.2" strokeDasharray="15 85" strokeDashoffset="-75" />
                    
                    {/* Segment 5: Other (10%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#FCA5A5" strokeWidth="3.2" strokeDasharray="10 90" strokeDashoffset="-90" />
                  </svg>
                </div>

                {/* Donut Legend - Below Graph, formatted cleanly */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 w-full max-w-[280px] mx-auto text-left pt-2">
                  {[
                    { label: "AI Infrastructure", pct: "35%", color: "bg-[#E11D48]" },
                    { label: "AI Agents", pct: "22%", color: "bg-[#3B82F6]" },
                    { label: "AI Coding", pct: "18%", color: "bg-[#8B5CF6]" },
                    { label: "Healthcare AI", pct: "15%", color: "bg-[#A78BFA]" },
                    { label: "Other", pct: "10%", color: "bg-[#FCA5A5]" }
                  ].map((legend) => (
                    <div key={legend.label} className="flex flex-col space-y-0.5 text-xs text-[#222222]">
                      <div className="flex items-center space-x-1.5">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${legend.color}`} />
                        <span className="text-sm font-extrabold text-slate-800">{legend.pct}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium pl-3.5 leading-tight">{legend.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Recent Investments Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-[3px] h-[13px] bg-[#FF385C] rounded-full shrink-0" />
                <h2 className="text-base font-extrabold text-[#222222] tracking-tight">Recent Investments</h2>
              </div>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setShowAllInvestments(!showAllInvestments)}
                  className="text-xs font-bold text-[#FF385C] hover:underline cursor-pointer"
                >
                  {showAllInvestments ? "Show fewer investments" : "View all investments \u2192"}
                </button>
                <div className="flex space-x-1.5">
                  <button 
                    onClick={() => scrollSlider('left')}
                    className="w-7 h-7 rounded-full border border-[#EBECEF] bg-white flex items-center justify-center text-xs font-bold text-[#717171] hover:bg-slate-50 transition-all shadow-xs cursor-pointer"
                  >
                    &larr;
                  </button>
                  <button 
                    onClick={() => scrollSlider('right')}
                    className="w-7 h-7 rounded-full border border-[#EBECEF] bg-white flex items-center justify-center text-xs font-bold text-[#717171] hover:bg-slate-50 transition-all shadow-xs cursor-pointer"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>

            {/* Slider cards list (Dark High-Contrast Premium Mockup Design) */}
            <div 
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {(showAllInvestments ? [...recentInvestments, ...extraInvestments] : recentInvestments).map((invest) => (
                <div 
                  key={invest.name} 
                  className={`${invest.cardBg} rounded-[24px] p-5 shadow-lg border hover:scale-[1.01] transition-all flex flex-col justify-between space-y-4 w-[240px] sm:w-[260px] shrink-0 select-none group`}
                  style={{ scrollSnapAlign: "start" }}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      {invest.logo}
                      <span className="bg-white/10 border border-white/10 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                        {invest.stage}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-extrabold text-white group-hover:text-[#FF385C] transition-colors">{invest.name}</h4>
                      <p className="text-[10px] font-semibold text-white/60 mt-0.5">{invest.category}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/15 flex justify-between items-end">
                    <div>
                      <p className="text-[9px] font-extrabold text-white/40 uppercase tracking-wider leading-none">Funding</p>
                      <p className="text-sm font-extrabold text-white mt-1">{invest.amount}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-[#FF385C] bg-[#FFF0F2] px-1.5 py-0.5 rounded-md uppercase tracking-wider inline-block">
                        {invest.role}
                      </p>
                      <p className="text-[10px] font-semibold text-white/50 mt-1">{invest.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Triad Metric Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Investment Velocity (Clean List Layout matching mockup) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Investment Velocity</h3>
              </div>
              <div className="space-y-3.5">
                {[
                  { year: "2022", count: 14 },
                  { year: "2023", count: 21 },
                  { year: "2024", count: 36 },
                  { year: "2025", count: 48 },
                  { year: "2026", count: 31, isYtd: true }
                ].map((row) => (
                  <div key={row.year} className="flex justify-between items-center py-1.5 border-b border-slate-50 last:border-0 last:pb-0">
                    <span className="text-xs font-extrabold text-[#717171]">{row.year}</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-xs font-extrabold text-[#222222]">{row.count}</span>
                      <span className="text-[10px] font-semibold text-[#717171]">
                        {row.isYtd ? "Deals YTD" : "AI Deals"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Capital Flow (Clean lists, headings "Increasing Capital" / "Decreasing Capital") */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L17.5 12M21 7.5H7.5" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Capital Flow</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                {/* Increasing */}
                <div className="space-y-3">
                  <h4 className="text-[11px] font-extrabold text-[#222222] tracking-tight">
                    Increasing Capital
                  </h4>
                  {["AI Agents", "AI Coding", "AI Infrastructure"].map((tag) => (
                    <div key={tag} className="flex items-center space-x-2 text-xs font-extrabold text-emerald-600">
                      <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                      <span className="truncate text-slate-700">{tag}</span>
                    </div>
                  ))}
                </div>

                {/* Decreasing */}
                <div className="space-y-3">
                  <h4 className="text-[11px] font-extrabold text-[#222222] tracking-tight">
                    Decreasing Capital
                  </h4>
                  {["Enterprise AI", "Traditional SaaS", "Consumer Apps"].map((tag) => (
                    <div key={tag} className="flex items-center space-x-2 text-xs font-extrabold text-red-500">
                      <svg className="w-3.5 h-3.5 text-red-500/80 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" />
                      </svg>
                      <span className="truncate text-slate-700">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Evolution (Vertical list connected in vertical line chain, matching exact attached image dot colors) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <div className="p-1.5 bg-rose-50 rounded-lg text-[#FF385C] shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="4" y="14" width="3" height="6" rx="1" />
                    <rect x="10" y="9" width="3" height="11" rx="1" />
                    <rect x="16" y="4" width="3" height="16" rx="1" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Stage Evolution</h3>
              </div>
              
              <div className="relative pl-8 space-y-6 pt-2">
                {/* Vertical solid chain line connecting dots */}
                <div className="absolute left-[11px] top-2 bottom-2 w-[1px] bg-slate-200"></div>
                
                {[
                  { year: "2021", focus: "Seed Heavy", dotColor: "bg-[#FF385C]" },
                  { year: "2022", focus: "Seed + Series A", dotColor: "bg-[#F97316]" },
                  { year: "2023", focus: "Series A Focus", dotColor: "bg-[#1E3A8A]" },
                  { year: "2024", focus: "Series A + Growth", dotColor: "bg-[#3B82F6]" },
                  { year: "2025", focus: "Growth Equity Expansion", dotColor: "bg-[#FF385C]" }
                ].map((item) => (
                  <div key={item.year} className="flex items-center space-x-6 relative">
                    {/* Circle Dot positioned on line */}
                    <span className={`absolute left-[-24px] w-2 h-2 rounded-full ${item.dotColor} z-10`} />
                    <span className="text-sm text-slate-800 font-bold w-12">{item.year}</span>
                    <span className="text-sm font-semibold text-slate-600 truncate">{item.focus}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Winners & Follow-on Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Portfolio Winners (Capsule buttons with SVGs and names below) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-5">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Portfolio Winners</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-2.5">Notable Winners</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 select-none">
                    {[
                      { 
                        name: "Anthropic", 
                        logo: (
                          <div className="h-6 flex items-center justify-center">
                            <span className="text-[9px] font-sans font-black text-black tracking-wider leading-none">ANTHROPIC</span>
                          </div>
                        )
                      },
                      { 
                        name: "Cursor", 
                        logo: (
                          <div className="h-6 flex items-center justify-center space-x-1.5">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12 2 L22 8 L22 16 L12 22 L2 16 L2 8 Z" fill="#000" />
                              <path d="M12 6 L18 10 L18 14 L12 10 L6 14 L6 10 Z" fill="#fff" />
                            </svg>
                            <span className="text-[8px] font-black text-black">CURSOR</span>
                          </div>
                        )
                      },
                      { 
                        name: "Harvey", 
                        logo: (
                          <div className="h-6 flex items-center justify-center">
                            <span className="text-[11px] font-serif font-black text-[#1A1A1A]">Harvey</span>
                          </div>
                        )
                      },
                      { 
                        name: "Perplexity", 
                        logo: (
                          <div className="h-6 flex items-center justify-center space-x-1">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-teal-600">
                              <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/>
                            </svg>
                            <span className="text-[8px] font-bold text-teal-950 lowercase">perplexity</span>
                          </div>
                        )
                      },
                      { 
                        name: "Databricks", 
                        logo: (
                          <div className="h-6 flex items-center justify-center space-x-1">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FF5A5F" strokeWidth="2.5">
                              <path d="M12 3 L21 8 L21 16 L12 21 L3 16 L3 8 Z"/>
                              <path d="M12 9 L17 12 L17 14 L12 11 L7 14 L7 12 Z" fill="#FF5A5F"/>
                            </svg>
                            <span className="text-[8px] font-bold text-rose-500 lowercase tracking-tight">databricks</span>
                          </div>
                        )
                      },
                      { 
                        name: "Stripe", 
                        logo: (
                          <div className="h-6 flex items-center justify-center">
                            <span className="text-[11px] font-sans font-black text-[#635BFF] italic tracking-tight">stripe</span>
                          </div>
                        )
                      }
                    ].map((brand) => (
                      <div key={brand.name} className="flex flex-col items-center justify-center p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-center h-[52px]">
                        {brand.logo}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-2.5">Outcome Breakdown</h4>
                  <div className="grid grid-cols-4 gap-3 text-center">
                    {[
                      { val: 18, label: "Unicorns", bg: "bg-pink-50 text-pink-700 border-pink-100" },
                      { val: 6, label: "IPOs", bg: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                      { val: 24, label: "Acquisitions", bg: "bg-blue-50 text-blue-700 border-blue-100" },
                      { val: 85, label: "Active Companies", bg: "bg-slate-50 text-slate-700 border-slate-100" }
                    ].map((outcome) => (
                      <div key={outcome.label} className={`p-2.5 rounded-xl border ${outcome.bg}`}>
                        <p className="text-sm sm:text-base font-extrabold tracking-tight">{outcome.val}</p>
                        <p className="text-[8px] font-bold uppercase tracking-wider mt-0.5 leading-tight">{outcome.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Follow-On Strength (Aligned content strictly to the top, fixed padding/margins) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] pt-5 pb-8 px-6 lg:pt-5 lg:pb-12 lg:px-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col justify-start space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Follow-On Strength</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
                {[
                  { value: "82%", desc: "Raised Next Round", color: "text-[#10B981]" },
                  { value: "14", desc: "Months Average Time", color: "text-[#3B82F6]" },
                  { value: "3.8x", desc: "Median Funding Growth", color: "text-[#FF385C]" },
                  { value: "68%", desc: "Raised Series B+", color: "text-[#10B981]" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-3.5 rounded-[18px] text-center space-y-1">
                    <p className={`text-base sm:text-lg font-extrabold tracking-tight ${card.color}`}>{card.value}</p>
                    <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Network & Co-investors Grid - Smaller heights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Network Strength */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-2.5">
                <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l-3.197-2.132A3.051 3.051 0 0012 15.75c-.643 0-1.242-.2-1.74-.54l-3.197 2.132m12.637-6.396a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l-3.197-2.132A3.051 3.051 0 0012 8.25c-.643 0-1.242-.2-1.74-.54L7.063 9.842m0 0a9.094 9.094 0 01-3.741-.479 3 3 0 014.682-2.72m.94 3.198l3.196-2.132M12 12v6m0-6V6" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Network Strength</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center pt-0.5">
                {[
                  { 
                    name: "Most Connected Founder", 
                    icon: (
                      <div className="w-9 h-9 rounded-full border border-emerald-200 bg-emerald-50/50 flex items-center justify-center mx-auto text-emerald-700">
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="9" cy="9" r="4"/>
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        </svg>
                      </div>
                    )
                  },
                  { 
                    name: "Most Connected Startup", 
                    icon: (
                      <div className="w-9 h-9 rounded-full border border-zinc-300 bg-slate-50 flex items-center justify-center mx-auto text-zinc-700">
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                        </svg>
                      </div>
                    )
                  },
                  { 
                    name: "Most Active Co-Investor", 
                    icon: (
                      <div className="w-9 h-9 rounded-full border border-teal-200 bg-teal-50 flex items-center justify-center mx-auto text-teal-700">
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                        </svg>
                      </div>
                    )
                  },
                  { 
                    name: "Largest Founder Network", 
                    icon: (
                      <div className="w-9 h-9 rounded-full border border-rose-200 bg-rose-50 flex items-center justify-center mx-auto text-[#FF385C]">
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747" />
                        </svg>
                      </div>
                    )
                  },
                  { 
                    name: "Largest AI Community Reach", 
                    icon: (
                      <div className="w-9 h-9 rounded-full border border-slate-300 bg-slate-100 flex items-center justify-center mx-auto text-slate-700">
                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="6" cy="6" r="3" />
                          <circle cx="18" cy="6" r="3" />
                          <circle cx="6" cy="18" r="3" />
                          <circle cx="18" cy="18" r="3" />
                        </svg>
                      </div>
                    )
                  }
                ].map((item) => (
                  <div key={item.name} className="flex flex-col items-center justify-center space-y-1.5 p-1 bg-slate-50/50 border border-slate-100 rounded-xl min-h-[80px]">
                    {item.icon}
                    <p className="text-[8px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Co-Investor Network */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-2.5">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372m-14.75-.372a9.38 9.38 0 002.625-.372m12.125-1.594A18.007 18.007 0 0018.003 12c0-1.268-.13-2.506-.381-3.702m-12.125 7.404a18.007 18.007 0 01-2.623-3.702M12 18.75a6 6 0 100-12 6 6 0 000 12z" />
                    </svg>
                  </div>
                  <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Co-Investor Network</h3>
                </div>
                <span 
                  onClick={() => setShowAllCoInvestors(true)}
                  className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer flex items-center space-x-1"
                >
                  <span>View all co-investors</span>
                  <span>&rarr;</span>
                </span>
              </div>
              <div className="space-y-2 pt-0.5">
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 select-none">
                  {[
                    { 
                      name: "a16z", 
                      logo: (
                        <span className="text-base font-black text-[#FF5A5F] tracking-tighter">al6z</span>
                      )
                    },
                    { 
                      name: "Lightspeed", 
                      logo: (
                        <div className="flex items-center space-x-1">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-500">
                            <path d="M4 20 L12 4 L16 12 L22 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          <span className="text-[8.5px] font-black text-[#111]">Lightspeed</span>
                        </div>
                      )
                    },
                    { 
                      name: "Accel", 
                      logo: (
                        <span className="text-[13px] font-sans font-bold text-[#4B1E51]">Accel</span>
                      )
                    },
                    { 
                      name: "Index", 
                      logo: (
                        <span className="text-[13px] font-sans font-bold text-[#111111]">Index</span>
                      )
                    },
                    { 
                      name: "GC", 
                      logo: (
                        <div className="flex flex-col items-center leading-none text-center">
                          <span className="text-[6.5px] font-black text-[#1A1A1A] uppercase tracking-wider">GENERAL</span>
                          <span className="text-[6.5px] font-black text-indigo-600 uppercase tracking-widest mt-0.5">CATALYST</span>
                        </div>
                      )
                    },
                    { 
                      name: "KP", 
                      logo: (
                        <div className="flex flex-col items-center leading-none text-center">
                          <span className="text-[8px] font-black text-[#111] tracking-widest">KLEINER</span>
                          <span className="text-[8px] font-black text-[#111] tracking-widest mt-0.5">PERKINS</span>
                        </div>
                      )
                    }
                  ].map((vc) => (
                    <div key={vc.name} className="border border-slate-200 py-3 rounded-xl text-center flex flex-col justify-center items-center bg-white shadow-3xs h-[44px]">
                      {vc.logo}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Influence & Exit Intelligence */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* AI Market Influence */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0-17.25a9 9 0 11-9 9m9-9a9 9 0 019 9" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">AI Market Influence</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                {[
                  { value: "18%", desc: "AI Infra Rounds", color: "text-[#FF385C]" },
                  { value: "14%", desc: "AI Agent Funding", color: "text-[#3B82F6]" },
                  { value: "12%", desc: "Dev Tools Funding", color: "text-[#10B981]" },
                  { value: "Top 3", desc: "Most Active Investor", color: "text-[#8B5CF6]" },
                  { value: "#1", desc: "Series A Investor", color: "text-[#F97316]" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-2.5 rounded-2xl flex flex-col justify-between space-y-2">
                    <p className={`text-sm sm:text-base font-extrabold tracking-tight ${card.color}`}>{card.value}</p>
                    <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Exit Intelligence (High visibility grid, Exit Door logo corrected matching attached image) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l3 3m0 0l-3 3m3-3H9" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Exit Intelligence</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center">
                {[
                  { value: "$10B+", desc: "Largest Exit", color: "text-[#3B82F6]" },
                  { value: "Databricks", desc: "Recent IPO", color: "text-[#3B82F6]" },
                  { value: "Stripe", desc: "Acquisition", color: "text-[#3B82F6]" },
                  { value: "6.2 yrs", desc: "Avg Exit Time", color: "text-[#222222]" },
                  { value: "6", desc: "IPOs total", color: "text-[#10B981]" },
                  { value: "24", desc: "Acquisitions", color: "text-[#FF385C]" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-2.5 rounded-2xl flex flex-col justify-between space-y-2 min-w-0">
                    <p className={`text-xs sm:text-[11px] font-extrabold tracking-tight truncate ${card.color}`}>{card.value}</p>
                    <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight truncate">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Research & Related VCs (Card size made compact, header links same as image) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Research & Mentions */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-3">
              <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-2">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75H2.25m15 0H18a2.25 2.25 0 012.25 2.25v13.5A2.25 2.25 0 0118 20.25h-2.25A8.967 8.967 0 0112 18m0 0a8.967 8.967 0 01-6-2.25H2.25m15 0V3.75m-15 16.5V3.75m15 16.5a9 9 0 00-9-9" />
                    </svg>
                  </div>
                  <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Research & Mentions</h3>
                </div>
                <span 
                  onClick={() => setShowAllResearch(!showAllResearch)}
                  className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer flex items-center space-x-1"
                >
                  <span>View all research</span>
                  <span>&rarr;</span>
                </span>
              </div>
              
              <div className="space-y-1.5">
                {[
                  { title: "Top AI Investors 2024", type: "GraphOne Report", date: "May 2024" },
                  { title: "State of AI Funding", type: "GraphOne Analysis", date: "Apr 2024" },
                  { title: "Sequoia's AI Thesis Deep Dive", type: "GraphOne Research", date: "Mar 2024" }
                ].map((art) => (
                  <div key={art.title} className="flex justify-between items-center py-1.5 px-3 hover:bg-slate-50 border border-transparent rounded-xl transition-all cursor-pointer group">
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="p-1.5 bg-[#FFF0F2] text-[#FF385C] rounded-lg shrink-0">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex items-baseline space-x-2">
                        <p className="text-xs font-extrabold text-[#222222] group-hover:text-[#FF385C] transition-colors truncate">{art.title}</p>
                        <span className="text-[10px] text-[#717171] font-semibold shrink-0">•</span>
                        <p className="text-[10px] font-semibold text-[#717171] truncate">{art.type}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-[#717171] pl-2 shrink-0">{art.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Investors */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-3">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-2.5">
                <div className="p-1.5 bg-[#FFF0F2] rounded-lg text-[#FF385C] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72M15 8.25a3 3 0 11-6 0 3 3 0 016 0zm-3 9a9 9 0 00-9 9h18a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <h3 className="text-xs font-extrabold text-[#222222] uppercase tracking-wider">Related Investors</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {[
                  { 
                    name: "a16z", 
                    fullName: "Andreessen Horowitz", 
                    logo: (
                      <span className="text-base font-black text-[#FF5A5F] tracking-tighter">al6z</span>
                    )
                  },
                  { 
                    name: "Accel", 
                    fullName: "Accel Partners", 
                    logo: (
                      <span className="text-sm font-sans font-bold text-[#4B1E51]">Accel</span>
                    )
                  },
                  { 
                    name: "Lightspeed", 
                    fullName: "Lightspeed Venture Partners", 
                    logo: (
                      <div className="flex items-center space-x-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-500">
                          <path d="M4 20 L12 4 L16 12 L22 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                        <span className="text-[8.5px] font-black text-[#111]">Lightspeed</span>
                      </div>
                    )
                  },
                  { 
                    name: "Kleiner Perkins", 
                    fullName: "Kleiner Perkins", 
                    logo: (
                      <div className="flex flex-col items-center leading-none text-center">
                        <span className="text-[7.5px] font-black text-[#111] tracking-widest">KLEINER</span>
                        <span className="text-[7.5px] font-black text-[#111] tracking-widest mt-0.5">PERKINS</span>
                      </div>
                    )
                  }
                ].map((rel) => (
                  <div key={rel.name} className="flex items-center space-x-3 p-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all cursor-pointer group h-[48px] overflow-hidden">
                    <div className="w-10 h-7 rounded-lg border border-slate-200 flex items-center justify-center shrink-0 select-none shadow-3xs overflow-hidden bg-white">
                      {rel.logo}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#222222] truncate group-hover:text-[#FF385C] transition-colors">{rel.name}</p>
                      <p className="text-[9px] font-semibold text-[#717171] truncate">{rel.fullName}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ── Key People Overlay Modal ── */}
      {showAllTeam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
          <div className="bg-white rounded-[24px] max-w-md w-full p-6 shadow-2xl space-y-6 relative border border-[#EBECEF]">
            <button 
              onClick={() => setShowAllTeam(false)} 
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-[#F7F7F7] hover:bg-[#EBEBEB] flex items-center justify-center text-slate-500 hover:text-slate-700 font-extrabold text-sm transition-all cursor-pointer"
            >
              &times;
            </button>
            <div className="border-b border-[#F0F0F0] pb-3">
              <h3 className="text-sm font-extrabold text-[#222222] uppercase tracking-wider">Sequoia Capital Team</h3>
            </div>
            <div className="grid grid-cols-1 gap-4 max-h-[300px] overflow-y-auto pr-1">
              {[...keyPeople, ...extraTeam].map((person) => (
                <div key={person.name} className="flex items-center space-x-3.5 p-2 bg-slate-50 border border-slate-100 rounded-xl">
                  <img src={person.avatar} alt={person.name} className="w-11 h-11 rounded-full object-cover border border-slate-200"/>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#222222]">{person.name}</p>
                    <p className="text-[10px] font-semibold text-[#717171] mt-0.5">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Co-Investor Network Overlay Modal ── */}
      {showAllCoInvestors && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
          <div className="bg-white rounded-[24px] max-w-md w-full p-6 shadow-2xl space-y-6 relative border border-[#EBECEF]">
            <button 
              onClick={() => setShowAllCoInvestors(false)} 
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-[#F7F7F7] hover:bg-[#EBEBEB] flex items-center justify-center text-slate-500 hover:text-slate-700 font-extrabold text-sm transition-all cursor-pointer"
            >
              &times;
            </button>
            <div className="border-b border-[#F0F0F0] pb-3">
              <h3 className="text-sm font-extrabold text-[#222222] uppercase tracking-wider">Co-Investor Network</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-1">
              {[
                { name: "a16z", details: "Andreessen Horowitz" },
                { name: "Lightspeed", details: "Lightspeed Venture Partners" },
                { name: "Accel Partners", details: "Accel Partners" },
                { name: "Index Ventures", details: "Index Ventures" },
                { name: "General Catalyst", details: "General Catalyst" },
                { name: "Kleiner Perkins", details: "Kleiner Perkins" },
                { name: "Founders Fund", details: "Founders Fund" },
                { name: "Bessemer", details: "Bessemer Venture Partners" }
              ].map((vc) => (
                <div key={vc.name} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-center">
                  <p className="text-xs font-extrabold text-[#222222]">{vc.name}</p>
                  <p className="text-[9px] font-semibold text-[#717171] mt-0.5">{vc.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer plClassName="lg:pl-[200px]" />
    </div>
  );
}
