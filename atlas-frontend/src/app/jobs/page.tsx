"use client";
import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

// ── Types ─────────────────────────────────────────────────────────────────
interface StartupCard {
  name: string;
  logo: string;
  logoBg: string;
  logoColor: string;
  employees: string;
  jobsCount: number;
  stage: string;
  verified: boolean;
  tagline: string;
  websiteUrl: string;
}

interface JobItem {
  id: string;
  title: string;
  company: string;
  logo: string;
  logoBg: string;
  workMode: string;
  location: string;
  extraLocations?: string;
  salary: string;
  equity?: string;
  postedTime: string;
}

// ── Real Datasets matching Mockup ──────────────────────────────────────────
const TRENDING_STARTUPS: StartupCard[] = [
  {
    name: "OpenAI",
    logo: "https://logo.clearbit.com/openai.com",
    logoBg: "#000000",
    logoColor: "#FFFFFF",
    employees: "15,000+",
    jobsCount: 84,
    stage: "Private",
    verified: true,
    tagline: "Building safe & beneficial AGI",
    websiteUrl: "https://openai.com",
  },
  {
    name: "Anthropic",
    logo: "https://logo.clearbit.com/anthropic.com",
    logoBg: "#f9f6f0",
    logoColor: "#191919",
    employees: "1,200+",
    jobsCount: 51,
    stage: "Series B",
    verified: true,
    tagline: "AI safety & research lab",
    websiteUrl: "https://anthropic.com",
  },
  {
    name: "Cursor",
    logo: "https://logo.clearbit.com/cursor.com",
    logoBg: "#0a0a0a",
    logoColor: "#FFFFFF",
    employees: "65+",
    jobsCount: 28,
    stage: "Series A",
    verified: true,
    tagline: "AI-first code editor",
    websiteUrl: "https://cursor.com",
  },
  {
    name: "Mistral AI",
    logo: "https://logo.clearbit.com/mistral.ai",
    logoBg: "#fa500f",
    logoColor: "#FFFFFF",
    employees: "250+",
    jobsCount: 20,
    stage: "Series B",
    verified: true,
    tagline: "Frontier AI in your hands",
    websiteUrl: "https://mistral.ai",
  },
];

const TRENDING_JOBS: JobItem[] = [
  {
    id: "t1",
    title: "Principal Backend Engineer (Distributed Systems & Control Planes)",
    company: "SmartVerify.ai",
    logo: "https://logo.clearbit.com/smartverify.ai",
    logoBg: "#1E293B",
    workMode: "Remote only",
    location: "United States",
    extraLocations: "+1 more",
    salary: "$140K - $175K CAD",
    postedTime: "today",
  },
  {
    id: "t2",
    title: "Founding Software Engineer",
    company: "Lexi",
    logo: "https://logo.clearbit.com/lexi.com",
    logoBg: "#7C3AED",
    workMode: "In office",
    location: "Boston",
    extraLocations: "+1 more",
    salary: "$100K - $150K",
    equity: "0.1% - 1.5%",
    postedTime: "today",
  },
  {
    id: "t3",
    title: "Frontend Engineer (Boston)",
    company: "General Medicine",
    logo: "https://logo.clearbit.com/generalmedicine.com",
    logoBg: "#0EA5E9",
    workMode: "Boston",
    location: "Boston",
    salary: "$150K - $225K",
    postedTime: "today",
  },
  {
    id: "t4",
    title: "Associate, BizOps & Analytics",
    company: "Jerry.ai",
    logo: "https://logo.clearbit.com/jerry.ai",
    logoBg: "#E11D48",
    workMode: "Remote",
    location: "New York",
    salary: "$85K - $130K",
    postedTime: "today",
  },
  {
    id: "t5",
    title: "Senior Account Manager",
    company: "VidMob",
    logo: "https://logo.clearbit.com/vidmob.com",
    logoBg: "#2563EB",
    workMode: "Remote",
    location: "New York",
    salary: "$120K - $130K",
    postedTime: "today",
  },
];

