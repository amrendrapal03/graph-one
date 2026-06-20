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

  // Recent Investments Data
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
        <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white font-extrabold text-lg select-none shadow-sm">
          H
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
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" fill="#22D3EE"/>
            <path d="M10 10h4v4h-4z" fill="#3B82F6"/>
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
            <path d="M4 18h3v-8l5 4 5-4v8h3V6h-3l-5 4-5-4H4v12z" fill="#F97316"/>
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
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#0D9488" strokeWidth="3" strokeLinecap="round"/>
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
            <circle cx="12" cy="12" r="9" stroke="#3B82F6" strokeWidth="2.5" fill="none"/>
            <path d="M9 12l2 2 4-4" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
        <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-700 flex items-center justify-center text-white font-extrabold text-sm shadow-sm select-none">
          C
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
        <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-700 flex items-center justify-center text-white font-extrabold text-sm shadow-sm select-none">
          S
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
                  {/* Sequoia Tree Logo (Pixel Perfect Match to Image) */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-[#EBECEF] flex items-center justify-center shrink-0 shadow-sm p-3">
                    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Vertical stem */}
                      <rect x="47" y="15" width="6" height="70" rx="3" fill="#008B57" />
                      {/* Right side diagonal branches */}
                      <path d="M53 72 L80 45 L76 37 L53 56 Z" fill="#008B57" />
                      <path d="M53 52 L80 25 L76 17 L53 36 Z" fill="#008B57" />
                      <path d="M53 32 L80 5 L76 -3 L53 16 Z" fill="#008B57" />
                      {/* Left side diagonal branches */}
                      <path d="M47 72 L20 45 L24 37 L47 56 Z" fill="#008B57" />
                      <path d="M47 52 L20 25 L24 17 L47 36 Z" fill="#008B57" />
                      <path d="M47 32 L20 5 L24 -3 L47 16 Z" fill="#008B57" />
                    </svg>
                  </div>

                  {/* Core metadata text */}
                  <div className="space-y-3.5 flex-grow min-w-0">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
                        <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#1A1A1A] tracking-tight">Sequoia Capital</h1>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FF385C] text-white" title="Verified Investor">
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
                        <span key={tag} className="bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider">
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
                    <p className="text-xs font-bold text-[#1A1A1A] leading-tight">{stat.label}</p>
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
                <div className="flex items-center space-x-3 border-b border-[#F0F0F0] pb-4">
                  <div className="text-[#FF385C] font-serif text-3xl leading-none select-none font-bold">
                    “
                  </div>
                  <h2 className="text-base font-extrabold text-[#1A1A1A] tracking-tight">Investment Thesis</h2>
                </div>

                <div className="mt-4">
                  <p className="text-[13.5px] text-[#4A5568] leading-relaxed font-medium">
                    Sequoia partners with visionary founders building category-defining companies. Our focus is on technology and innovation that creates long-term impact and shapes the future. We look for teams utilizing artificial intelligence to fundamentally rewrite existing systems and build developer tools, security layers, or autonomous software agents.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F0F0F0]">
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">Preferred Stages</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Seed", "Series A", "Series B", "Growth"].map((stage) => (
                      <span key={stage} className="bg-slate-50 border border-slate-200 text-[#484848] text-[11px] font-bold px-3.5 py-1.5 rounded-xl">
                        {stage}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">Focus Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: "AI Agents", color: "bg-orange-50 border-orange-200 text-orange-700" },
                      { name: "AI Infrastructure", color: "bg-red-50 border-red-200 text-red-700" },
                      { name: "Developer Tools", color: "bg-blue-50 border-blue-200 text-blue-700" },
                      { name: "Healthcare AI", color: "bg-purple-50 border-purple-200 text-purple-700" },
                      { name: "Security AI", color: "bg-teal-50 border-teal-200 text-teal-700" }
                    ].map((area) => (
                      <span key={area.name} className={`border text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 select-none ${area.color}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                        {area.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio Concentration (Right 1/3) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)] flex flex-col justify-between space-y-6">
              <div className="flex items-center space-x-3 border-b border-[#F0F0F0] pb-4">
                <div className="p-2 bg-[#FFF0F2] rounded-xl text-[#FF385C]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21a7.5 7.5 0 00-7.5-7.5v7.5z" />
                  </svg>
                </div>
                <h2 className="text-base font-extrabold text-[#1A1A1A] tracking-tight">Portfolio Concentration</h2>
              </div>

              {/* Custom SVG Donut Chart (Perfect Fit, No Overflow) */}
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-6 w-full">
                <div className="relative w-28 h-28 shrink-0 flex-none mx-auto sm:mx-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                    
                    {/* Segment 1: AI Infrastructure (35%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#FF385C" strokeWidth="3" strokeDasharray="35 65" strokeDashoffset="0" />
                    
                    {/* Segment 2: AI Agents (22%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#3B82F6" strokeWidth="3" strokeDasharray="22 78" strokeDashoffset="-35" />
                    
                    {/* Segment 3: AI Coding (18%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10B981" strokeWidth="3" strokeDasharray="18 82" strokeDashoffset="-57" />
                    
                    {/* Segment 4: Healthcare AI (15%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#8B5CF6" strokeWidth="3" strokeDasharray="15 85" strokeDashoffset="-75" />
                    
                    {/* Segment 5: Other (10%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EC4899" strokeWidth="3" strokeDasharray="10 90" strokeDashoffset="-90" />
                  </svg>
                  {/* Center total */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center select-none">
                    <span className="text-base font-extrabold text-[#1A1A1A] leading-none">80%+</span>
                    <span className="text-[8px] font-bold text-[#717171] uppercase tracking-wider mt-0.5">AI focus</span>
                  </div>
                </div>

                {/* Donut Legend */}
                <div className="space-y-2 w-full min-w-0 flex-1">
                  {[
                    { label: "AI Infrastructure", pct: "35%", color: "bg-[#FF385C]" },
                    { label: "AI Agents", pct: "22%", color: "bg-[#3B82F6]" },
                    { label: "AI Coding", pct: "18%", color: "bg-[#10B981]" },
                    { label: "Healthcare AI", pct: "15%", color: "bg-[#8B5CF6]" },
                    { label: "Other", pct: "10%", color: "bg-[#EC4899]" }
                  ].map((legend) => (
                    <div key={legend.label} className="flex items-center justify-between text-[11px] font-bold text-[#484848]">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${legend.color}`} />
                        <span className="truncate">{legend.label}</span>
                      </div>
                      <span className="text-[#1A1A1A] font-extrabold pl-1 shrink-0">{legend.pct}</span>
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
                <h2 className="text-base font-extrabold text-[#1A1A1A] tracking-tight">Recent Investments</h2>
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
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Investment Velocity</h3>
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
                      <span className="text-xs font-extrabold text-[#1A1A1A]">{row.count}</span>
                      <span className="text-[10px] font-semibold text-[#717171]">
                        {row.isYtd ? "Deals YTD" : "AI Deals"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Capital Flow (Clean lists) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L17.5 12M21 7.5H7.5" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Capital Flow</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* Increasing */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest flex items-center gap-1 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    Increasing
                  </h4>
                  {["AI Agents", "AI Coding", "AI Infrastructure"].map((tag) => (
                    <div key={tag} className="flex items-center space-x-1.5 text-xs font-extrabold text-emerald-700">
                      <svg className="w-3 h-3 text-emerald-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                      <span className="truncate">{tag}</span>
                    </div>
                  ))}
                </div>

                {/* Decreasing */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-extrabold text-red-600 uppercase tracking-widest flex items-center gap-1 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    Decreasing
                  </h4>
                  {["Enterprise AI", "Traditional SaaS", "Consumer Apps"].map((tag) => (
                    <div key={tag} className="flex items-center space-x-1.5 text-xs font-extrabold text-red-700">
                      <svg className="w-3 h-3 text-red-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" />
                      </svg>
                      <span className="truncate">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Evolution (Vertical list with square dots) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 21v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Stage Evolution</h3>
              </div>
              <div className="space-y-3.5 pl-2">
                {[
                  { year: "2021", focus: "Seed Heavy", dotColor: "bg-[#FF385C]" },
                  { year: "2022", focus: "Seed + Series A", dotColor: "bg-[#F97316]" },
                  { year: "2023", focus: "Series A Focus", dotColor: "bg-[#3B82F6]" },
                  { year: "2024", focus: "Series A + Growth", dotColor: "bg-[#10B981]" },
                  { year: "2025", focus: "Growth Equity Expansion", dotColor: "bg-[#8B5CF6]" }
                ].map((item) => (
                  <div key={item.year} className="flex items-center space-x-4">
                    <span className="text-xs text-[#717171] font-bold w-8">{item.year}</span>
                    <span className={`w-2.5 h-2.5 rounded-none ${item.dotColor} shrink-0 ring-4 ring-slate-50`} />
                    <span className="text-xs font-extrabold text-[#1A1A1A] truncate">{item.focus}</span>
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
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Portfolio Winners</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-2.5">Notable Winners</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 select-none">
                    {[
                      { 
                        name: "Anthropic", 
                        logo: (
                          <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="16" fill="#FBF0E9" />
                            <text x="50" y="65" fill="#E05E3F" fontSize="48" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">A</text>
                          </svg>
                        )
                      },
                      { 
                        name: "Cursor", 
                        logo: (
                          <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="16" fill="#0F172A" />
                            <path d="M30 35 L15 50 L30 65 M70 35 L85 50 L70 65" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )
                      },
                      { 
                        name: "Harvey", 
                        logo: (
                          <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="16" fill="#18181B" />
                            <text x="50" y="65" fill="#FFFFFF" fontSize="48" fontFamily="serif" fontWeight="bold" textAnchor="middle">H</text>
                          </svg>
                        )
                      },
                      { 
                        name: "Perplexity", 
                        logo: (
                          <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="16" fill="#E0F2FE" />
                            <path d="M50 15 v70 M15 50 h70 M25 25 l50 50 M75 25 l-50 50" stroke="#0D9488" strokeWidth="8" strokeLinecap="round"/>
                          </svg>
                        )
                      },
                      { 
                        name: "Databricks", 
                        logo: (
                          <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="16" fill="#FFF2EB" />
                            <path d="M50 20 L80 37 L80 63 L50 80 L20 63 L20 37 Z" fill="none" stroke="#FF5A5F" strokeWidth="8" strokeLinejoin="round"/>
                            <path d="M50 38 L65 47 L65 53 L50 44 L35 53 L35 47 Z" fill="#FF5A5F"/>
                          </svg>
                        )
                      },
                      { 
                        name: "Stripe", 
                        logo: (
                          <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" rx="16" fill="#F3F4F6" />
                            <text x="50" y="68" fill="#635BFF" fontSize="48" fontFamily="sans-serif" fontWeight="black" fontStyle="italic" textAnchor="middle">S</text>
                          </svg>
                        )
                      }
                    ].map((brand) => (
                      <div key={brand.name} className="flex flex-col items-center space-y-1.5 p-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100/80 transition-all text-center">
                        {brand.logo}
                        <span className="text-[9px] font-extrabold text-[#1A1A1A] truncate w-full">{brand.name}</span>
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
                      { val: 85, label: "Active", bg: "bg-slate-50 text-slate-700 border-slate-100" }
                    ].map((outcome) => (
                      <div key={outcome.label} className={`p-2 rounded-xl border ${outcome.bg}`}>
                        <p className="text-sm sm:text-base font-extrabold tracking-tight">{outcome.val}</p>
                        <p className="text-[8px] font-bold uppercase tracking-wider mt-0.5 leading-tight">{outcome.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Follow-On Strength */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Follow-On Strength</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { value: "82%", desc: "Raised Next Round", color: "text-[#10B981]" },
                  { value: "14", desc: "Months Avg Time", color: "text-[#3B82F6]" },
                  { value: "3.8x", desc: "Median Growth", color: "text-[#FF385C]" },
                  { value: "68%", desc: "Series B+ Rate", color: "text-[#8B5CF6]" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-3.5 rounded-[18px] text-center space-y-1">
                    <p className={`text-base sm:text-lg font-extrabold tracking-tight ${card.color}`}>{card.value}</p>
                    <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Network & Co-investors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Network Strength */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Network Strength</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                {[
                  { name: "Most Connected Founder", icon: "👤", value: "High" },
                  { name: "Most Connected Startup", icon: "🏢", value: "Strong" },
                  { name: "Most Active Co-Investor", icon: "🤝", value: "a16z" },
                  { name: "Largest Founder Network", icon: "🌐", value: "Top 5%" },
                  { name: "Largest AI Reach", icon: "📈", value: "Global" }
                ].map((item) => (
                  <div key={item.name} className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col justify-between space-y-2">
                    <span className="text-sm select-none">{item.icon}</span>
                    <div className="space-y-0.5">
                      <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{item.name}</p>
                      <p className="text-xs font-extrabold text-[#1A1A1A] mt-1">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Co-Investor Network (Clean custom brand badges in grid) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-5">
              <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-3">
                <div className="flex items-center space-x-2">
                  <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372" />
                  </svg>
                  <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Co-Investor Network</h3>
                </div>
                <span 
                  onClick={() => setShowAllCoInvestors(true)}
                  className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer"
                >
                  View all co-investors &rarr;
                </span>
              </div>
              <div>
                <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-3">Most Frequent Co-Investors</h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 select-none">
                  {[
                    { 
                      name: "a16z", 
                      logo: (
                        <svg className="w-8 h-6 mx-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <text x="24" y="22" fill="#E05C3E" fontSize="16" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">a16z</text>
                        </svg>
                      ),
                      color: "border-[#F2C0B6] bg-orange-50/20"
                    },
                    { 
                      name: "Lightspeed", 
                      logo: (
                        <svg className="w-8 h-6 mx-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8 24 L24 8 L32 16 L44 8" stroke="#EF4444" strokeWidth="3" strokeLinecap="round"/>
                          <circle cx="44" cy="8" r="3" fill="#EF4444" />
                        </svg>
                      ),
                      color: "border-[#CCCCCC] bg-slate-50"
                    },
                    { 
                      name: "Accel", 
                      logo: (
                        <svg className="w-8 h-6 mx-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <text x="24" y="22" fill="#005B47" fontSize="15" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Accel</text>
                        </svg>
                      ),
                      color: "border-[#99BEB5] bg-emerald-50/20"
                    },
                    { 
                      name: "Index", 
                      logo: (
                        <svg className="w-8 h-6 mx-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <text x="24" y="22" fill="#000000" fontSize="15" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Index</text>
                        </svg>
                      ),
                      color: "border-zinc-300 bg-zinc-50"
                    },
                    { 
                      name: "GC", 
                      logo: (
                        <svg className="w-8 h-6 mx-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <text x="24" y="22" fill="#4F46E5" fontSize="16" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">GC</text>
                        </svg>
                      ),
                      color: "border-indigo-200 bg-indigo-50/20"
                    },
                    { 
                      name: "KP", 
                      logo: (
                        <svg className="w-8 h-6 mx-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <text x="24" y="22" fill="#047857" fontSize="16" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">KP</text>
                        </svg>
                      ),
                      color: "border-emerald-200 bg-emerald-50/20"
                    }
                  ].map((vc) => (
                    <div key={vc.name} className={`border py-2 rounded-xl text-center flex flex-col justify-center items-center ${vc.color} shadow-[0_1px_2px_rgba(0,0,0,0.01)]`}>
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
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">AI Market Influence</h3>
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

            {/* Exit Intelligence (High visibility grid) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4 h-4 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25V9m.97 8.25h1.97m0 0a.75.75 0 100-1.5h-1.97a.75.75 0 100 1.5zM12.75 12h1.97a.75.75 0 000-1.5h-1.97a.75.75 0 000 1.5zM9 18h1.97a.75.75 0 000-1.5H9a.75.75 0 000 1.5zm10.5-6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Exit Intelligence</h3>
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

          {/* Research & Related VCs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Research & Mentions */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-3">
                <div className="flex items-center space-x-2">
                  <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75" />
                  </svg>
                  <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Research & Mentions</h3>
                </div>
                <span 
                  onClick={() => setShowAllResearch(!showAllResearch)}
                  className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer"
                >
                  {showAllResearch ? "Show less research" : "View all research \u2192"}
                </span>
              </div>
              <div className="space-y-4">
                {([
                  { title: "Top AI Investors 2024", type: "GraphOne Report", date: "May 2024" },
                  { title: "State of AI Funding", type: "GraphOne Analysis", date: "Apr 2024" },
                  { title: "Sequoia's AI Thesis Deep Dive", type: "GraphOne Research", date: "Mar 2024" }
                ].concat(showAllResearch ? [{ title: "AI Ecosystem Blueprint", type: "GraphOne Whitepaper", date: "Jan 2024" }] : [])).map((art) => (
                  <div key={art.title} className="flex justify-between items-center p-3 hover:bg-slate-50 border border-transparent hover:border-[#EBECEF] rounded-2xl transition-all cursor-pointer group">
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="p-2 bg-[#FFF0F2] text-[#FF385C] rounded-xl shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-[#1A1A1A] group-hover:text-[#FF385C] transition-colors truncate">{art.title}</p>
                        <p className="text-[10px] font-semibold text-[#717171] mt-0.5 truncate">{art.type}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-[#717171] pl-2 shrink-0">{art.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Investors (Clean visual brand badges in related box) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72A9.094 9.094 0 0021.75 18" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Related Investors</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { 
                    name: "a16z", 
                    fullName: "Andreessen Horowitz", 
                    color: "bg-orange-50 border-orange-200 text-orange-700",
                    logo: (
                      <svg className="w-8 h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="24" y="22" fill="#E05C3E" fontSize="16" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">a16z</text>
                      </svg>
                    )
                  },
                  { 
                    name: "Accel", 
                    fullName: "Accel Partners", 
                    color: "bg-emerald-50 border-emerald-200 text-emerald-700",
                    logo: (
                      <svg className="w-8 h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="24" y="22" fill="#005B47" fontSize="15" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Accel</text>
                      </svg>
                    )
                  },
                  { 
                    name: "Lightspeed", 
                    fullName: "Lightspeed Venture Partners", 
                    color: "bg-slate-50 border-slate-200 text-[#222222]",
                    logo: (
                      <svg className="w-8 h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 24 L24 8 L32 16 L44 8" stroke="#EF4444" strokeWidth="3" strokeLinecap="round"/>
                        <circle cx="44" cy="8" r="3" fill="#EF4444" />
                      </svg>
                    )
                  },
                  { 
                    name: "Kleiner Perkins", 
                    fullName: "Kleiner Perkins", 
                    color: "bg-teal-50 border-teal-200 text-teal-700",
                    logo: (
                      <svg className="w-8 h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="24" y="22" fill="#047857" fontSize="16" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">KP</text>
                      </svg>
                    )
                  }
                ].map((rel) => (
                  <div key={rel.name} className="flex items-center space-x-3 p-3 hover:bg-slate-50 border border-[#EBECEF] rounded-2xl transition-all cursor-pointer group">
                    <div className={`w-12 h-10 rounded-xl ${rel.color} flex items-center justify-center shrink-0 border select-none shadow-xs overflow-hidden`}>
                      {rel.logo}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#1A1A1A] truncate group-hover:text-[#FF385C] transition-colors">{rel.name}</p>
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
              <h3 className="text-sm font-extrabold text-[#1A1A1A] uppercase tracking-wider">Sequoia Capital Team</h3>
            </div>
            <div className="grid grid-cols-1 gap-4 max-h-[300px] overflow-y-auto pr-1">
              {[...keyPeople, ...extraTeam].map((person) => (
                <div key={person.name} className="flex items-center space-x-3.5 p-2 bg-slate-50 border border-slate-100 rounded-xl">
                  <img src={person.avatar} alt={person.name} className="w-11 h-11 rounded-full object-cover border border-slate-200"/>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#222]">{person.name}</p>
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
              <h3 className="text-sm font-extrabold text-[#1A1A1A] uppercase tracking-wider">Co-Investor Network</h3>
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
                  <p className="text-xs font-extrabold text-[#222]">{vc.name}</p>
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
