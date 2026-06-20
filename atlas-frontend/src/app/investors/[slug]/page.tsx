"use client";

export const runtime = 'edge';

import { use, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import CompanyLogo from "@/components/ui/CompanyLogo";

// Types
interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function InvestorProfilePage({ params }: PageProps) {
  const { slug } = use(params);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);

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

  // Stats Data
  const stats = [
    { label: "Deals", value: "+12", sub: "Last 90 Days", color: "text-[#FF385C]", bg: "bg-[#FFF0F2]", icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    )},
    { label: "Lead Investments", value: "+4", sub: "Active Boards", color: "text-emerald-600", bg: "bg-emerald-50", icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    )},
    { label: "Most Active Stage", value: "Series A", sub: "Early Growth focus", color: "text-blue-600", bg: "bg-blue-50", icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
      </svg>
    )},
    { label: "Top Partner", value: "a16z", sub: "Frequent Co-investor", color: "text-green-600", bg: "bg-green-50", icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    )},
    { label: "AI Share", value: "38%", sub: "Portfolio Allocation", color: "text-purple-600", bg: "bg-purple-50", icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
      </svg>
    )},
    { label: "Top Focus Area", value: "Agents", sub: "Autonomous Systems", color: "text-orange-600", bg: "bg-orange-50", icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.64 4.57a14.978 14.978 0 00-6.16 12.12c0 2.45.59 4.76 1.63 6.8l7.63-7.63 3.85 3.85zm3.17-10.15a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    )}
  ];

  // Recent Investments Data
  const recentInvestments = [
    { name: "Harvey", category: "Legal AI", stage: "Series D", amount: "$150M", date: "May 2024", role: "Lead Investor", initial: "H", logoBg: "bg-black" },
    { name: "Luma AI", category: "AI Video", stage: "Series C", amount: "$90M", date: "Apr 2024", role: "Co-led", initial: "L", logoBg: "bg-gradient-to-tr from-cyan-500 to-blue-500" },
    { name: "Mistral AI", category: "Foundation Models", stage: "Series B", amount: "$60M", date: "Mar 2024", role: "Lead Investor", initial: "M", logoBg: "bg-gradient-to-r from-orange-600 to-red-500" },
    { name: "Perplexity", category: "AI Search", stage: "Series D", amount: "$73.6M", date: "Jan 2024", role: "Co-led", initial: "P", logoBg: "bg-indigo-950" },
    { name: "Clarity", category: "AI Platform", stage: "Series A", amount: "$15M", date: "Jan 2024", role: "Lead Investor", initial: "C", logoBg: "bg-blue-800" }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      {/* Main content offset by sidebar */}
      <div className="lg:pl-[250px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="px-4 md:px-8 lg:px-10 py-8 space-y-8 max-w-[1600px] mx-auto">
          
          {/* Breadcrumbs & Profile Header Card */}
          <div className="space-y-4">
            {/* Breadcrumb path */}
            <div className="flex items-center space-x-2 text-xs font-bold text-[#717171] select-none">
              <Link href="/" className="hover:text-[#FF385C]">Home</Link>
              <span>/</span>
              <Link href="/investors" className="hover:text-[#FF385C]">Investors</Link>
              <span>/</span>
              <span className="text-[#222222]">Sequoia Capital</span>
            </div>

            {/* Profile Overview Card */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)]">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Left Column: Logo & Metadata */}
                <div className="lg:col-span-2 flex flex-col sm:flex-row gap-6">
                  {/* Brand Logo Box */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#094833] flex items-center justify-center shrink-0 shadow-inner p-4">
                    {/* Handdrawn style Tree Icon */}
                    <svg className="w-16 h-16 text-white" viewBox="0 0 64 64" fill="currentColor">
                      <path d="M32 4L18 22h8v12h-6L32 50l12-16h-6V22h8L32 4zm0 46v10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Core metadata text */}
                  <div className="space-y-4 flex-grow min-w-0">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A]">Sequoia Capital</h1>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#10B981] text-white" title="Verified Investor">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Verified Investor
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#717171] mt-1">Backing the daring from idea to iconic.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#717171]">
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
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zM14.25 15h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-2.25h.008v.008H16.5V15zm0 2.25h.008v.008H16.5v-.008z" />
                        </svg>
                        Founded in 1972
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 select-none">
                      {["VC", "Growth Equity", "Private Equity"].map((tag) => (
                        <span key={tag} className="bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-2">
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

                {/* Right Column: Key People Headshots */}
                <div className="space-y-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#717171]">Key people</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {keyPeople.map((person) => (
                      <div key={person.name} className="flex items-center space-x-2.5">
                        <img 
                          src={person.avatar} 
                          alt={person.name} 
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm"
                        />
                        <div className="min-w-0">
                          <p className="text-[12px] font-extrabold text-[#222222] truncate">{person.name}</p>
                          <p className="text-[10px] font-semibold text-[#717171] truncate">{person.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#F0F0F0] flex justify-between items-center text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer select-none">
                    <span>View all team members</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Stats Bar (6 Metrics Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white border border-[#EBECEF] rounded-[20px] p-4 flex flex-col justify-between space-y-4 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-shadow">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-extrabold text-[#717171] tracking-tight uppercase leading-snug">{stat.label}</span>
                  <div className={`p-1.5 rounded-lg ${stat.color} ${stat.bg}`}>
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight">{stat.value}</p>
                  <p className="text-[10px] font-semibold text-[#717171] mt-0.5">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Thesis & Concentration Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Investment Thesis (Left 2/3) */}
            <div className="lg:col-span-2 bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)] space-y-6">
              <div className="flex items-center space-x-3 border-b border-[#F0F0F0] pb-4">
                <div className="p-2 bg-[#FFF0F2] rounded-xl text-[#FF385C]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l3.584-3.585a.75.75 0 01.53-.22 48.11 48.11 0 0011.686-1.507c1.58-.317 2.707-1.705 2.707-3.305V5.25c0-1.63-1.142-3.05-2.73-3.314-4.068-.68-8.232-.68-12.3 0a3.003 3.003 0 00-2.73 3.314v10.51z" />
                  </svg>
                </div>
                <h2 className="text-base font-extrabold text-[#1A1A1A]">Investment Thesis</h2>
              </div>

              <div className="relative">
                {/* Large Decorative Quote Icon */}
                <span className="absolute -top-6 -left-2 text-[80px] font-serif text-[#FF385C]/5 pointer-events-none select-none">&ldquo;</span>
                <p className="text-[14.5px] text-[#4A5568] leading-relaxed relative z-10 pl-6">
                  Sequoia partners with visionary founders building category-defining companies. Our focus is on technology and innovation that creates long-term impact and shapes the future. We look for teams utilizing artificial intelligence to fundamentally rewrite existing systems and build developer tools, security layers, or autonomous software agents.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F0F0F0]">
                <div>
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">Preferred Stages</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Seed", "Series A", "Series B", "Growth"].map((stage) => (
                      <span key={stage} className="bg-slate-50 border border-slate-200 text-[#484848] text-xs font-bold px-3.5 py-1.5 rounded-xl">
                        {stage}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">Focus Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: "AI Agents", color: "bg-orange-50 border-orange-200 text-orange-700" },
                      { name: "AI Infrastructure", color: "bg-red-50 border-red-200 text-red-700" },
                      { name: "Developer Tools", color: "bg-blue-50 border-blue-200 text-blue-700" },
                      { name: "Healthcare AI", color: "bg-purple-50 border-purple-200 text-purple-700" },
                      { name: "Security AI", color: "bg-teal-50 border-teal-200 text-teal-700" }
                    ].map((area) => (
                      <span key={area.name} className={`border text-xs font-bold px-3 py-1 rounded-xl flex items-center gap-1.5 select-none ${area.color}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                        {area.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio Concentration (Right 1/3) */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.015)] space-y-6">
              <div className="flex items-center space-x-3 border-b border-[#F0F0F0] pb-4">
                <div className="p-2 bg-[#FFF0F2] rounded-xl text-[#FF385C]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21a7.5 7.5 0 00-7.5-7.5v7.5z" />
                  </svg>
                </div>
                <h2 className="text-base font-extrabold text-[#1A1A1A]">Portfolio Concentration</h2>
              </div>

              {/* Custom SVG Donut Chart */}
              <div className="flex flex-col items-center sm:flex-row justify-center gap-6 pt-2">
                <div className="relative w-36 h-36 shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                    
                    {/* Segment 1: AI Infrastructure (35%) -> Stroke-dasharray: 35 65, Dashoffset: 0 */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#FF385C" strokeWidth="3" strokeDasharray="35 65" strokeDashoffset="0" />
                    
                    {/* Segment 2: AI Agents (22%) -> Stroke-dasharray: 22 78, Dashoffset: -35 */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#3B82F6" strokeWidth="3" strokeDasharray="22 78" strokeDashoffset="-35" />
                    
                    {/* Segment 3: AI Coding (18%) -> Stroke-dasharray: 18 82, Dashoffset: -57 */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10B981" strokeWidth="3" strokeDasharray="18 82" strokeDashoffset="-57" />
                    
                    {/* Segment 4: Healthcare AI (15%) -> Stroke-dasharray: 15 85, Dashoffset: -75 */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#8B5CF6" strokeWidth="3" strokeDasharray="15 85" strokeDashoffset="-75" />
                    
                    {/* Segment 5: Other (10%) -> Stroke-dasharray: 10 90, Dashoffset: -90 */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EC4899" strokeWidth="3" strokeDasharray="10 90" strokeDashoffset="-90" />
                  </svg>
                  {/* Center percentage label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center select-none">
                    <span className="text-xl font-extrabold text-[#1A1A1A]">80%+</span>
                    <span className="text-[9px] font-extrabold text-[#717171] uppercase tracking-wider">AI focus</span>
                  </div>
                </div>

                {/* Donut Legend */}
                <div className="space-y-2.5 w-full">
                  {[
                    { label: "AI Infrastructure", pct: "35%", color: "bg-[#FF385C]" },
                    { label: "AI Agents", pct: "22%", color: "bg-[#3B82F6]" },
                    { label: "AI Coding", pct: "18%", color: "bg-[#10B981]" },
                    { label: "Healthcare AI", pct: "15%", color: "bg-[#8B5CF6]" },
                    { label: "Other", pct: "10%", color: "bg-[#EC4899]" }
                  ].map((legend) => (
                    <div key={legend.label} className="flex items-center justify-between text-xs font-bold text-[#484848]">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${legend.color}`} />
                        <span className="truncate">{legend.label}</span>
                      </div>
                      <span className="text-[#1A1A1A] font-extrabold pl-2">{legend.pct}</span>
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
                <h2 className="text-base font-extrabold text-[#1A1A1A]">Recent Investments</h2>
              </div>
              <span className="text-xs font-bold text-[#FF385C] hover:underline cursor-pointer">View all investments &rarr;</span>
            </div>

            {/* Slider cards list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {recentInvestments.map((invest) => (
                <div key={invest.name} className="bg-white border border-[#EBECEF] rounded-[24px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all flex flex-col justify-between space-y-4 select-none relative group">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className={`w-10 h-10 rounded-xl ${invest.logoBg} flex items-center justify-center text-white font-extrabold text-sm shadow-sm`}>
                        {invest.initial}
                      </div>
                      <span className="bg-slate-50 border border-slate-200 text-[#717171] text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider scale-95 origin-right">
                        {invest.stage}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-extrabold text-[#1A1A1A] group-hover:text-[#FF385C] transition-colors">{invest.name}</h4>
                      <p className="text-[10px] font-semibold text-[#717171] mt-0.5">{invest.category}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F0F0F0] flex justify-between items-end">
                    <div>
                      <p className="text-[11px] font-extrabold text-[#717171] uppercase tracking-wider leading-none">Funding</p>
                      <p className="text-sm font-extrabold text-[#222222] mt-1">{invest.amount}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-[#FF385C] bg-[#FFF0F2] px-1.5 py-0.5 rounded-md uppercase tracking-wider inline-block">
                        {invest.role}
                      </p>
                      <p className="text-[10px] font-semibold text-[#717171] mt-1">{invest.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Triad Metric Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Investment Velocity */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Investment Velocity</h3>
              </div>
              <div className="space-y-3.5">
                {[
                  { year: "2022", count: 14, pct: "w-[30%]" },
                  { year: "2023", count: 21, pct: "w-[45%]" },
                  { year: "2024", count: 36, pct: "w-[75%]" },
                  { year: "2025", count: 48, pct: "w-[100%]" },
                  { year: "2026", count: 31, pct: "w-[65%]", isYtd: true }
                ].map((row) => (
                  <div key={row.year} className="flex items-center justify-between gap-4">
                    <span className="text-xs font-extrabold text-[#484848] w-8">{row.year}</span>
                    <div className="flex-grow bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className={`h-full bg-[#FF385C] rounded-full ${row.pct}`} />
                    </div>
                    <span className="text-xs font-extrabold text-[#1A1A1A] w-12 text-right">
                      {row.count} {row.isYtd ? "YTD" : "Deals"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Capital Flow */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-5">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L17.5 12M21 7.5H7.5" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Capital Flow</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* Increasing */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    Increasing
                  </h4>
                  {["AI Agents", "AI Coding", "AI Infra"].map((tag) => (
                    <div key={tag} className="flex items-center justify-between bg-emerald-50/50 border border-emerald-100 p-2 rounded-xl text-xs font-extrabold text-emerald-700">
                      <span>{tag}</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </div>
                  ))}
                </div>

                {/* Decreasing */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-extrabold text-red-600 uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    Decreasing
                  </h4>
                  {["Enterprise AI", "Traditional SaaS", "Consumer Apps"].map((tag) => (
                    <div key={tag} className="flex items-center justify-between bg-red-50/50 border border-red-100 p-2 rounded-xl text-xs font-extrabold text-red-700">
                      <span>{tag}</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Evolution */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Stage Evolution</h3>
              </div>
              <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                {[
                  { year: "2021", focus: "Seed Heavy", dotColor: "bg-red-500" },
                  { year: "2022", focus: "Seed + Series A", dotColor: "bg-blue-500" },
                  { year: "2023", focus: "Series A Focus", dotColor: "bg-emerald-500" },
                  { year: "2024", focus: "Series A + Growth", dotColor: "bg-purple-500" },
                  { year: "2025", focus: "Growth Equity Expansion", dotColor: "bg-pink-500" }
                ].map((item) => (
                  <div key={item.year} className="relative flex items-center justify-between text-xs font-bold">
                    <span className={`absolute -left-6 w-2.5 h-2.5 rounded-full ring-4 ring-white ${item.dotColor}`} />
                    <span className="text-[#717171]">{item.year}</span>
                    <span className="text-[#1A1A1A] font-extrabold">{item.focus}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Winners & Follow-on Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Portfolio Winners */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-6">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0V3.75c0-.621-.504-1.125-1.125-1.125h-5.25A1.125 1.125 0 008.25 3.75V18.75m9 0h1.125c.621 0 1.129-.504 1.129-1.125v-3.007c0-.621-.508-1.125-1.129-1.125h-1.125m-9 5.25h-1.125c-.621 0-1.125-.504-1.125-1.125v-9c0-.621.504-1.125 1.125-1.125h1.125" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Portfolio Winners</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-2.5">Notable Winners</h4>
                  <div className="flex flex-wrap gap-2 select-none">
                    {["Anthropic", "Cursor", "Harvey", "Perplexity", "Databricks", "Stripe"].map((brand) => (
                      <span key={brand} className="bg-slate-50 border border-slate-200 text-[#222222] font-bold text-[11px] px-3 py-1 rounded-xl">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-2.5">Outcome Breakdown</h4>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[
                      { val: 18, label: "Unicorns", bg: "bg-pink-50 text-pink-700 border-pink-100" },
                      { val: 6, label: "IPOs", bg: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                      { val: 24, label: "Acquisitions", bg: "bg-blue-50 text-blue-700 border-blue-100" },
                      { val: 85, label: "Active", bg: "bg-slate-50 text-slate-700 border-slate-100" }
                    ].map((outcome) => (
                      <div key={outcome.label} className={`p-2.5 rounded-xl border ${outcome.bg}`}>
                        <p className="text-base font-extrabold tracking-tight">{outcome.val}</p>
                        <p className="text-[9px] font-bold uppercase tracking-wider mt-0.5">{outcome.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Follow-On Strength */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-6">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V6a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6v1.5M16.5 7.5h3m-3 3h3m-3 3h3m-3 3h3" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Follow-On Strength</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { value: "82%", desc: "Raised Next Round", color: "text-emerald-600" },
                  { value: "14", desc: "Months Avg Time", color: "text-blue-600" },
                  { value: "3.8x", desc: "Median Growth", color: "text-pink-600" },
                  { value: "68%", desc: "Series B+ Rate", color: "text-purple-600" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-3.5 rounded-[18px] text-center space-y-1.5">
                    <p className={`text-xl sm:text-2xl font-extrabold tracking-tight ${card.color}`}>{card.value}</p>
                    <p className="text-[10px] font-extrabold text-[#717171] uppercase leading-snug tracking-tight">{card.desc}</p>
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
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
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
                  <div key={item.name} className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col justify-between space-y-3">
                    <span className="text-xl select-none">{item.icon}</span>
                    <div>
                      <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{item.name}</p>
                      <p className="text-xs font-extrabold text-[#1A1A1A] mt-1">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Co-Investor Network */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-6">
              <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-3">
                <div className="flex items-center space-x-2">
                  <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0112 20.25a11.38 11.38 0 01-3-1.013V19.12c0-1.113.285-2.16.786-3.07M8.25 10.5a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zm.001 8.625a9.38 9.38 0 00-2.625.372 9.337 9.337 0 01-4.121-.952 4.125 4.125 0 017.533-2.493M3.75 6a2.25 2.25 0 114.5 0 2.25 2.25 0 01-4.5 0zm16.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                  <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Co-Investor Network</h3>
                </div>
                <span className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer">View all co-investors &rarr;</span>
              </div>
              <div>
                <h4 className="text-[10px] font-extrabold text-[#717171] uppercase tracking-wider mb-3">Most Frequent Co-Investors</h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 select-none">
                  {["a16z", "Lightspeed", "Accel", "Index", "Gen Catalyst", "Kleiner"].map((vc) => (
                    <div key={vc} className="bg-slate-50 border border-slate-100 py-3 rounded-2xl text-center text-xs font-extrabold text-[#484848] shadow-xs">
                      {vc}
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
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.567 48.567 0 0112 4.5c-2.33 0-4.587.265-6.75.783m13.5 0A48.567 48.567 0 0112 4.5m0 0c-2.33 0-4.587.265-6.75.783M12 4.5v15.75M6.75 4.97V19.5M18.75 4.97V19.5M4.5 19.5h15" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">AI Market Influence</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                {[
                  { value: "18%", desc: "AI Infra Rounds", color: "text-red-600" },
                  { value: "14%", desc: "AI Agent Funding", color: "text-blue-600" },
                  { value: "12%", desc: "Dev Tools Funding", color: "text-emerald-600" },
                  { value: "Top 3", desc: "Most Active Investor", color: "text-purple-600" },
                  { value: "#1", desc: "Series A Investor", color: "text-pink-600" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-2.5 rounded-2xl flex flex-col justify-between space-y-2">
                    <p className={`text-sm sm:text-base font-extrabold tracking-tight ${card.color}`}>{card.value}</p>
                    <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Exit Intelligence */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 10.18 12 9.09 12 9.09s-1.536-1.09-2.121-1.53c-.586-.44-.586-1.152 0-1.591.586-.44 1.535-.44 2.121 0l.879.659M9.621 18.89A9.185 9.185 0 0012 19.5c2.007 0 3.75-.777 3.968-1.79.22-1.014-.22-1.93-1.026-2.585l-1.921-1.574m-3.4-.633A4.5 4.5 0 0112 12c.5 0 .973-.082 1.4-.232" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Exit Intelligence</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center">
                {[
                  { value: "$10B+", desc: "Largest Exit", color: "text-[#FF385C]" },
                  { value: "Databricks", desc: "Recent IPO", color: "text-[#222222]" },
                  { value: "Stripe", desc: "Acquisition", color: "text-[#222222]" },
                  { value: "6.2 yrs", desc: "Avg Exit Time", color: "text-[#717171]" },
                  { value: "6", desc: "IPOs total", color: "text-emerald-600" },
                  { value: "24", desc: "Acquisitions", color: "text-blue-600" }
                ].map((card) => (
                  <div key={card.desc} className="bg-slate-50 border border-slate-100 p-2.5 rounded-2xl flex flex-col justify-between space-y-2">
                    <p className={`text-xs sm:text-[13px] font-extrabold tracking-tight truncate ${card.color}`}>{card.value}</p>
                    <p className="text-[9px] font-extrabold text-[#717171] uppercase leading-tight tracking-tight">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Research & Related VCs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Research & Mentions */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-5">
              <div className="flex justify-between items-center border-b border-[#F0F0F0] pb-3">
                <div className="flex items-center space-x-2">
                  <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-16.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-16.25v16.25" />
                  </svg>
                  <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Research & Mentions</h3>
                </div>
                <span className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer">View all research &rarr;</span>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Top AI Investors 2024", type: "GraphOne Report", date: "May 2024" },
                  { title: "State of AI Funding", type: "GraphOne Analysis", date: "Apr 2024" },
                  { title: "Sequoia's AI Thesis Deep Dive", type: "GraphOne Research", date: "Mar 2024" }
                ].map((art) => (
                  <div key={art.title} className="flex justify-between items-center p-3 hover:bg-slate-50 border border-transparent hover:border-[#EBECEF] rounded-2xl transition-all cursor-pointer group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-[#FFF0F2] text-[#FF385C] rounded-xl">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-[#1A1A1A] group-hover:text-[#FF385C] transition-colors">{art.title}</p>
                        <p className="text-[10px] font-semibold text-[#717171] mt-0.5">{art.type}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-[#717171]">{art.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Investors */}
            <div className="bg-white border border-[#EBECEF] rounded-[24px] p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#F0F0F0] pb-3">
                <svg className="w-4.5 h-4.5 text-[#FF385C]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                <h3 className="text-xs font-extrabold text-[#1A1A1A] uppercase tracking-wider">Related Investors</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "a16z", fullName: "Andreessen Horowitz" },
                  { name: "Accel", fullName: "Accel Partners" },
                  { name: "Lightspeed", fullName: "Lightspeed Venture Partners" },
                  { name: "Kleiner Perkins", fullName: "Kleiner Perkins" }
                ].map((rel) => (
                  <div key={rel.name} className="flex items-center space-x-3 p-3 hover:bg-slate-50 border border-[#EBECEF] rounded-2xl transition-all cursor-pointer group">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-extrabold text-[#484848] select-none">
                      {rel.name.charAt(0)}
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
      <Footer plClassName="lg:pl-[250px]" />
    </div>
  );
}