const ENGINEERING_JOBS: JobItem[] = [
  {
    id: "e1",
    title: "Full-Stack Engineer (Boston)",
    company: "General Medicine",
    logo: "https://logo.clearbit.com/generalmedicine.com",
    logoBg: "#0EA5E9",
    workMode: "Boston",
    location: "Boston",
    salary: "$150K - $225K",
    postedTime: "today",
  },
  {
    id: "e2",
    title: "Staff Frontend Engineer",
    company: "Crosby",
    logo: "https://logo.clearbit.com/crosby.com",
    logoBg: "#000000",
    workMode: "In office",
    location: "New York City",
    salary: "$220k - $300k",
    postedTime: "today",
  },
  {
    id: "e3",
    title: "Senior Software Engineer (AI Agents)",
    company: "Traba",
    logo: "https://logo.clearbit.com/traba.co",
    logoBg: "#4F46E5",
    workMode: "New York City",
    location: "San Francisco",
    salary: "$200k - $240k",
    equity: "0.08% - 0.16%",
    postedTime: "today",
  },
  {
    id: "e4",
    title: "Forward Deployed Engineer",
    company: "PermitFlow",
    logo: "https://logo.clearbit.com/permitflow.com",
    logoBg: "#059669",
    workMode: "New York City",
    location: "New York City",
    salary: "$120k - $240k",
    postedTime: "today",
  },
  {
    id: "e5",
    title: "Senior Software Engineer",
    company: "Sardine",
    logo: "https://logo.clearbit.com/sardine.ai",
    logoBg: "#374151",
    workMode: "Remote",
    location: "United States",
    salary: "$170k - $170k",
    postedTime: "today",
  },
];

const PRODUCT_JOBS: JobItem[] = [
  {
    id: "p1",
    title: "Associate, Business Operations - Product Management",
    company: "Jerry.ai",
    logo: "https://logo.clearbit.com/jerry.ai",
    logoBg: "#E11D48",
    workMode: "Remote",
    location: "Toronto",
    salary: "$110k - $140k",
    postedTime: "today",
  },
  {
    id: "p2",
    title: "Senior Product Manager (AI Agents)",
    company: "Traba",
    logo: "https://logo.clearbit.com/traba.co",
    logoBg: "#4F46E5",
    workMode: "New York City",
    location: "San Francisco",
    salary: "$180k - $210k",
    postedTime: "today",
  },
  {
    id: "p3",
    title: "Product Manager",
    company: "Skylight",
    logo: "https://logo.clearbit.com/skylight.com",
    logoBg: "#2563EB",
    workMode: "Remote",
    location: "Remote",
    salary: "$200k - $240k",
    postedTime: "today",
  },
  {
    id: "p4",
    title: "Product Manager",
    company: "Corvee",
    logo: "https://logo.clearbit.com/corvee.com",
    logoBg: "#0EA5E9",
    workMode: "San Francisco",
    location: "San Francisco",
    salary: "$200k - $200k",
    postedTime: "1 day ago",
  },
  {
    id: "p5",
    title: "Founding Head of Product",
    company: "Workshop Ventures",
    logo: "https://logo.clearbit.com/workshop.co",
    logoBg: "#0F172A",
    workMode: "Remote only",
    location: "United States",
    salary: "$175k - $200k",
    postedTime: "3 days ago",
  },
];

const DESIGN_JOBS: JobItem[] = [
  {
    id: "d1",
    title: "Founding Designer — AI-Native Consumer Experience",
    company: "Product.ai",
    logo: "https://logo.clearbit.com/openai.com", // OpenAI-like design symbol
    logoBg: "#0F172A",
    workMode: "In office",
    location: "Los Angeles",
    salary: "$225k - $300k",
    equity: "1.0% - 5.0%",
    postedTime: "1 week ago",
  },
  {
    id: "d2",
    title: "Founding Designer",
    company: "kolo",
    logo: "https://logo.clearbit.com/kolo.com",
    logoBg: "#10B981",
    workMode: "Remote only",
    location: "Canada",
    extraLocations: "+3 more",
    salary: "$150k - $200k",
    equity: "0.5% - 2.5%",
    postedTime: "2 weeks ago",
  },
];

// ── Verified badge components ──────────────────────────────────────────────
function CheckBadge() {
  return (
    <svg className="w-3.5 h-3.5 text-[#F2135D] inline-block ml-1" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clipRule="evenodd" />
    </svg>
  );
}

// ── Individual Job Row Component ──────────────────────────────────────────
function JobRow({ job }: { job: JobItem }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="flex items-center justify-between p-4 border-b border-[#EAECF0] hover:bg-[#F8F9FB] transition-colors gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <div 
          className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0 border border-[#EAECF0]"
          style={{ backgroundColor: job.logoBg }}
        >
          {!logoFailed ? (
            <img 
              src={job.logo} 
              alt={job.company} 
              className="w-full h-full object-contain p-1"
              onError={() => setLogoFailed(true)} 
            />
          ) : (
            <span className="text-white font-bold text-sm">
              {job.company.substring(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h4 className="text-[14.5px] font-bold text-[#101828] leading-snug hover:text-[#F2135D] transition-colors truncate">
            {job.title}
          </h4>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-[#475467] font-medium mt-0.5">
            <span className="font-bold text-[#101828]">{job.company}</span>
            <span className="text-[#98A2B3]">•</span>
            <span>{job.workMode}</span>
            <span className="text-[#98A2B3]">•</span>
            <span>{job.location}</span>
            {job.extraLocations && (
              <>
                <span className="text-[#98A2B3]">•</span>
                <span className="text-[#F2135D] bg-[#FFF2F6] px-1.5 py-0.2 rounded font-semibold text-[11px]">{job.extraLocations}</span>
              </>
            )}
            <span className="text-[#98A2B3]">•</span>
            <span className="font-semibold text-[#101828]">{job.salary}</span>
            {job.equity && (
              <>
                <span className="text-[#98A2B3]">•</span>
                <span className="text-[#7C3AED] font-semibold">{job.equity}</span>
              </>
            )}
            <span className="text-[#98A2B3]">•</span>
            <span className="text-[#98A2B3] text-[11.5px]">{job.postedTime}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button className="px-3.5 py-1.5 text-[13px] font-semibold text-[#344054] bg-white border border-[#D0D5DD] rounded-lg hover:bg-[#F9FAFB] transition-colors">
          Save
        </button>
        <button className="px-3.5 py-1.5 text-[13px] font-semibold text-white bg-[#F2135D] rounded-lg hover:bg-[#E01053] transition-colors">
          Apply
        </button>
      </div>
    </div>
  );
}

// ── Main Page Component ────────────────────────────────────────────────────
export default function JobsPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] flex">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 lg:pl-[250px] flex flex-col min-w-0">
        {/* Navbar / TopBar */}
        <TopBar />
        
        {/* Content Wrapper */}
        <div className="p-6 md:p-8 max-w-[1280px] mx-auto w-full flex flex-col gap-8">
          
          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column (Job board feed) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* 1. Trending Startups hiring now section */}
              <div className="bg-white rounded-xl border border-[#EAECF0] p-6 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-[17px] font-bold text-[#101828]">Trending startups hiring now</h2>
                  <Link href="#" className="text-[13px] font-semibold text-[#F2135D] hover:underline flex items-center gap-1">
                    View all companies
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>

                {/* Startup Cards list / carousel view */}
                <div className="relative flex items-center">
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none lg:grid lg:grid-cols-4 lg:overflow-x-visible lg:pb-0 w-full">
                    {TRENDING_STARTUPS.map((startup) => {
                      // Custom Inline SVG logos matching company identity exactly
                      let logoElem = null;
                      if (startup.name === "OpenAI") {
                        logoElem = (
                          <div className="w-16 h-16 rounded-[18px] bg-[#000000] flex items-center justify-center shadow-sm flex-shrink-0">
                            <svg viewBox="0 0 24 24" className="w-[34px] h-[34px]" fill="white">
                              <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                            </svg>
                          </div>
                        );
                      } else if (startup.name === "Anthropic") {
                        logoElem = (
                          <div className="w-16 h-16 rounded-[18px] bg-[#f9f6f0] flex items-center justify-center shadow-sm flex-shrink-0">
                            <svg viewBox="0 0 24 24" className="w-[34px] h-[34px]" fill="#191919">
                              <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                            </svg>
                          </div>
                        );
                      } else if (startup.name === "Cursor") {
                        logoElem = (
                          <div className="w-16 h-16 rounded-[18px] bg-[#0a0a0a] flex items-center justify-center shadow-sm flex-shrink-0">
                            <svg viewBox="0 0 24 24" className="w-8 h-8" fill="white">
                              <path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z" />
                            </svg>
                          </div>
                        );
                      } else if (startup.name === "Mistral AI") {
                        logoElem = (
                          <div className="w-16 h-16 rounded-[18px] bg-[#fa500f] flex items-center justify-center shadow-sm flex-shrink-0">
                            <svg viewBox="0 0 190.141 135" className="w-[44px] h-[44px]" fill="white">
                              <path d="M27.153 0h27.169v27.089H27.153zM135.815 0h27.169v27.089h-27.169z"/>
                              <path d="M27.153 27.091h54.329V54.18H27.153zM108.661 27.091h54.329V54.18h-54.329z"/>
                              <path d="M27.153 54.168h135.819v27.089H27.153z"/>
                              <path d="M27.153 81.259h27.169v27.09H27.153zM81.492 81.259h27.169v27.09H81.492zM135.815 81.259h27.169v27.09h-27.169z"/>
                              <path d="M-.001 108.339h81.489v27.09H-.001zM108.661 108.339h81.498v27.09h-81.498z"/>
                            </svg>
                          </div>
                        );
                      }
 
                      // Define custom stats columns matching mockup image exactly
                      let statsConfig: Array<{ icon: React.ReactNode; val: string }> = [];
                      if (startup.name === "OpenAI") {
                        statsConfig = [
                          {
                            val: "15,000+",
                            icon: (
                              <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.978 11.978 0 0112.25 18c-2.01 0-3.88-.495-5.513-1.366a4.125 4.125 0 10-7.533 2.493 9.333 9.333 0 004.117.952c.889 0 1.748-.118 2.586-.341M12 18.75h.008v.008H12v-.008zM12 12a3 3 0 100-6 3 3 0 000 6z" />
                              </svg>
                            )
                          },
                          {
                            val: "84",
                            icon: (
                              <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875A1.125 1.125 0 013.75 18.4V14.15m16.5 0c0-1.217-.741-2.261-1.81-2.695a12.477 12.477 0 00-12.88 0c-1.07.434-1.81 1.478-1.81 2.695m16.5 0a12.43 12.43 0 01-16.5 0m16.5 0l-1.8-8.2c-.144-.658-.726-1.13-1.4-1.13H6.7c-.674 0-1.256.472-1.4 1.13l-1.8 8.2m11.4-8.2a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                              </svg>
                            )
                          },
                          {
                            val: "Private",
                            icon: (
                              <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                              </svg>
                            )
                          }
                        ];
                      } else if (startup.name === "Anthropic" || startup.name === "Cursor" || startup.name === "Mistral AI") {
                        let val1 = startup.employees;
                        let val3 = startup.stage;
                        
                        // Icon 1 config: helix network nodes for Mistral AI, groups for Anthropic/Cursor
                        let icon1 = (
                          <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.978 11.978 0 0112.25 18c-2.01 0-3.88-.495-5.513-1.366a4.125 4.125 0 10-7.533 2.493 9.333 9.333 0 004.117.952c.889 0 1.748-.118 2.586-.341M12 18.75h.008v.008H12v-.008zM12 12a3 3 0 100-6 3 3 0 000 6z" />
                          </svg>
                        );
 
                        if (startup.name === "Mistral AI") {
                          icon1 = (
                            <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477" />
                            </svg>
                          );
                        }
 
                        statsConfig = [
                          { val: val1, icon: icon1 },
                          {
                            val: String(startup.jobsCount),
                            icon: (
                              <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875A1.125 1.125 0 013.75 18.4V14.15m16.5 0c0-1.217-.741-2.261-1.81-2.695a12.477 12.477 0 00-12.88 0c-1.07.434-1.81 1.478-1.81 2.695m16.5 0a12.43 12.43 0 01-16.5 0m16.5 0l-1.8-8.2c-.144-.658-.726-1.13-1.4-1.13H6.7c-.674 0-1.256.472-1.4 1.13l-1.8 8.2m11.4-8.2a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                              </svg>
                            )
                          },
                          {
                            val: val3,
                            icon: (
                              <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477" />
                              </svg>
                            )
                          }
                        ];
                      }
 
                      return (
                        <div 
                          key={startup.name} 
                          onClick={() => window.open(startup.websiteUrl, "_blank")}
                          className="flex flex-col items-center justify-between text-center p-5 py-7 min-h-[265px] border border-[#eaecf0] rounded-2xl hover:shadow-lg transition-all duration-200 bg-white cursor-pointer relative flex-shrink-0 w-[160px] sm:w-[180px] lg:w-auto lg:flex-shrink"
                        >
                          <div className="flex flex-col items-center">
                            <div className="mb-3">
                              {logoElem}
                            </div>
                            <h3 className="text-[14px] font-extrabold text-[#101828] flex items-center justify-center gap-1.5">
                              {startup.name}
                              <svg width="15" height="15" viewBox="0 0 20 20" fill="#f2135d" className="flex-shrink-0">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clipRule="evenodd" />
                              </svg>
                            </h3>
                            <p className="text-[11px] text-[#667085] mt-1.5 font-medium max-w-[145px] line-clamp-2">
                              {startup.tagline}
                            </p>
                          </div>
                          
                          {/* Stats columns with circular background badges */}
                          <div className="grid grid-cols-3 gap-1 mt-4 text-[#101828] text-[12px] font-extrabold w-full border-t border-[#F2F4F7] pt-3">
                            {statsConfig.map((st, sIdx) => (
                              <div key={sIdx} className="flex flex-col items-center gap-1.5">
                                <div className="w-7 h-7 rounded-full bg-[#FFF0F2] flex items-center justify-center">
                                  {st.icon}
                                </div>
                                <span className="text-[#101828] text-[10.5px] font-extrabold tracking-tight">{st.val}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Carousel Right Trigger Button */}
                  <button className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#EAECF0] bg-white flex items-center justify-center shadow-md hover:bg-[#F9FAFB] transition-colors z-10">
                    <svg className="w-4 h-4 text-[#344054]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* 2. Trending Startup Jobs feed */}
              <div className="bg-white rounded-xl border border-[#EAECF0] shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-[#EAECF0]">
                  <h3 className="text-[16px] font-bold text-[#101828]">Trending startup jobs</h3>
                  <Link href="#" className="text-[13px] font-semibold text-[#F2135D] hover:underline flex items-center gap-1">
                    View all jobs
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
                <div className="flex flex-col">
                  {TRENDING_JOBS.map((job) => (
                    <JobRow key={job.id} job={job} />
                  ))}
                </div>
              </div>

              {/* 3. Engineering Jobs feed */}
              <div className="bg-white rounded-xl border border-[#EAECF0] shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-[#EAECF0]">
                  <h3 className="text-[16px] font-bold text-[#101828]">Engineering jobs</h3>
                  <Link href="#" className="text-[13px] font-semibold text-[#F2135D] hover:underline flex items-center gap-1">
                    View all engineering jobs
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
                <div className="flex flex-col">
                  {ENGINEERING_JOBS.map((job) => (
                    <JobRow key={job.id} job={job} />
                  ))}
                </div>
              </div>

              {/* 4. Product Jobs feed */}
              <div className="bg-white rounded-xl border border-[#EAECF0] shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-[#EAECF0]">
                  <h3 className="text-[16px] font-bold text-[#101828]">Product jobs</h3>
                  <Link href="#" className="text-[13px] font-semibold text-[#F2135D] hover:underline flex items-center gap-1">
                    View all product jobs
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
                <div className="flex flex-col">
                  {PRODUCT_JOBS.map((job) => (
                    <JobRow key={job.id} job={job} />
                  ))}
                </div>
              </div>

              {/* 5. Design Jobs feed */}
              <div className="bg-white rounded-xl border border-[#EAECF0] shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-[#EAECF0]">
                  <h3 className="text-[16px] font-bold text-[#101828]">Design jobs</h3>
                  <Link href="#" className="text-[13px] font-semibold text-[#F2135D] hover:underline flex items-center gap-1">
                    View all design jobs
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
                <div className="flex flex-col">
                  {DESIGN_JOBS.map((job) => (
                    <JobRow key={job.id} job={job} />
                  ))}
                </div>
              </div>

              {/* Load more button */}
              <div className="flex justify-center mt-2">
                <button className="flex items-center gap-1.5 px-6 py-2.5 border border-[#EAECF0] bg-white rounded-xl shadow-sm font-semibold text-[13px] text-[#344054] hover:bg-[#F9FAFB] transition-colors">
                  Load more jobs
                  <svg className="w-4 h-4 text-[#475467]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
              </div>

            </div>

            {/* Right Column (Widgets) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Widget 1: Inbox subscription */}
              <div className="bg-white rounded-xl border border-[#EAECF0] p-5 shadow-sm">
                <h3 className="text-[15.5px] font-bold text-[#101828] mb-1">Get new jobs in your inbox</h3>
                <p className="text-[12.5px] text-[#475467] leading-relaxed mb-4">
                  Join 50K+ professionals getting AI jobs handpicked daily.
                </p>
                <div className="flex flex-col gap-3">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full px-3.5 py-2 border border-[#D0D5DD] rounded-lg text-[13px] placeholder-[#98A2B3] outline-none focus:border-[#F2135D] focus:ring-1 focus:ring-[#F2135D] transition-all"
                  />
                  <button className="w-full py-2.5 text-center text-sm font-bold text-white bg-[#F2135D] rounded-lg hover:bg-[#E01053] transition-colors">
                    Sign up
                  </button>
                  <div className="flex items-center justify-center gap-2 py-1">
                    <div className="h-[1px] bg-[#EAECF0] flex-1"></div>
                    <span className="text-[11px] font-bold text-[#98A2B3] uppercase">or</span>
                    <div className="h-[1px] bg-[#EAECF0] flex-1"></div>
                  </div>
                  
                  {/* Google sign-in button */}
                  <button className="w-full py-2.5 px-4 flex items-center justify-center gap-2 text-[13px] font-bold text-[#344054] bg-white border border-[#D0D5DD] rounded-lg hover:bg-[#F9FAFB] transition-colors">
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    Sign up with Google
                  </button>
                  <p className="text-[10px] text-center text-[#98A2B3] mt-1.5 font-medium">
                    No spam. Unsubscribe anytime.
                  </p>
                </div>
              </div>

              {/* Widget 2: Level up your job search benefits */}
              <div className="bg-white rounded-xl border border-[#EAECF0] p-5 shadow-sm">
                <h3 className="text-[15.5px] font-bold text-[#101828] mb-4">Level up your job search</h3>
                <div className="flex flex-col gap-4">
                  {[
                    "Unique jobs in niche industries",
                    "Set salary & equity upfront",
                    "Personalized job filters",
                    "Showcase skills beyond a resume",
                    "Let founders and recruiters reach out to you",
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-5 h-5 rounded bg-[#FFF2F6] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3.5 h-3.5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                      <span className="text-[12.5px] text-[#475467] leading-tight font-medium">{benefit}</span>
                    </div>
                  ))}
                  
                  <button className="w-full py-2.5 mt-2 text-center text-[13px] font-bold text-[#344054] bg-white border border-[#D0D5DD] rounded-lg hover:bg-[#F9FAFB] transition-colors">
                    Sign up & search
                  </button>
                </div>
              </div>

              {/* Widget 3: Know your worth salary calculator */}
              <div className="bg-white rounded-xl border border-[#EAECF0] p-5 shadow-sm">
                <h3 className="text-[15.5px] font-bold text-[#101828] mb-1.5">Know your worth</h3>
                <p className="text-[12.5px] text-[#475467] leading-relaxed mb-4">
                  Know your worth. Filter by industry, job title, location & more.
                </p>
                <button className="w-full py-2.5 text-center text-[13px] font-bold text-[#344054] bg-white border border-[#D0D5DD] rounded-lg hover:bg-[#F9FAFB] transition-colors">
                  Salary calculator
                </button>
              </div>

              {/* Widget 4: Custom notifications box */}
              <div className="bg-[#FFF8F9] rounded-xl border border-[#FFD0DB] p-5 shadow-sm flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#FFF0F3] border border-[#FFC2CE] flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#F2135D]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0M3.124 7.5A8.969 8.969 0 015.292 3m13.416 0a8.969 8.969 0 012.168 4.5" />
                  </svg>
                </div>
                <h3 className="text-[15.5px] font-bold text-[#101828] mb-1.5">Never miss the right opportunity</h3>
                <p className="text-[12px] text-[#475467] leading-relaxed mb-4">
                  Get notified when new AI jobs match your interests and skills.
                </p>
                <button className="w-full py-2.5 text-center text-sm font-bold text-white bg-[#F2135D] rounded-lg hover:bg-[#E01053] transition-colors">
                  Create job alert
                </button>
              </div>

            </div>
            
          </div>

          {/* ── FOOTER CTA ────────────────────────────────────────── */}
          <section className="rounded-3xl overflow-hidden mb-10 relative"
            style={{ background: "linear-gradient(135deg, #FF5A5F 0%, #C0392B 55%, #7B0000 100%)" }}>
            <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" aria-hidden="true">
              <defs>
                <pattern id="ctadots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1.5" fill="white"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#ctadots)"/>
            </svg>
            <div className="relative z-10 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-[clamp(22px,3.5vw,36px)] font-black text-white leading-tight mb-3">
                  Stay ahead in<br/>the AI economy.
                </h2>
                <p className="text-[14px] mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
                  Join thousands of founders, investors and researchers who rely on GraphOne for real-time AI insights.
                </p>
                <Link href="/auth/signup"
                  className="inline-flex items-center gap-2 bg-white text-[13px] font-bold px-6 py-3 rounded-xl hover:bg-[#F5F5F5] transition-colors"
                  style={{ color: "#FF5A5F" }}>
                  Create account
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-5 col-span-1">
                {[
                  { label: "Real-time Data", desc: "Live updates on funding, companies and markets.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
                  { label: "Advanced Filters", desc: "Powerful search and custom analytics.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/></svg> },
                  { label: "Global Coverage", desc: "Comprehensive data across 98 countries.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
                  { label: "Save & Track", desc: "Bookmark and get alerts on what matters.",
                    icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> },
                ].map(f => (
                  <div key={f.label}>
                    <span className="mb-1.5 block">{f.icon}</span>
                    <p className="text-[12px] font-bold text-white mb-1">{f.label}</p>
                    <p className="text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          
        </div>
      </div>
    </div>
  );
} 
