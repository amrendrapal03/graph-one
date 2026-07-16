"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

// ─── Slug Helper Functions ───────────────────────────────────────────────────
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

export const getJobSlug = (title: string, company: string, id: string) => {
  const t = title ? slugify(title) : "job";
  const c = company ? slugify(company) : "company";
  return `${t}-${c}-${id}`;
};

// ─── Data Types ──────────────────────────────────────────────────────────────
export interface Job {
  id: string;
  title: string;
  company: string;
  logo: React.ReactNode;
  logoUrl?: string | null;
  description?: string | null;
  requirements?: string | null;
  companySlug?: string | null;
  workMode: string;
  location: string;
  extraLocations?: string;
  salary: string;
  equity?: string;
  postedTime: string;
  slug?: string;
  sourceUrl?: string;
  type?: string;
  category?: "engineering" | "product" | "design" | "sales" | "marketing" | "other";
}

export interface JobPosition {
  id: string;
  title: string;
  type: string;
  salary: string;
  location: string;
  experience?: string;
  equity?: string;
  postedTime: string;
  category: "engineering" | "product" | "design" | "sales" | "marketing" | "other";
  slug?: string;
  sourceUrl?: string;
  logoUrl?: string | null;
  description?: string | null;
  requirements?: string | null;
  companySlug?: string | null;
}

export interface CompanyHiring {
  id: string;
  name: string;
  logo: React.ReactNode;
  tagline: string;
  size: string;
  badges: string[];
  jobs: JobPosition[];
}


// ─── SVG Icons ───
const SalaryIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#98a2b3] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#98a2b3] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

const ExperienceIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#98a2b3] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a2.25 2.25 0 00-1.5-2.136L12 9.375 4.875 12.014a2.25 2.25 0 00-1.5 2.136m16.5 0v-4.667a2.25 2.25 0 00-1.5-2.136L12 4.875 4.875 7.514a2.25 2.25 0 00-1.5 2.136v4.667" />
  </svg>
);

const EquityIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#98a2b3] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
  </svg>
);

const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg width="15" height="15" fill={filled ? "#f2135d" : "none"} stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="text-[#f2135d] flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

// ─── Startup Card Logos (64x64) ───
const OpenAILogo = () => (
  <div className="w-16 h-16 rounded-[18px] bg-[#000000] flex items-center justify-center shadow-sm flex-shrink-0">
    <svg viewBox="0 0 24 24" width="34" height="34" fill="white">
      <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
    </svg>
  </div>
);

const AnthropicLogo = () => (
  <div className="w-16 h-16 rounded-[18px] bg-[#f9f6f0] flex items-center justify-center shadow-sm flex-shrink-0">
    <svg viewBox="0 0 24 24" width="34" height="34" fill="#191919">
      <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
    </svg>
  </div>
);

const CursorLogo = () => (
  <div className="w-16 h-16 rounded-[18px] bg-[#0a0a0a] flex items-center justify-center shadow-sm flex-shrink-0">
    <svg viewBox="0 0 24 24" width="32" height="32" fill="white">
      <path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z" />
    </svg>
  </div>
);

const MistralLogo = () => (
  <div className="w-16 h-16 rounded-[18px] bg-[#fa500f] flex items-center justify-center shadow-sm flex-shrink-0">
    <svg viewBox="0 0 190.141 135" width="44" height="44" fill="white">
      <path d="M27.153 0h27.169v27.089H27.153zM135.815 0h27.169v27.089h-27.169z"/>
      <path d="M27.153 27.091h54.329V54.18H27.153zM108.661 27.091h54.329V54.18h-54.329z"/>
      <path d="M27.153 54.168h135.819v27.089H27.153z"/>
      <path d="M27.153 81.259h27.169v27.09H27.153zM81.492 81.259h27.169v27.09H81.492zM135.815 81.259h27.169v27.09h-27.169z"/>
      <path d="M-.001 108.339h81.489v27.09H-.001zM108.661 108.339h81.498v27.09h-81.498z"/>
    </svg>
  </div>
);

// ─── Job Row Logos (42x42) ───
const rowLogos = {
  smartverify: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#0f172a] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 11 2 2 4-4" />
      </svg>
    </div>
  ),
  lexi: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#4f46e5] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
        <path d="M6 6h10M6 10h10" />
      </svg>
    </div>
  ),
  generalmedicine: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#14b8a6] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M12 5v14M5 12h14" fill="none" />
      </svg>
    </div>
  ),
  jerry: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#ef4444] flex items-center justify-center flex-shrink-0 select-none">
      <span className="text-[20px] font-black text-white font-sans lowercase">j</span>
    </div>
  ),
  vidmob: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#10b981] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 7a2 2 0 0 0-2.45-1.45L16 7V5a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2l4.55 1.45A2 2 0 0 0 23 17V7Z" />
        <polygon points="6 9 11 12 6 15 6 9" fill="white" />
      </svg>
    </div>
  ),
  crosby: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#1e293b] flex items-center justify-center flex-shrink-0 select-none">
      <span className="text-[18px] font-extrabold text-white tracking-wide">C</span>
    </div>
  ),
  traba: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#000000] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    </div>
  ),
  permitflow: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#2563eb] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    </div>
  ),
  sardine: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#e0f2fe] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20M12 2v20" />
      </svg>
    </div>
  ),
  skylight: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#0284c7] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    </div>
  ),
  corvee: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#ea580c] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    </div>
  ),
  workshop: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#059669] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    </div>
  ),
  kolo: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#ff7a00] flex items-center justify-center flex-shrink-0 select-none">
      <span className="text-[18px] font-black text-white font-sans uppercase">K</span>
    </div>
  ),
  productai: (
    <div className="w-[42px] h-[42px] rounded-lg bg-[#f2135d] flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    </div>
  ),
  openai: (
    <div className="w-[42px] h-[42px] rounded-lg bg-black flex items-center justify-center flex-shrink-0 select-none">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
        <path d="M22.28 9.82a6 6 0 00-.51-4.91 6.05 6.05 0 00-6.51-2.9A6.07 6.07 0 0011.27 4.9a6 6 0 00-4 2.9 6.05 6.05 0 00.74 7.1 5.98 5.98 0 00.51 4.91 6.05 6.05 0 006.51 2.9 6.07 6.07 0 004-2.9 6 6 0 004-2.9 6.05 6.05 0 00-.75-7.1z"/>
      </svg>
    </div>
  )
};

// ─── Directory Detail Page Company Logos (SVG) ───
const SmartVerifyLogoDetail = () => (
  <div className="w-12 h-12 rounded-xl bg-[#0f172a] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 11 2 2 4-4" />
    </svg>
  </div>
);

const FutureFitLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#eff6ff] flex items-center justify-center flex-shrink-0 border border-[#d0e2ff] shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#2563eb" />
    </svg>
  </div>
);

const AtaraxisLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-white border border-[#eaecf0] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4.5 16.5-1.5 3c-.5.5-1 1-1 2s.5 1.5 1.5 1.5 1.5-.5 2-1l3-1.5" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
    </svg>
  </div>
);

const SardineLogoDetail = () => (
  <div className="w-12 h-12 rounded-xl bg-[#e0f2fe] flex items-center justify-center flex-shrink-0 border border-[#bae6fd] shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12c4-8 16-8 20 0-4 8-16 8-20 0z" />
      <circle cx="18" cy="12" r="1" fill="#0284c7" />
    </svg>
  </div>
);

const BetterBasketLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#ffeedb] border border-[#ffd8b3] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  </div>
);

const DomaLogoDetail = () => (
  <div className="w-12 h-12 rounded-xl bg-[#1e3a8a] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  </div>
);

const AgaveLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 100 100" width="28" height="28" fill="none" stroke="#16a34a" strokeWidth="8" strokeLinecap="round">
      <path d="M50 85 V20 M50 85 C30 70, 25 45, 30 30 M50 85 C70 70, 75 45, 70 30" />
    </svg>
  </div>
);

const FayLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#fce7f3] border border-[#fbcfe8] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#db2777" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
      <path d="M12 6V18M6 12H18" />
    </svg>
  </div>
);

const HealthDataAtlasLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7" />
      <path d="M16 16v1a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-1M12 5V21" />
    </svg>
  </div>
);

const PronexusLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#eff6ff] border border-[#bfdbfe] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  </div>
);

const BoomLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#fff0f2] border border-[#ffd0db] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#f2135d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  </div>
);

const JustAppraisedLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-[#e0f7fa] flex items-center justify-center flex-shrink-0 border border-[#b2ebf2] shadow-sm select-none">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00838f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <line x1="9" y1="22" x2="9" y2="16" />
      <line x1="15" y1="22" x2="15" y2="16" />
    </svg>
  </div>
);

// ─── Main Dashboard Job Dataset ───
export const TRENDING_JOBS: Job[] = [
  { id: "t1", title: "Principal Backend Engineer (Distributed Systems & Control Planes)", company: "SmartVerify.ai", logo: rowLogos.smartverify, workMode: "Remote only", location: "United States", extraLocations: "+1 more", salary: "$140K–$175K CAD", postedTime: "today" },
  { id: "t2", title: "Founding Software Engineer", company: "Lexi", logo: rowLogos.lexi, workMode: "In office", location: "Boston", extraLocations: "+1 more", salary: "$100K–$150K", equity: "0.1%–1.5%", postedTime: "today" },
  { id: "t3", title: "Frontend Engineer (Boston)", company: "General Medicine", logo: rowLogos.generalmedicine, workMode: "Boston", location: "Boston", salary: "$150K–$225K", postedTime: "today" },
  { id: "t4", title: "Associate, BizOps & Analytics", company: "Jerry.ai", logo: rowLogos.jerry, workMode: "Remote", location: "New York", salary: "$85K–$130K", postedTime: "today" },
  { id: "t5", title: "Senior Account Manager", company: "VidMob", logo: rowLogos.vidmob, workMode: "Remote", location: "New York", salary: "$120K–$130K", postedTime: "today" },
];

export const ENGINEERING_JOBS: Job[] = [
  { id: "e1", title: "Full-Stack Engineer (Boston)", company: "General Medicine", logo: rowLogos.generalmedicine, workMode: "Boston", location: "Boston", salary: "$150K–$225K", postedTime: "today" },
  { id: "e2", title: "Staff Frontend Engineer", company: "Crosby", logo: rowLogos.crosby, workMode: "In office", location: "New York City", salary: "$220k–$300k", postedTime: "today" },
  { id: "e3", title: "Senior Software Engineer (AI Agents)", company: "Traba", logo: rowLogos.traba, workMode: "New York City", location: "San Francisco", salary: "$200k–$240k", equity: "0.08%–0.16%", postedTime: "today" },
  { id: "e4", title: "Forward Deployed Engineer", company: "PermitFlow", logo: rowLogos.permitflow, workMode: "New York City", location: "New York City", salary: "$120k–$240k", postedTime: "today" },
  { id: "e5", title: "Senior Software Engineer", company: "Sardine", logo: rowLogos.sardine, workMode: "Remote", location: "United States", salary: "$170k–$170k", postedTime: "today" },
];

export const PRODUCT_JOBS: Job[] = [
  { id: "p1", title: "Associate, Business Operations - Product Management", company: "Jerry.ai", logo: rowLogos.jerry, workMode: "Remote", location: "Toronto", salary: "$110k–$140k", postedTime: "today" },
  { id: "p2", title: "Senior Product Manager (AI Agents)", company: "Traba", logo: rowLogos.traba, workMode: "New York City", location: "San Francisco", salary: "$180k–$210k", postedTime: "today" },
  { id: "p3", title: "Product Manager", company: "Skylight", logo: rowLogos.skylight, workMode: "Remote", location: "Remote", salary: "$200k–$240k", postedTime: "today" },
  { id: "p4", title: "Product Manager", company: "Corvee", logo: rowLogos.corvee, workMode: "San Francisco", location: "San Francisco", salary: "$200k–$200k", postedTime: "1 day ago" },
  { id: "p5", title: "Founding Head of Product", company: "Workshop Ventures", logo: rowLogos.workshop, workMode: "Remote only", location: "United States", salary: "$175k–$200k", postedTime: "3 days ago" },
];

export const DESIGN_JOBS: Job[] = [
  { id: "d1", title: "Founding Designer — AI-Native Consumer Experience", company: "Product.ai", logo: rowLogos.productai, workMode: "In office", location: "Los Angeles", salary: "$225k–$300k", equity: "1.0%–5.0%", postedTime: "1 week ago" },
  { id: "d2", title: "Founding Designer", company: "kolo", logo: rowLogos.kolo, workMode: "Remote only", location: "Canada", extraLocations: "+3 more", salary: "$150k–$200k", equity: "0.5%–2.5%", postedTime: "2 weeks ago" },
];

// ─── Company-Grouped Detailed Dataset for Directory Page ───
export const COMPANY_JOBS: CompanyHiring[] = [
  {
    id: "c1",
    name: "FutureFit AI",
    logo: <FutureFitLogo />,
    tagline: "AI-powered GPS for your Career",
    size: "11-50 Employees",
    badges: ["Responds within two weeks", "B2B", "Early Stage", "+1"],
    jobs: [
      {
        id: "cj1",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$150k - $185k",
        location: "Remote - New York City",
        postedTime: "6 days ago",
        category: "engineering"
      },
      {
        id: "cj2",
        title: "Product Manager",
        type: "Full-time",
        salary: "$130k - $160k",
        location: "Remote - New York",
        postedTime: "3 days ago",
        category: "product"
      }
    ]
  },
  {
    id: "c2",
    name: "Ataraxis AI",
    logo: <AtaraxisLogo />,
    tagline: "Transforming cancer care with AI precision medicine",
    size: "11-50 Employees",
    badges: ["Top 10% of responders", "Responds within a week", "B2C", "+1"],
    jobs: [
      {
        id: "cj3",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$110k - $180k",
        location: "New York",
        postedTime: "3 days ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c3",
    name: "Sardine",
    logo: <SardineLogoDetail />,
    tagline: "On a mission to make payments instant, global, and risk-free",
    size: "51-200 Employees",
    badges: ["Security Stage", "Top Investors", "+2"],
    jobs: [
      {
        id: "cj4",
        title: "Senior Software Engineer",
        type: "Full-time",
        salary: "$170k - $170k",
        location: "Remote - United States",
        postedTime: "today",
        category: "engineering"
      },
      {
        id: "cj5",
        title: "Staff Software Engineer - Compliance",
        type: "Full-time",
        salary: "$190k - $275k",
        location: "Remote - United States",
        postedTime: "1 month ago",
        category: "engineering"
      },
      {
        id: "cj6",
        title: "Engineering Manager - Banking",
        type: "Full-time",
        salary: "$240k - $270k",
        location: "Remote - United States",
        postedTime: "1 month ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c4",
    name: "BetterBasket",
    logo: <BetterBasketLogo />,
    tagline: "AI agents for grocery",
    size: "1-10 Employees",
    badges: ["Top 5% of responders", "Responds within a few days"],
    jobs: [
      {
        id: "cj7",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$120k - $160k",
        equity: "0.5% - 2.0%",
        location: "In office - San Francisco",
        postedTime: "3 weeks ago",
        category: "engineering"
      },
      {
        id: "cj7_sales",
        title: "Account Executive",
        type: "Full-time",
        salary: "$80k - $110k",
        location: "In office - San Francisco",
        postedTime: "2 weeks ago",
        category: "sales"
      }
    ]
  },
  {
    id: "c5",
    name: "Doma",
    logo: <DomaLogoDetail />,
    tagline: "Machine intelligence making residential real estate simple and efficient",
    size: "1001-5000 Employees",
    badges: ["Responds within two weeks", "B2B", "Public Stage", "+1"],
    jobs: [
      {
        id: "cj8",
        title: "Senior Software Engineer",
        type: "Full-time",
        salary: "$110k - $200k",
        location: "San Francisco",
        postedTime: "4 days ago",
        category: "engineering"
      },
      {
        id: "cj9",
        title: "Senior Product Manager",
        type: "Full-time",
        salary: "$150k - $190k",
        location: "San Francisco",
        postedTime: "5 days ago",
        category: "product"
      }
    ]
  },
  {
    id: "c6",
    name: "Agave API",
    logo: <AgaveLogo />,
    tagline: "Field and finance, finally in sync",
    size: "11-50 Employees",
    badges: ["Top 5% of responders", "Responds within a few days", "Early Stage", "+2"],
    jobs: [
      {
        id: "cj10",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$130k - $210k",
        equity: "0.05% - 0.2%",
        location: "In office - San Francisco",
        experience: "1 year of exp",
        postedTime: "3 weeks ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c7",
    name: "Fay",
    logo: <FayLogo />,
    tagline: "The all-in-one vertical AI platform for preventative care",
    size: "51-200 Employees",
    badges: ["B2C", "Growth Stage", "Valuation $500M+"],
    jobs: [
      {
        id: "cj11",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$165k - $250k",
        location: "Remote - New York City",
        postedTime: "2 weeks ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c8",
    name: "Health Data Atlas",
    logo: <HealthDataAtlasLogo />,
    tagline: "We provide market intelligence to the healthcare industry",
    size: "1-10 Employees",
    badges: ["Top 5% of responders", "Responds within a few days", "B2B", "+1"],
    jobs: [
      {
        id: "cj12",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$100k - $150k",
        equity: "0.1% - 1.0%",
        location: "In office - Atlanta",
        experience: "2 years of exp",
        postedTime: "2 weeks ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c9",
    name: "Pronexus",
    logo: <PronexusLogo />,
    tagline: "Autonomous AI Agents for Expert Sourcing",
    size: "11-50 Employees",
    badges: ["B2B", "Early Stage"],
    jobs: [
      {
        id: "cj13",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$155k - $215k",
        location: "San Francisco",
        postedTime: "today",
        category: "engineering"
      },
      {
        id: "cj14",
        title: "Senior Software Engineer",
        type: "Full-time",
        salary: "$160k - $200k",
        equity: "0.25% - 0.5%",
        location: "In office - New York City",
        experience: "3 years of exp",
        postedTime: "3 weeks ago",
        category: "engineering"
      },
      {
        id: "cj15",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$180k - $220k",
        location: "Remote only - United States",
        experience: "3 years of exp",
        postedTime: "4 weeks ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c10",
    name: "Boom",
    logo: <BoomLogo />,
    tagline: "Modern rental financial services for property managers and renters",
    size: "11-50 Employees",
    badges: ["B2C", "Early Stage", "Growing fast"],
    jobs: [
      {
        id: "cj16",
        title: "Senior Software Engineer",
        type: "Full-time",
        salary: "$130k - $200k",
        equity: "0.01% - 0.15%",
        location: "Austin",
        postedTime: "5 days ago",
        category: "engineering"
      },
      {
        id: "cj17",
        title: "QA Engineer",
        type: "Full-time",
        salary: "$70k - $95k",
        equity: "0.02% - 0.09%",
        location: "Austin",
        postedTime: "3 weeks ago",
        category: "engineering"
      }
    ]
  },
  {
    id: "c11",
    name: "Just Appraised",
    logo: <JustAppraisedLogo />,
    tagline: "Machine learning for local government property tax assessor offices",
    size: "11-50 Employees",
    badges: ["B2B", "Early Stage", "Actively hiring"],
    jobs: [
      {
        id: "cj18",
        title: "Software Engineer",
        type: "Full-time",
        salary: "$120k - $160k",
        location: "Remote - United States",
        postedTime: "today",
        category: "engineering"
      }
    ]
  }
];

// ─── Bookmark / Folder Icon for Save button ───
const BookmarkIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg width="15" height="15" fill={filled ? "#f2135d" : "none"} stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="text-[#f2135d] flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.022H6.407a2.22 2.22 0 00-2.222 2.222v15.734c0 .89 1.012 1.393 1.72 0.85l6.095-4.675 6.095 4.675c.708.543 1.72.04 1.72-0.85V5.244a2.22 2.22 0 00-2.222-2.222z"/>
  </svg>
);

const InitialAvatar = ({ initials, bg = "bg-[#fff0f2]", text = "text-[#f2135d]" }: { initials: string; bg?: string; text?: string }) => (
  <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center font-extrabold text-[12.5px] ${text} shadow-sm border border-[#fff0f2] flex-shrink-0 select-none`}>
    {initials}
  </div>
);

const COMPANY_DETAILS: Record<string, {
  tagline: string;
  size: string;
  badges: string[];
  about: string;
  fundingTotal: string;
  fundingRounds: number;
  latestRoundAmount: string;
  latestRoundName: string;
  latestRoundDate: string;
  hiringContact: { name: string; role: string; initials: string };
  founders: { name: string; role: string; location: string; initials: string }[];
}> = {
  "FutureFit AI": {
    tagline: "AI-powered GPS for career transitions",
    size: "11-50 Employees",
    badges: ["California", "$10.1M", "Internet", "AI, SaaS", "EdTech", "Growing fast", "Top Investors", "B2B"],
    about: "FutureFit AI is building the AI-powered GPS for career transitions. We partner with Fortune 500 companies, governments, and workforce boards to guide individuals through career navigation, retraining, and job placement.",
    fundingTotal: "$10.1M",
    fundingRounds: 2,
    latestRoundAmount: "$5,600,000",
    latestRoundName: "Strategic Round",
    latestRoundDate: "Apr 2026",
    hiringContact: { name: "Chloe Dupont", role: "Talent Acquisition", initials: "CD" },
    founders: [
      { name: "Hamoon Ekhtiari", role: "Founder & CEO", location: "New York City", initials: "HE" },
      { name: "Terralynn Forsyth", role: "Co-Founder", location: "New York City", initials: "TF" },
      { name: "Zeeshan Shahid", role: "Co-Founder", location: "New York City", initials: "ZS" }
    ]
  },
  "Ataraxis AI": {
    tagline: "AI-powered diagnostic tools for clinical oncology",
    size: "11-50 Employees",
    badges: ["California", "$24.4M", "Biotech", "AI, Healthcare", "SaaS", "Top Responders", "B2C"],
    about: "Ataraxis AI leverages computational pathology and advanced deep learning models (such as Kestrel) to predict immunotherapy response and treatment outcomes in clinical oncology, helping oncologists select optimal therapies.",
    fundingTotal: "$24.4M",
    fundingRounds: 2,
    latestRoundAmount: "$20,400,000",
    latestRoundName: "Series A",
    latestRoundDate: "Mar 2025",
    hiringContact: { name: "Libby Odegaard", role: "HR Employee", initials: "LO" },
    founders: [
      { name: "Jan Witowski", role: "Founder & CEO", location: "San Francisco", initials: "JW" },
      { name: "Krzysztof Geras", role: "Co-Founder & CTO", location: "New York", initials: "KG" }
    ]
  },
  "Sardine": {
    tagline: "Real-time fraud prevention and compliance infrastructure",
    size: "51-200 Employees",
    badges: ["California", "$75.2M", "Fintech", "Security", "Fraud Detection", "Top Investors", "B2B"],
    about: "Sardine builds fraud prevention and compliance infrastructure for fintechs and Web3 companies. We provide real-time risk scoring for account openings, funding events, and payment transactions.",
    fundingTotal: "$75.2M",
    fundingRounds: 3,
    latestRoundAmount: "$51,000,000",
    latestRoundName: "Series B",
    latestRoundDate: "Sep 2022",
    hiringContact: { name: "Sarah Kim", role: "Head of Recruiting", initials: "SK" },
    founders: [
      { name: "Soups Ranjan", role: "CEO & Founder", location: "San Francisco", initials: "SR" },
      { name: "Zahid Sheikh", role: "CTO & Founder", location: "San Francisco", initials: "ZS" }
    ]
  },
  "BetterBasket": {
    tagline: "AI-powered grocery pricing and promotion optimization",
    size: "1-10 Employees",
    badges: ["California", "$500k", "Retail Tech", "AI Agents", "SaaS", "Seed Stage", "B2B"],
    about: "BetterBasket builds artificial intelligence agents that enable grocery stores and supermarkets to dynamically optimize pricing, forecast demand, and reduce food waste in real-time.",
    fundingTotal: "$500,000",
    fundingRounds: 1,
    latestRoundAmount: "$500,000",
    latestRoundName: "Pre-Seed Round",
    latestRoundDate: "Jan 2024",
    hiringContact: { name: "Marcus Watson", role: "Co-Founder", initials: "MW" },
    founders: [
      { name: "Leon Zhang", role: "Co-Founder & CEO", location: "San Francisco", initials: "LZ" },
      { name: "Vagelis Viskadouros", role: "Co-Founder & CTO", location: "San Francisco", initials: "VV" }
    ]
  },
  "Doma": {
    tagline: "Machine intelligence streamlining title and escrow real estate closings",
    size: "1001-5000 Employees",
    badges: ["California", "Real Estate", "AI, SaaS", "Public Stage", "Growing fast", "Top Investors"],
    about: "Doma uses machine learning to streamline the residential real estate closing process, automating title insurance underwriting, escrow services, and closing documentation to reduce costs and delays.",
    fundingTotal: "$230M",
    fundingRounds: 5,
    latestRoundAmount: "$150,000,000",
    latestRoundName: "Debt Financing",
    latestRoundDate: "Jan 2021",
    hiringContact: { name: "Robert Vance", role: "Director of Talent", initials: "RV" },
    founders: [
      { name: "Max Simkoff", role: "Founder & CEO", location: "San Francisco", initials: "MS" }
    ]
  },
  "Agave API": {
    tagline: "Unified API integrations for construction technology",
    size: "11-50 Employees",
    badges: ["California", "$3.5M", "Construction Tech", "API Platform", "SaaS", "Early Stage", "B2B"],
    about: "Agave API provides unified API integrations for construction software. We connect project management, scheduling, and accounting tools in the cloud to keep construction teams aligned.",
    fundingTotal: "$3.5M",
    fundingRounds: 2,
    latestRoundAmount: "$3,000,000",
    latestRoundName: "Seed Round",
    latestRoundDate: "Nov 2022",
    hiringContact: { name: "Linus Chen", role: "Co-Founder", initials: "LC" },
    founders: [
      { name: "Tom Reno", role: "Co-Founder", location: "San Francisco", initials: "TR" },
      { name: "John Zucchi", role: "Co-Founder", location: "San Francisco", initials: "JZ" },
      { name: "Pooria Azimi", role: "Co-Founder", location: "San Francisco", initials: "PA" },
      { name: "Samantha Zhang", role: "Co-Founder", location: "San Francisco", initials: "SZ" }
    ]
  },
  "Fay": {
    tagline: "Insurance-covered dietetics and preventative care platform",
    size: "51-200 Employees",
    badges: ["California", "$75M", "Digital Health", "AI, Dietetics", "Growth Stage", "B2C"],
    about: "Fay connects patients with registered dietitians covered by health insurance. Our vertical AI platform guides patients through clinical nutrition therapy to manage diabetes, PCOS, and gut health.",
    fundingTotal: "$75M",
    fundingRounds: 3,
    latestRoundAmount: "$50,000,000",
    latestRoundName: "Series B",
    latestRoundDate: "Feb 2025",
    hiringContact: { name: "Emily Watson", role: "Lead Recruiter", initials: "EW" },
    founders: [
      { name: "Sammy Faycurry", role: "Founder & CEO", location: "New York City", initials: "SF" },
      { name: "Mark Stefanski", role: "Co-Founder", location: "New York City", initials: "MS" }
    ]
  },
  "Health Data Atlas": {
    tagline: "Market intelligence data platform for the healthcare industry",
    size: "1-10 Employees",
    badges: ["California", "Bootstrapped", "Healthcare Tech", "Data Intelligence", "B2B", "Seed Stage"],
    about: "Health Data Atlas aggregates and analyzes vast healthcare datasets to provide insights and market intelligence for healthcare providers, insurers, and medical device manufacturers.",
    fundingTotal: "Bootstrapped",
    fundingRounds: 0,
    latestRoundAmount: "N/A",
    latestRoundName: "N/A",
    latestRoundDate: "N/A",
    hiringContact: { name: "Lina Vance", role: "Lead Recruiter", initials: "LV" },
    founders: [
      { name: "Michael Stratton", role: "Founder & CEO", location: "Atlanta", initials: "MS" }
    ]
  },
  "Pronexus": {
    tagline: "Autonomous AI agents for expert sourcing and corporate research",
    size: "11-50 Employees",
    badges: ["California", "Venture Backed", "AI Agents", "HR Tech", "SaaS", "Early Stage", "B2B"],
    about: "Pronexus builds autonomous AI agents that identify, screen, and schedule top industry experts for consulting engagements and corporate research studies, saving hours of manual sourcing.",
    fundingTotal: "Venture Backed",
    fundingRounds: 1,
    latestRoundAmount: "Undisclosed",
    latestRoundName: "Seed Round",
    latestRoundDate: "Jan 2025",
    hiringContact: { name: "Jason Chen", role: "Technical Recruiter", initials: "JC" },
    founders: [
      { name: "Tom Myers", role: "Founder & CEO", location: "New York City", initials: "TM" },
      { name: "Erica Dippold", role: "Co-Founder & CTO", location: "New York City", initials: "ED" }
    ]
  },
  "Boom": {
    tagline: "Rent credit reporting and financial services for renters",
    size: "11-50 Employees",
    badges: ["California", "$5.6M", "PropTech", "Fintech", "Rent Reporting", "Early Stage", "B2C"],
    about: "Boom builds rental financial services, allowing renters to build credit by reporting rent payments to major credit bureaus. We help property managers improve tenant retention and collection rates.",
    fundingTotal: "$5.6M",
    fundingRounds: 2,
    latestRoundAmount: "$4,500,000",
    latestRoundName: "Seed Round",
    latestRoundDate: "Jun 2023",
    hiringContact: { name: "Marcus Stone", role: "Recruiter", initials: "MS" },
    founders: [
      { name: "Rob Whiting", role: "Founder & CEO", location: "Austin", initials: "RW" },
      { name: "Kirill Moizik", role: "Co-Founder", location: "Austin", initials: "KM" }
    ]
  },
  "Just Appraised": {
    tagline: "Machine learning for local government property tax assessor offices",
    size: "11-50 Employees",
    badges: ["California", "$10M", "GovTech", "Machine Learning", "SaaS", "Early Stage", "B2B"],
    about: "Just Appraised uses machine learning algorithms to automate real estate transfer processing and data collection for local government property tax assessor offices, optimizing revenue cycles.",
    fundingTotal: "$10M",
    fundingRounds: 2,
    latestRoundAmount: "$7,000,000",
    latestRoundName: "Series A",
    latestRoundDate: "Jul 2024",
    hiringContact: { name: "David Evans", role: "Co-Founder", initials: "DE" },
    founders: [
      { name: "David Evans", role: "Co-Founder & CEO", location: "San Francisco", initials: "DE" }
    ]
  },
  "SmartVerify.ai": {
    tagline: "AI security egress control plane for enterprise GenAI data",
    size: "11-50 Employees",
    badges: ["California", "Accelerator Backed", "AI, FinTech", "B2B", "Early Stage"],
    about: "SmartVerify.ai builds an egress control plane and autonomous guardrails to secure enterprise data in the Generative AI era. The company is actively recruiting design partners.",
    fundingTotal: "Accelerator Backed",
    fundingRounds: 0,
    latestRoundAmount: "N/A",
    latestRoundName: "WTIA Founder Cohort",
    latestRoundDate: "Jun 2026",
    hiringContact: { name: "Sarah Kim", role: "Talent Partner", initials: "SK" },
    founders: [
      { name: "Kajal Deepak", role: "Founder & CEO", location: "Seattle", initials: "KD" }
    ]
  },
  "Lexi": {
    tagline: "AI associates for corporate law workflows",
    size: "1-10 Employees",
    badges: ["Boston", "$500k", "AI, LegalTech", "B2B", "Seed Stage"],
    about: "Lexi builds AI legal associates that integrate into law firm workflows to automate drafting, review, and corporate document management.",
    fundingTotal: "$500k",
    fundingRounds: 1,
    latestRoundAmount: "$500,000",
    latestRoundName: "YC Seed Round",
    latestRoundDate: "Sep 2025",
    hiringContact: { name: "Emily Watson", role: "Talent Partner", initials: "EW" },
    founders: [
      { name: "Harshit Garg", role: "Founder & CEO", location: "San Francisco", initials: "HG" },
      { name: "Kiran Mohan", role: "Co-Founder", location: "San Francisco", initials: "KM" }
    ]
  },
  "General Medicine": {
    tagline: "Online direct consumer marketplace for medical services",
    size: "11-50 Employees",
    badges: ["Boston", "$32M", "Healthcare", "SaaS", "Growth Stage", "B2B"],
    about: "General Medicine operates an online marketplace for medical services, offering a hybrid model that connects users to telehealth consultations, specialist bookings, lab tests, and imaging.",
    fundingTotal: "$32M",
    fundingRounds: 2,
    latestRoundAmount: "$32,000,000",
    latestRoundName: "Series A",
    latestRoundDate: "Mar 2024",
    hiringContact: { name: "Chloe Dupont", role: "Talent Acquisition", initials: "CD" },
    founders: [
      { name: "TJ Parker", role: "Founder & CEO", location: "Boston", initials: "TP" },
      { name: "Elliot Cohen", role: "Co-Founder", location: "Boston", initials: "EC" }
    ]
  },
  "Jerry.ai": {
    tagline: "The all-car super app for insurance and loans",
    size: "51-200 Employees",
    badges: ["California", "$135M", "Fintech", "Consumer App", "Scale Stage"],
    about: "Jerry.ai is an all-car super app that helps drivers manage insurance, loans, maintenance, and diagnostics with ease. We use AI to compare rates and save users hundreds annually.",
    fundingTotal: "$135M",
    fundingRounds: 4,
    latestRoundAmount: "$75,000,000",
    latestRoundName: "Series C",
    latestRoundDate: "Sep 2023",
    hiringContact: { name: "Marcus Chen", role: "Talent Lead", initials: "MC" },
    founders: [
      { name: "Art Agrawal", role: "CEO & Founder", location: "San Francisco", initials: "AA" },
      { name: "Lina Zhang", role: "Co-Founder", location: "San Francisco", initials: "LZ" }
    ]
  },
  "VidMob": {
    tagline: "Creative data and performance analytics for video ads",
    size: "201-500 Employees",
    badges: ["New York", "$200M", "AdTech", "AI Analytics", "Scale Stage", "B2B"],
    about: "VidMob is a creative data and intelligence platform that helps brands analyze and optimize the performance of their advertising creative.",
    fundingTotal: "$200M",
    fundingRounds: 6,
    latestRoundAmount: "$110,000,000",
    latestRoundName: "Series D",
    latestRoundDate: "Aug 2022",
    hiringContact: { name: "Sarah Kim", role: "Recruiter", initials: "SK" },
    founders: [
      { name: "Alex Collmer", role: "CEO & Founder", location: "New York", initials: "AC" },
      { name: "Craig Coblenz", role: "Co-Founder", location: "New York", initials: "CC" },
      { name: "Jason Donnell", role: "Co-Founder", location: "New York", initials: "JD" }
    ]
  },
  "Crosby": {
    tagline: "Hybrid AI law firm for contract review and negotiation",
    size: "11-50 Employees",
    badges: ["New York", "$85.8M", "LegalTech", "AI Legal", "SaaS", "Early Stage"],
    about: "Crosby is a hybrid AI law firm that combines proprietary AI agents with in-house lawyers to provide contract review and negotiation services.",
    fundingTotal: "$85.8M",
    fundingRounds: 3,
    latestRoundAmount: "$60,000,000",
    latestRoundName: "Series B",
    latestRoundDate: "Mar 2026",
    hiringContact: { name: "Jason Chen", role: "HR Partner", initials: "JC" },
    founders: [
      { name: "Ryan Daniels", role: "Co-Founder & CEO", location: "New York", initials: "RD" },
      { name: "John Sarihan", role: "Co-Founder & CTO", location: "New York", initials: "JS" }
    ]
  },
  "Traba": {
    tagline: "Marketplace connecting light industrial businesses with workers",
    size: "51-200 Employees",
    badges: ["New York", "$43.6M", "Marketplace", "Staffing", "Logistics", "Top Investors"],
    about: "Traba connects warehouses, distribution centers, and event venues with vetted, reliable, and available workers, automating schedules and payroll.",
    fundingTotal: "$43.6M",
    fundingRounds: 3,
    latestRoundAmount: "$22,000,000",
    latestRoundName: "Series A2",
    latestRoundDate: "Oct 2023",
    hiringContact: { name: "Sarah Robinson", role: "HR Manager", initials: "SR" },
    founders: [
      { name: "Mike Shebat", role: "Co-Founder & CEO", location: "New York", initials: "MS" },
      { name: "Akshay Buddiga", role: "Co-Founder", location: "New York", initials: "AB" },
      { name: "Gonzalo De Mujica", role: "Co-Founder", location: "New York", initials: "GM" },
      { name: "Kyle Beery", role: "Co-Founder", location: "New York", initials: "KB" }
    ]
  },
  "PermitFlow": {
    tagline: "Automating commercial construction permitting for builders",
    size: "11-50 Employees",
    badges: ["New York", "$91M", "PropTech", "SaaS", "Early Stage", "B2B"],
    about: "PermitFlow builds software to automate and streamline construction permitting, reducing processing times for general contractors, developers, and architects.",
    fundingTotal: "$91M",
    fundingRounds: 3,
    latestRoundAmount: "$54,000,000",
    latestRoundName: "Series B",
    latestRoundDate: "Dec 2025",
    hiringContact: { name: "Jason Chen", role: "Technical Recruiter", initials: "JC" },
    founders: [
      { name: "Francis Thumpasery", role: "Founder & CEO", location: "New York", initials: "FT" },
      { name: "Samuel Lam", role: "Co-Founder & CTO", location: "New York", initials: "SL" }
    ]
  },
  "Skylight": {
    tagline: "Digital platform for managing home remodeling projects",
    size: "11-50 Employees",
    badges: ["Remote", "$18M", "Construction Tech", "SaaS", "B2B", "Early Stage"],
    about: "Skylight operated as a digital platform focused on streamlining home remodeling projects, offering services ranging from pricing and design to construction management, prior to team acquisition.",
    fundingTotal: "$18M",
    fundingRounds: 2,
    latestRoundAmount: "$18,000,000",
    latestRoundName: "Venture Round",
    latestRoundDate: "Sep 2020",
    hiringContact: { name: "Lina Vance", role: "Talent Partner", initials: "LV" },
    founders: [
      { name: "Jasper Malcolmson", role: "Co-Founder", location: "San Francisco", initials: "JM" },
      { name: "Fiona Lake Waslander", role: "Co-Founder", location: "San Francisco", initials: "FL" },
      { name: "Josh Levitan", role: "Co-Founder", location: "San Francisco", initials: "JL" }
    ]
  },
  "Corvee": {
    tagline: "Tax planning and client accounting software for CPA firms",
    size: "51-200 Employees",
    badges: ["San Francisco", "$10M", "FinTech", "LegalTech", "SaaS", "B2B"],
    about: "Corvee helps CPAs and tax professionals automate tax planning calculations and create customized tax planning strategies for their clients.",
    fundingTotal: "$10M",
    fundingRounds: 1,
    latestRoundAmount: "$10,000,000",
    latestRoundName: "Strategic Round",
    latestRoundDate: "Aug 2023",
    hiringContact: { name: "Samir Malik", role: "Talent Coordinator", initials: "SM" },
    founders: [
      { name: "Andrew Argue", role: "CEO & Co-Founder", location: "San Francisco", initials: "AA" }
    ]
  },
  "Workshop Ventures": {
    tagline: "Venture studio building climate and education startups",
    size: "11-50 Employees",
    badges: ["San Francisco", "Venture Studio", "Enterprise SaaS", "Studio", "B2B"],
    about: "Workshop Ventures is a venture studio and investment firm that builds and invests in early-stage companies, primarily in the climate and education sectors.",
    fundingTotal: "Venture Studio",
    fundingRounds: 1,
    latestRoundAmount: "N/A",
    latestRoundName: "Fund I",
    latestRoundDate: "May 2021",
    hiringContact: { name: "Chloe Dupont", role: "Talent Acquisition", initials: "CD" },
    founders: [
      { name: "Eleanor Laurans", role: "Co-Founder", location: "San Francisco", initials: "EL" },
      { name: "Chad Laurans", role: "Co-Founder", location: "San Francisco", initials: "CL" }
    ]
  },
  "Product.ai": {
    tagline: "A truth layer verifying commerce product claims and pricing",
    size: "11-50 Employees",
    badges: ["Los Angeles", "Bootstrapped", "AI Agents", "E-commerce", "SaaS", "Seed Stage"],
    about: "Product.ai uses a data-driven methodology to verify product claims, pricing, and recommendations, helping consumers avoid deceptive marketing and bad purchases.",
    fundingTotal: "Bootstrapped",
    fundingRounds: 0,
    latestRoundAmount: "N/A",
    latestRoundName: "N/A",
    latestRoundDate: "N/A",
    hiringContact: { name: "Alex Mercer", role: "Lead Recruiter", initials: "AM" },
    founders: [
      { name: "Michael Quoc", role: "Co-Founder & CEO", location: "Los Angeles", initials: "MQ" }
    ]
  },
  "kolo": {
    tagline: "Social-first digital platform for home construction and design",
    size: "11-50 Employees",
    badges: ["Singapore", "$4.5M", "Productivity", "SaaS", "B2B", "Early Stage"],
    about: "Kolo is a social-first digital platform based in India and Singapore that helps homeowners with home construction, interior design, and renovation.",
    fundingTotal: "$4.5M",
    fundingRounds: 2,
    latestRoundAmount: "$4,000,000",
    latestRoundName: "Seed Round",
    latestRoundDate: "May 2022",
    hiringContact: { name: "Tina Jenkins", role: "Talent Partner", initials: "TJ" },
    founders: [
      { name: "Jery Althaf", role: "Co-Founder", location: "Singapore", initials: "JA" },
      { name: "Pranav Garg", role: "Co-Founder", location: "Singapore", initials: "PG" },
      { name: "Aayush Sharda", role: "Co-Founder", location: "Singapore", initials: "AS" },
      { name: "Vivek Mittal", role: "Co-Founder", location: "Singapore", initials: "VM" }
    ]
  },
  "OpenAI": {
    tagline: "Building safe and beneficial artificial general intelligence",
    size: "1,000-5,000 Employees",
    badges: ["San Francisco", "AI Research", "Top Investors", "AGI"],
    about: "OpenAI is an AI research and deployment company. Our mission is to ensure that artificial general intelligence benefits all of humanity.",
    fundingTotal: "$13B",
    fundingRounds: 8,
    latestRoundAmount: "$6.6B",
    latestRoundName: "Series G",
    latestRoundDate: "Oct 2024",
    hiringContact: { name: "Sarah Robinson", role: "Technical Recruiter", initials: "SR" },
    founders: [
      { name: "Sam Altman", role: "CEO & Co-Founder", location: "San Francisco", initials: "SA" },
      { name: "Greg Brockman", role: "President & Co-Founder", location: "San Francisco", initials: "GB" }
    ]
  }
};

const getCompanyDetails = (companyName: string) => {
  const name = companyName.replace(/\.ai$/i, "").replace(/\.com$/i, "").trim().toLowerCase();
  for (const key of Object.keys(COMPANY_DETAILS)) {
    const cleanKey = key.replace(/\.ai$/i, "").replace(/\.com$/i, "").trim().toLowerCase();
    if (cleanKey === name) {
      return COMPANY_DETAILS[key];
    }
  }
  return {
    tagline: "A leading tech company building the future through our digital ecosystem!",
    size: "51-200 Employees",
    badges: ["California", "$150M", "Internet", "AI, SaaS", "Manufacturing", "Machine Learning", "Artificial Intelligence", "Engineering Focus", "Virtualization", "3D Printing", "Software Engineering", "Rapid Prototyping", "B2B", "Scale Stage", "Top Investors", "4.8 Highly rated", "Growing fast", "4.1 Work / Life Balance", "4.2 Strong Leadership"],
    about: "We are building the future through our digital ecosystem! Our platform guides teams through software engineering, business automation, and data pipelines to optimize growth and reliable delivery.",
    fundingTotal: "$193M",
    fundingRounds: 5,
    latestRoundAmount: "$100,000,000",
    latestRoundName: "Series E",
    latestRoundDate: "May 2022",
    hiringContact: { name: "Libby Odegaard", role: "Employee", initials: "LO" },
    founders: [
      { name: "David Evans", role: "Founder", location: "San Francisco", initials: "DE" },
      { name: "Nathan Evans", role: "Founder", location: "San Francisco", initials: "NE" }
    ]
  };
};

export const getCompanyLogo = (companyName: string, logoUrl?: string | null, defaultLogo?: React.ReactNode) => {
  const name = companyName.toLowerCase();
  if (name.includes("razorpay")) {
    return (
      <div className="w-12 h-12 rounded-xl bg-[#0052e0] flex items-center justify-center flex-shrink-0 shadow-sm select-none border border-[#0047c2]/20">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
    );
  }
  if (name.includes("smartverify")) return <SmartVerifyLogoDetail />;
  if (name.includes("openai")) return rowLogos.openai;
  if (name.includes("anthropic")) return <AnthropicLogo />;
  if (name.includes("cursor")) return <CursorLogo />;
  if (name.includes("mistral")) return <MistralLogo />;
  if (name.includes("futurefit")) return <FutureFitLogo />;
  if (name.includes("ataraxis")) return <AtaraxisLogo />;
  if (name.includes("sardine")) return <SardineLogoDetail />;
  if (name.includes("betterbasket")) return <BetterBasketLogo />;
  if (name.includes("doma")) return <DomaLogoDetail />;
  if (name.includes("agave")) return <AgaveLogo />;
  if (name.includes("fay")) return <FayLogo />;
  if (name.includes("health data atlas")) return <HealthDataAtlasLogo />;
  if (name.includes("pronexus")) return <PronexusLogo />;
  if (name.includes("boom")) return <BoomLogo />;
  if (name.includes("just appraised")) return <JustAppraisedLogo />;
  if (name.includes("fictiv")) {
    return (
      <div className="w-12 h-12 rounded-xl bg-[#00b090] flex items-center justify-center flex-shrink-0 shadow-sm select-none">
        <span className="text-[12px] font-black text-white font-sans tracking-tight">fictiv</span>
      </div>
    );
  }
  if (logoUrl) {
    return (
      <div className="w-12 h-12 rounded-xl bg-white border border-[#eaecf0] flex items-center justify-center flex-shrink-0 shadow-sm select-none overflow-hidden">
        <img src={logoUrl} alt={companyName} className="w-full h-full object-contain p-1" />
      </div>
    );
  }
  return defaultLogo || (
    <div className="w-12 h-12 rounded-xl bg-[#f2135d]/10 flex items-center justify-center flex-shrink-0 border border-[#f2135d]/20 shadow-sm select-none">
      <span className="text-[18px] font-black text-[#f2135d] tracking-tighter uppercase">{companyName.slice(0, 2)}</span>
    </div>
  );
};

const findJobById = (jobId: string, customJobs?: any[]) => {
  if (customJobs) {
    const found = customJobs.find(j => 
      j.id === jobId || 
      j.slug === jobId || 
      getJobSlug(j.title || "", j.startup?.name || "", j.id) === jobId
    );
    if (found) {
      let category: "engineering" | "product" | "design" | "sales" | "marketing" | "other" = "other";
      const rf = (found.roleFamily || '').toLowerCase();
      const title = found.title.toLowerCase();
      if (rf.includes("engineer") || rf.includes("tech") || rf.includes("dev") || title.includes("engineer") || title.includes("developer")) category = "engineering";
      else if (rf.includes("product") || rf.includes("pm") || title.includes("product")) category = "product";
      else if (rf.includes("design") || rf.includes("ux") || rf.includes("creative") || title.includes("designer")) category = "design";
      
      const salaryMin = found.salaryMinUsd;
      const salaryMax = found.salaryMaxUsd;
      const salaryStr = (salaryMin && salaryMax) 
        ? `$${Math.round(salaryMin/1000)}k–$${Math.round(salaryMax/1000)}k`
        : (salaryMin ? `$${Math.round(salaryMin/1000)}k+` : (salaryMax ? `Up to $${Math.round(salaryMax/1000)}k` : "$100k–$150k"));
      
      const locStr = found.location ? `${found.location.city || ''}, ${found.location.country}` : "Remote";
      
      let postedTime = "today";
      try {
        const pDate = new Date(found.postedAt);
        const now = new Date();
        const diffMs = now.getTime() - pDate.getTime();
        const diffDays = Math.floor(diffMs / 86400000);
        if (diffDays === 0) postedTime = "today";
        else if (diffDays === 1) postedTime = "1 day ago";
        else postedTime = `${diffDays} days ago`;
      } catch (_) {}

      return {
        id: found.id,
        title: found.title,
        company: found.startup?.name || "Unknown Startup",
        logo: getCompanyLogo(found.startup?.name || "Unknown Startup", found.startup?.logoUrl),
        logoUrl: found.startup?.logoUrl || null,
        description: found.description || null,
        requirements: found.requirements || null,
        companySlug: found.startup?.slug || null,
        salary: salaryStr,
        location: locStr,
        postedTime,
        type: found.isRemote ? "Remote" : "Full-time",
        equity: undefined,
        experience: undefined,
        category,
        slug: found.slug || getJobSlug(found.title, found.startup?.name || "", found.id),
        sourceUrl: found.sourceUrl
      };
    }
  }

  const trending = TRENDING_JOBS.find(j => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (trending) {
    return {
      id: trending.id,
      title: trending.title,
      company: trending.company,
      logo: trending.logo,
      salary: trending.salary,
      location: trending.location,
      postedTime: trending.postedTime,
      type: "Full-time",
      equity: trending.equity || undefined,
      experience: undefined,
      category: "other" as const,
      slug: trending.slug || getJobSlug(trending.title, trending.company, trending.id)
    };
  }
  const eng = ENGINEERING_JOBS.find(j => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (eng) {
    return {
      id: eng.id,
      title: eng.title,
      company: eng.company,
      logo: eng.logo,
      salary: eng.salary,
      location: eng.location,
      postedTime: eng.postedTime,
      type: "Full-time",
      equity: eng.equity || undefined,
      experience: undefined,
      category: "engineering" as const,
      slug: eng.slug || getJobSlug(eng.title, eng.company, eng.id)
    };
  }
  const prod = PRODUCT_JOBS.find(j => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (prod) {
    return {
      id: prod.id,
      title: prod.title,
      company: prod.company,
      logo: prod.logo,
      salary: prod.salary,
      location: prod.location,
      postedTime: prod.postedTime,
      type: "Full-time",
      equity: prod.equity || undefined,
      experience: undefined,
      category: "product" as const,
      slug: prod.slug || getJobSlug(prod.title, prod.company, prod.id)
    };
  }
  const des = DESIGN_JOBS.find(j => j.id === jobId || j.slug === jobId || getJobSlug(j.title, j.company, j.id) === jobId);
  if (des) {
    return {
      id: des.id,
      title: des.title,
      company: des.company,
      logo: des.logo,
      salary: des.salary,
      location: des.location,
      postedTime: des.postedTime,
      type: "Full-time",
      equity: des.equity || undefined,
      experience: undefined,
      category: "design" as const,
      slug: des.slug || getJobSlug(des.title, des.company, des.id)
    };
  }
  for (const company of COMPANY_JOBS) {
    const found = company.jobs.find(j => j.id === jobId || j.slug === jobId || getJobSlug(j.title, company.name, j.id) === jobId);
    if (found) {
      return {
        id: found.id,
        title: found.title,
        company: company.name,
        logo: company.logo,
        salary: found.salary,
        location: found.location,
        postedTime: found.postedTime,
        type: found.type,
        equity: found.equity,
        experience: found.experience,
        category: found.category,
        slug: found.slug || getJobSlug(found.title, company.name, found.id)
      };
    }
  }
  return null;
};;

const getSimilarJobs = (category: string, currentJobId: string) => {
  const allJobs: { id: string; company: string; logo: React.ReactNode; logoUrl?: string | null; title: string; location: string }[] = [];
  
  TRENDING_JOBS.forEach(j => allJobs.push({ id: j.id, company: j.company, logo: j.logo, logoUrl: j.logoUrl, title: j.title, location: j.location }));
  ENGINEERING_JOBS.forEach(j => allJobs.push({ id: j.id, company: j.company, logo: j.logo, logoUrl: j.logoUrl, title: j.title, location: j.location }));
  PRODUCT_JOBS.forEach(j => allJobs.push({ id: j.id, company: j.company, logo: j.logo, logoUrl: j.logoUrl, title: j.title, location: j.location }));
  DESIGN_JOBS.forEach(j => allJobs.push({ id: j.id, company: j.company, logo: j.logo, logoUrl: j.logoUrl, title: j.title, location: j.location }));
  
  COMPANY_JOBS.forEach(c => {
    c.jobs.forEach(j => {
      if (j.category === category || category === "all") {
        allJobs.push({ id: j.id, company: c.name, logo: c.logo, logoUrl: j.logoUrl, title: j.title, location: j.location });
      }
    });
  });

  const seen = new Set<string>([currentJobId]);
  const filtered: typeof allJobs = [];
  
  for (const j of allJobs) {
    if (!seen.has(j.id)) {
      seen.add(j.id);
      filtered.push(j);
    }
  }

  if (filtered.length < 4) {
    for (const j of allJobs) {
      if (!seen.has(j.id)) {
        seen.add(j.id);
        filtered.push(j);
      }
    }
  }

  return filtered.slice(0, 4);
};

const getJobDetailsInfo = (title: string, company: string, category: string) => {
  const t = title.toLowerCase();
  const c = company;
  
  if (t.includes("product manager") || category === "product") {
    return {
      impact: `As the Product Manager at ${c}, you will shape and drive the internal systems and customer-facing products that power our operations. You will adopt and build platforms over time to support how the business runs, collaborate directly with engineering and design to define the right solution, build the business case for investment, and drive execution from planning through launch.`,
      responsibilities: [
        "Business acumen and domain awareness to define product strategy and vision",
        "Cross-functional collaboration with engineering, design, and operations teams",
        "Roadmap execution, project delivery, and scope management",
        "Strategy and detailed roadmap definition based on customer research",
        "Execution and risk management to ensure timely, high-quality releases"
      ],
      additionalInfo: [
        "Strong analytical skills, experience with SQL or data analysis tools is a plus",
        "Excellent written and verbal communication skills for stakeholder alignment",
        "Ability to work in a fast-paced, rapidly changing environment"
      ]
    };
  }
  
  if (t.includes("designer") || t.includes("ux") || t.includes("ui") || category === "design") {
    return {
      impact: `As the Founding Designer at ${c}, you will own the user experience and visual identity of our products. You will design elegant, consumer-grade workflows for complex technical challenges, collaborate closely with founders and developers to prototype concepts, conduct user interviews to identify pain points, and build out our design system from scratch.`,
      responsibilities: [
        "User research, persona definition, and user journey mapping",
        "High-fidelity visual design and interactive prototyping",
        "Collaborative feedback loops with engineering to ensure implementation matches design specs",
        "Defining and expanding the company design system across web and mobile",
        "Branding, marketing design support, and product copywriting"
      ],
      additionalInfo: [
        "Portfolio showcasing end-to-end product design processes and pixel-perfect UI",
        "Proficiency in Figma, prototyping tools, and asset management",
        "Prior experience at an early-stage startup is highly desirable"
      ]
    };
  }

  return {
    impact: `As a Software Engineer at ${c}, you will design, build, and deploy high-throughput, low-latency microservices and interfaces that support our core platform. You will write clean, scalable code, collaborate with product managers and designers to implement new features, perform code reviews, and contribute to our architectural decisions as we scale.`,
    responsibilities: [
      "Technical implementation of scalable, reliable software systems using modern frameworks",
      "API design, database schema management, and backend system performance tuning",
      "Participating in agile sprints, task estimation, and retrospective reviews",
      "Writing unit and integration tests to maintain high code coverage and quality",
      "Debugging production issues and participating in on-call rotations as needed"
    ],
    additionalInfo: [
      "Proficiency in React, Next.js, Node.js, TypeScript, or Go/Python backend systems",
      "Understanding of cloud infrastructure (AWS/GCP), Docker, and CI/CD pipelines",
      "Strong problem-solving skills and a collaborative, team-first attitude"
    ]
  };
};

interface JobDetailViewProps {
  jobId: string;
  onBack: () => void;
  onJobSelect: (id: string) => void;
  apiJobs?: any[];
}

function JobDetailView({ jobId, onBack, onJobSelect, apiJobs }: JobDetailViewProps) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const job = findJobById(jobId, apiJobs);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [jobId]);

  const checkSavedStatus = () => {
    if (typeof window !== "undefined" && job) {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      setSaved(savedJobs.includes(job.id));
    }
  };

  useEffect(() => {
    checkSavedStatus();
    window.addEventListener("storage", checkSavedStatus);
    return () => {
      window.removeEventListener("storage", checkSavedStatus);
    };
  }, [jobId, job]);

  if (!job) {
    return (
      <div className="min-h-screen bg-[#f8f9fb] flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-[#eaecf0] rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-[#101828]">Job not found</h3>
          <button onClick={onBack} className="mt-4 px-4 py-2 bg-[#f2135d] text-white rounded-xl font-bold">
            Back to dashboard
          </button>
        </div>
      </div>
    );
  }

  const details = getCompanyDetails(job.company);
  const jobInfo = getJobDetailsInfo(job.title, job.company, job.category);
  const similar = getSimilarJobs(job.category, job.id);

  const handleSave = () => {
    if (typeof window !== "undefined" && job) {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      let nextSaved = false;
      let newSavedJobs = [];
      if (savedJobs.includes(job.id)) {
        newSavedJobs = savedJobs.filter((id: string) => id !== job.id);
        nextSaved = false;
      } else {
        newSavedJobs = [...savedJobs, job.id];
        nextSaved = true;
      }
      localStorage.setItem("atlas_saved_jobs", JSON.stringify(newSavedJobs));
      setSaved(nextSaved);
      window.dispatchEvent(new Event("storage"));
    }
  };

  const handleApply = () => {
    if (job.sourceUrl) {
      window.open(job.sourceUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert(`Application submitted for "${job.title}" at ${job.company}!`);
    }
  };

  const handleViewCompany = () => {
    const companySlug = job.companySlug || slugify(job.company);
    router.push(`/startups/${companySlug}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9fb]">
      {/* Header Bar */}
      <div className="bg-white border-b border-[#eaecf0] py-4 px-6 md:px-10 flex items-center justify-end shadow-sm sticky top-[64px] z-20">
        <button 
          onClick={onBack}
          className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold text-[#475467] hover:text-[#f2135d] border border-[#eaecf0] rounded-xl hover:bg-[#f9fafb] transition-all cursor-pointer shadow-sm bg-white"
        >
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="mr-0.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"/>
          </svg>
          Back to jobs
        </button>
      </div>

      {/* Main Container */}
      <div className="max-w-[1120px] mx-auto px-4 md:px-6 py-8 w-full">
        {/* Top Header Card */}
        <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
          <div className="flex items-start gap-4">
            {getCompanyLogo(job.company, job.logoUrl, job.logo)}
            <div className="flex-1 min-w-0">
              <div className="flex items-center flex-wrap gap-2">
                <span className="text-[14px] font-bold text-[#475467] uppercase tracking-wide">{job.company}</span>
                <span className="text-[#16a34a] font-extrabold text-[10px] px-2 py-0.5 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse"></span>
                  Actively Hiring
                </span>
              </div>
              <h2 className="text-[22px] md:text-[26px] font-black text-[#101828] tracking-tight mt-1 leading-tight">
                {job.title}
              </h2>
              
              {/* Metadata Row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-[13px] text-[#475467] font-semibold">
                <div className="flex items-center gap-1.5 text-[#f2135d] font-extrabold">
                  <SalaryIcon />
                  <span>{job.salary}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#d0d5dd]"></div>
                <div className="flex items-center gap-1.5">
                  <LocationIcon />
                  <span>{job.location}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#d0d5dd]"></div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#98a2b3]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                  </svg>
                  <span>{job.type}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#d0d5dd]"></div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#98a2b3]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                  </svg>
                  <span>Posted {job.postedTime === "today" ? "today" : job.postedTime}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#d0d5dd]"></div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#98a2b3]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  </svg>
                  <span>Recruiter active</span>
                </div>
              </div>
              
              {/* Badges Row */}
              <div className="flex flex-wrap gap-2 mt-4">
                {details.badges.slice(0, 4).map((b, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-[#f2f4f7] border border-[#e4e7ec] rounded-lg text-xs font-bold text-[#475467]">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto flex-shrink-0 md:justify-end border-t border-[#f2f4f7] md:border-none pt-4 md:pt-0">
            <button 
              onClick={handleSave}
              className={`flex-1 md:flex-none h-11 px-5 flex items-center justify-center gap-2 border active:scale-[0.98] rounded-xl text-[13.5px] font-extrabold transition-all shadow-sm cursor-pointer ${
                saved 
                  ? "bg-[#fff0f2] border-[#ffd0db] text-[#f2135d]" 
                  : "bg-white border-[#f2135d] text-[#f2135d] hover:bg-[#fff0f2]"
              }`}
            >
              <BookmarkIcon filled={saved} />
              {saved ? "Saved" : "Save"}
            </button>
            <button 
              onClick={handleApply}
              className="flex-1 md:flex-none h-11 px-6 bg-[#f2135d] hover:bg-[#db0f52] active:scale-[0.98] text-white text-[13.5px] font-extrabold rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* Secondary Info Bar Card */}
        <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div className="flex flex-col gap-1 pr-4">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#98a2b3] uppercase tracking-wider">
              <LocationIcon />
              <span>Job Location</span>
            </div>
            <span className="text-[14.5px] font-extrabold text-[#101828] mt-1">{job.location.split("-").pop()?.trim()}</span>
          </div>

          <div className="flex flex-col gap-1 border-t md:border-t-0 border-[#f2f4f7] pt-4 md:pt-0 pl-0 md:pl-6 border-l-0 md:border-l border-[#f2f4f7]">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#98a2b3] uppercase tracking-wider">
              <svg className="w-3.5 h-3.5 text-[#98a2b3]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
              </svg>
              <span>Visa Sponsorship</span>
            </div>
            <span className="text-[14.5px] font-extrabold text-[#101828] mt-1">
              {job.company === "OpenAI" || job.company === "Anthropic" ? "Sponsorship Available" : "Not Available"}
            </span>
          </div>

          <div className="flex flex-col gap-1 border-t md:border-t-0 border-[#f2f4f7] pt-4 md:pt-0 pl-0 md:pl-6 border-l-0 md:border-l border-[#f2f4f7]">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#98a2b3] uppercase tracking-wider">
              <svg className="w-3.5 h-3.5 text-[#98a2b3]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l.406.34a.5.5 0 010 .765l-.406.34a1.125 1.125 0 00-.405.864v.568m0-4.634a9 9 0 100 9m0-9a9 9 0 010 9M10.125 12h4.5m-4.5 3h4.5"/>
              </svg>
              <span>Relocation</span>
            </div>
            <span className="text-[14.5px] font-extrabold text-[#101828] mt-1">Not Allowed</span>
          </div>

          <div className="flex flex-col gap-1 border-t md:border-t-0 border-[#f2f4f7] pt-4 md:pt-0 pl-0 md:pl-6 border-l-0 md:border-l border-[#f2f4f7]">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#98a2b3] uppercase tracking-wider">
              <svg className="w-3.5 h-3.5 text-[#98a2b3]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>
              </svg>
              <span>Hiring Contact</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <InitialAvatar initials={details.hiringContact.initials} bg="bg-[#f0fdf4]" text="text-[#16a34a]" />
              <div className="flex flex-col">
                <span className="text-[13.5px] font-extrabold text-[#101828] leading-none">{details.hiringContact.name}</span>
                <span className="text-[11px] text-[#475467] font-semibold mt-0.5">{details.hiringContact.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: About the job */}
          <div className="lg:col-span-8 flex flex-col h-full">
            <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 md:p-8 shadow-sm flex flex-col gap-6 h-full justify-between flex-1">
              <div>
                <h3 className="text-[17px] font-black text-[#101828] uppercase tracking-wider border-b border-[#f2f4f7] pb-3 mb-4">
                  About the job
                </h3>
                
                {job.description ? (
                  <>
                    <h4 className="text-[15.5px] font-bold text-[#101828] leading-tight mb-2.5">
                      Job Description:
                    </h4>
                    <div 
                      className="text-[14px] text-[#475467] font-medium leading-relaxed mb-6 dynamic-html"
                      dangerouslySetInnerHTML={{ __html: job.description }}
                    />
                    
                    {job.requirements && (
                      <>
                        <h4 className="text-[15.5px] font-bold text-[#101828] leading-tight mb-2.5">
                          Job Requirements:
                        </h4>
                        <div 
                          className="text-[14px] text-[#475467] font-medium leading-relaxed mb-6 dynamic-html"
                          dangerouslySetInnerHTML={{ __html: job.requirements }}
                        />
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <h4 className="text-[15.5px] font-bold text-[#101828] leading-tight mb-2.5">
                      Impact in This Role:
                    </h4>
                    <p className="text-[14px] text-[#475467] font-medium leading-relaxed mb-6">
                      {jobInfo.impact}
                    </p>

                    <h4 className="text-[15.5px] font-bold text-[#101828] leading-tight mb-2.5">
                      Areas of Responsibility:
                    </h4>
                    <ul className="flex flex-col gap-2.5 mb-6">
                      {jobInfo.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#475467] font-medium leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f2135d] mt-2 flex-shrink-0"></span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-[15.5px] font-bold text-[#101828] leading-tight mb-2.5">
                      Additional Information:
                    </h4>
                    <ul className="flex flex-col gap-2.5">
                      {jobInfo.additionalInfo.map((a, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#475467] font-medium leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#98a2b3] mt-2 flex-shrink-0"></span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              {/* Envelope bar at the bottom */}
              <div className="bg-[#fff8f9] border border-[#ffd0db] rounded-xl p-4 flex items-center gap-3.5 mt-2">
                <div className="w-10 h-10 rounded-full bg-white border border-[#ffd0db] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg className="w-5 h-5 text-[#f2135d]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                  </svg>
                </div>
                <span className="text-[13px] font-bold text-[#101828]">
                  Interested in learning more? We look forward to hearing from you soon.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Sidebars */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* About the company */}
            <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
              <h3 className="text-[15px] font-black text-[#101828] uppercase tracking-wider border-b border-[#f2f4f7] pb-2.5">
                About the company
              </h3>
              
              <div className="flex items-center gap-3">
                {getCompanyLogo(job.company, job.logoUrl, job.logo)}
                <div className="flex flex-col">
                  <span className="text-[15px] font-extrabold text-[#101828]">{job.company}</span>
                  <span className="text-[#16a34a] font-extrabold text-[10px] mt-0.5 inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse"></span>
                    Actively Hiring
                  </span>
                </div>
              </div>

              <p className="text-[13px] text-[#475467] font-medium leading-relaxed">
                {details.about}
              </p>

              <span className="text-[11.5px] text-[#98a2b3] font-bold">
                {details.size}
              </span>

              {/* Tags Cloud */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {details.badges.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-[#fff0f2] border border-[#ffd0db] rounded-md text-[10.5px] font-bold text-[#f2135d]">
                    {t}
                  </span>
                ))}
              </div>

              <button 
                onClick={handleViewCompany}
                className="text-[12.5px] font-bold text-[#f2135d] hover:text-[#db0f52] transition-colors text-left flex items-center gap-1 mt-2 bg-transparent border-none cursor-pointer"
              >
                Learn more about {job.company}
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>

            {/* Funding */}
            <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
              <h3 className="text-[15px] font-black text-[#101828] uppercase tracking-wider border-b border-[#f2f4f7] pb-2.5">
                Funding
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-[20px] font-black text-[#f2135d]">{details.fundingTotal}</span>
                  <span className="text-[10px] font-bold text-[#98a2b3] uppercase tracking-wider">Amount Raised</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[20px] font-black text-[#101828]">{details.fundingRounds}</span>
                  <span className="text-[10px] font-bold text-[#98a2b3] uppercase tracking-wider">Rounds</span>
                </div>
              </div>

               <div className="border-t border-[#f2f4f7] pt-4 mt-1">
                <span className="text-[11px] font-bold text-[#98a2b3] uppercase tracking-wider">Latest Round</span>
                <div className="flex items-center gap-2.5 mt-2">
                  <div className="w-8 h-8 rounded-full bg-[#e0f7fa] flex items-center justify-center font-black text-[12px] text-[#00838f] border border-[#b2ebf2] flex-shrink-0">
                    {details.latestRoundName.split(" ").pop()?.slice(0,1) || "S"}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-extrabold text-[#101828]">{details.latestRoundAmount}</span>
                    <span className="text-[11px] text-[#475467] font-semibold mt-0.5">{details.latestRoundName} • {details.latestRoundDate}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleViewCompany}
                className="text-[12.5px] font-bold text-[#f2135d] hover:text-[#db0f52] transition-colors text-left flex items-center gap-1 mt-2 bg-transparent border-none cursor-pointer"
              >
                View {job.company}&apos;s funding history
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>

            {/* Founders */}
            <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
              <h3 className="text-[15px] font-black text-[#101828] uppercase tracking-wider border-b border-[#f2f4f7] pb-2.5">
                Founders
              </h3>

              <div className="flex flex-col gap-4 mt-1">
                {details.founders.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <InitialAvatar initials={f.initials} />
                    <div className="flex flex-col">
                      <span className="text-[13.5px] font-extrabold text-[#101828]">{f.name}</span>
                      <span className="text-[11.5px] text-[#475467] font-semibold mt-0.5">{f.role} • {f.location}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={handleViewCompany}
                className="text-[12.5px] font-bold text-[#f2135d] hover:text-[#db0f52] transition-colors text-left flex items-center gap-1 mt-2 bg-transparent border-none cursor-pointer"
              >
                View the team
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Similar Jobs */}
        <div className="mt-12">
          <h3 className="text-[18px] font-black text-[#101828] mb-5 tracking-tight">
            Similar Jobs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {similar.map(s => (
              <div 
                key={s.id} 
                onClick={() => {
                  onJobSelect(s.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white border border-[#eaecf0] rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#ffd0db] transition-all flex flex-col cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  {getCompanyLogo(s.company, s.logoUrl, s.logo)}
                  <span className="text-[#16a34a] font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] inline-flex items-center gap-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse"></span>
                    Hiring
                  </span>
                </div>
                <div className="mt-4 flex-1">
                  <span className="text-[11px] font-bold text-[#475467] uppercase tracking-wide">{s.company}</span>
                  <h4 className="text-[13.5px] font-extrabold text-[#101828] mt-1 group-hover:text-[#f2135d] transition-colors leading-snug line-clamp-2">
                    {s.title}
                  </h4>
                  <p className="text-[12px] text-[#475467] font-semibold mt-2.5 leading-relaxed line-clamp-2">
                    {getCompanyDetails(s.company).tagline}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#f2f4f7] flex items-center justify-between text-[11.5px] font-bold text-[#f2135d]">
                  <span>View job</span>
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Helper Icon Components ───
const PeopleIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#f2135d]" fill="currentColor" viewBox="0 0 20 20">
    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
  </svg>
);
const BriefcaseIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#f2135d]" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
    <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
  </svg>
);
const ShieldIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#f2135d]" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M2.166 4.9C2.196 3.86 3.054 3 4.1 3h11.8c1.046 0 1.904.86 1.934 1.9.083 2.873-.807 5.753-2.673 8.167a11.956 11.956 0 01-5.011 3.805a.5.5 0 01-.36 0a11.956 11.956 0 01-5.01-3.805C2.973 10.653 2.083 7.773 2.166 4.9zM10 5a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1zm0 6a1 1 0 100 2a1 1 0 000-2z" clipRule="evenodd" />
  </svg>
);
const NetworkIcon = () => (
  <svg className="w-3.5 h-3.5 text-[#f2135d]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477"/>
  </svg>
);

// ─── Sidebar Icons ───
const SearchIcon = () => (
  <svg className="w-4 h-4 text-[#667085]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const DollarIcon = () => (
  <svg className="w-4 h-4 text-[#667085]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
  </svg>
);
const FilterIcon = () => (
  <svg className="w-4 h-4 text-[#667085]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9" />
  </svg>
);
const ResumeIcon = () => (
  <svg className="w-4 h-4 text-[#667085]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const RecruiterIcon = () => (
  <svg className="w-4 h-4 text-[#667085]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
  </svg>
);

const ExpertiseIconSidebar = () => (
  <svg className="w-4 h-4 text-[#f2135d] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
  </svg>
);

const LocationIconSidebar = () => (
  <svg className="w-4 h-4 text-[#f2135d] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

// ─── Subcomponents ───
function StartupCard({ name, logoElem, stats, tagline, websiteUrl }: {
  name: string;
  logoElem: React.ReactNode;
  stats: { icon: React.ReactNode; value: string }[];
  tagline: string;
  websiteUrl: string;
}) {
  return (
    <div 
      onClick={() => window.open(websiteUrl, "_blank")}
      className="flex flex-col items-center justify-between text-center p-5 py-7 min-h-[265px] border border-[#eaecf0] rounded-2xl hover:shadow-md transition-shadow bg-white cursor-pointer relative flex-shrink-0 w-[160px] sm:w-[180px] lg:w-auto lg:flex-shrink"
    >
      <div className="flex flex-col items-center">
        <div className="mb-3">{logoElem}</div>
        <div className="flex items-center justify-center gap-1.5 text-[14px] font-extrabold text-[#101828]">
          {name}
          <svg width="15" height="15" viewBox="0 0 20 20" fill="#f2135d" className="flex-shrink-0">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clipRule="evenodd"/>
          </svg>
        </div>
        <p className="text-[11px] text-[#667085] mt-1.5 font-medium max-w-[145px] line-clamp-2">
          {tagline}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-1 w-full mt-4 pt-3 border-t border-[#f2f4f7]">
        {stats.map((s, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-[#fff0f2] flex items-center justify-center">
              {s.icon}
            </div>
            <span className="text-[10.5px] font-bold text-[#101828] leading-none">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JobRow({ job, isLast, onClick }: { job: Job; isLast?: boolean; onClick?: () => void }) {
  const [saved, setSaved] = useState(false);

  const checkSavedStatus = () => {
    if (typeof window !== "undefined") {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      setSaved(savedJobs.includes(job.id));
    }
  };

  useEffect(() => {
    checkSavedStatus();
    window.addEventListener("storage", checkSavedStatus);
    return () => {
      window.removeEventListener("storage", checkSavedStatus);
    };
  }, [job.id]);

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== "undefined") {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      let nextSaved = false;
      let newSavedJobs = [];
      if (savedJobs.includes(job.id)) {
        newSavedJobs = savedJobs.filter((id: string) => id !== job.id);
        nextSaved = false;
      } else {
        newSavedJobs = [...savedJobs, job.id];
        nextSaved = true;
      }
      localStorage.setItem("atlas_saved_jobs", JSON.stringify(newSavedJobs));
      setSaved(nextSaved);
      window.dispatchEvent(new Event("storage"));
    }
  };

  const handleApplyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (job.sourceUrl) {
      window.open(job.sourceUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert(`Application submitted for "${job.title}" at ${job.company}!`);
    }
  };

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 py-4 group transition-colors ${!isLast ? "border-b border-[#f2f4f7]" : ""}`}>
      <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
        <div onClick={onClick} className="cursor-pointer flex-shrink-0">{job.logo}</div>
        <div className="flex-1 min-w-0">
          <h4 onClick={onClick} className="text-[14.5px] font-bold text-[#101828] leading-snug group-hover:text-[#f2135d] transition-colors cursor-pointer">
            {job.title}
          </h4>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-[13px] text-[#475467] font-medium">
            <span className="font-semibold text-[#344054]">{job.company}</span>
            {job.workMode && (
              <>
                <span className="text-[#d0d5dd] select-none">•</span>
                <span>{job.workMode}</span>
              </>
            )}
            {job.location && job.location !== job.workMode && (
              <>
                <span className="text-[#d0d5dd] select-none">•</span>
                <span>{job.location}</span>
              </>
            )}
            {job.extraLocations && (
              <>
                <span className="text-[#d0d5dd] select-none">•</span>
                <span>{job.extraLocations}</span>
              </>
            )}
            {job.salary && (
              <>
                <span className="text-[#d0d5dd] select-none">•</span>
                <span>{job.salary}</span>
              </>
            )}
            {job.equity && (
              <>
                <span className="text-[#d0d5dd] select-none">•</span>
                <span>{job.equity}</span>
              </>
            )}
            {job.postedTime && (
              <>
                <span className="text-[#d0d5dd] select-none">•</span>
                <span className="text-[#98a2b3]">{job.postedTime}</span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 flex-shrink-0 pl-[54px] sm:pl-0">
        <button 
          onClick={handleSaveClick}
          className={`h-9 px-4 text-[12.5px] font-bold rounded-lg transition-colors cursor-pointer border ${
            saved 
              ? "text-[#f2135d] bg-[#fff0f2] border-[#ffd0db]" 
              : "text-[#344054] bg-white border-[#d0d5dd] hover:bg-[#f9fafb]"
          }`}
        >
          {saved ? "Saved" : "Save"}
        </button>
        <button 
          onClick={handleApplyClick}
          className="h-9 px-4 text-[12.5px] font-bold text-white bg-[#f2135d] rounded-lg hover:bg-[#d90f52] transition-colors cursor-pointer"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

interface CompanyJobRowProps {
  job: JobPosition;
  companyName: string;
  onJobClick: (jobId: string) => void;
}

function CompanyJobRow({ job, companyName, onJobClick }: CompanyJobRowProps) {
  const [saved, setSaved] = useState(false);

  const checkSavedStatus = () => {
    if (typeof window !== "undefined") {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      setSaved(savedJobs.includes(job.id));
    }
  };

  useEffect(() => {
    checkSavedStatus();
    window.addEventListener("storage", checkSavedStatus);
    return () => {
      window.removeEventListener("storage", checkSavedStatus);
    };
  }, [job.id]);

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== "undefined") {
      const savedJobs = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      let nextSaved = false;
      let newSavedJobs = [];
      if (savedJobs.includes(job.id)) {
        newSavedJobs = savedJobs.filter((id: string) => id !== job.id);
        nextSaved = false;
      } else {
        newSavedJobs = [...savedJobs, job.id];
        nextSaved = true;
      }
      localStorage.setItem("atlas_saved_jobs", JSON.stringify(newSavedJobs));
      setSaved(nextSaved);
      window.dispatchEvent(new Event("storage"));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 border-b border-[#f2f4f7] last:border-b-0 gap-4">
      {/* Job Info Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center flex-wrap gap-2">
          <h4 
            onClick={() => onJobClick(job.id)}
            className="text-[15px] font-bold text-[#101828] hover:text-[#f2135d] cursor-pointer transition-colors leading-snug"
          >
            {job.title}
          </h4>
          <span className="px-2 py-0.5 bg-[#f2f4f7] border border-[#e4e7ec] rounded-md text-[11px] font-bold text-[#475467]">
            {job.type}
          </span>
        </div>
        
        {/* Job Metadata Icons Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-[12.5px] text-[#475467] font-semibold">
          <div className="flex items-center gap-1">
            <SalaryIcon />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center gap-1">
            <LocationIcon />
            <span>{job.location}</span>
          </div>
          {job.experience && (
            <div className="flex items-center gap-1">
              <ExperienceIcon />
              <span>{job.experience}</span>
            </div>
          )}
          {job.equity && (
            <div className="flex items-center gap-1">
              <EquityIcon />
              <span>{job.equity}</span>
            </div>
          )}
        </div>
      </div>

      {/* Job Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-3 flex-shrink-0 border-t border-dashed border-[#f2f4f7] sm:border-none pt-3 sm:pt-0">
        <span className="text-[11.5px] font-bold text-[#98a2b3] sm:mr-2">
          {job.postedTime}
        </span>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleSaveClick}
            className={`h-10 px-4 flex items-center justify-center gap-2 border rounded-xl text-[13px] font-extrabold transition-all shadow-sm cursor-pointer ${
              saved 
                ? "text-[#f2135d] bg-[#fff0f2] border-[#ffd0db]" 
                : "text-[#344054] bg-white border-[#d0d5dd] hover:bg-[#f9fafb]"
            }`}
          >
            <HeartIcon filled={saved} />
            {saved ? "Saved" : "Save"}
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              if (job.sourceUrl) {
                window.open(job.sourceUrl, '_blank', 'noopener,noreferrer');
              } else {
                alert(`Application submitted for "${job.title}" at ${companyName}!`);
              }
            }}
            className="h-10 px-4 bg-[#f2135d] hover:bg-[#db0f52] active:scale-[0.98] text-white text-[13px] font-extrabold rounded-xl transition-all shadow-sm cursor-pointer"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, linkText, onClick }: { title: string; linkText: string; onClick?: () => void }) {
  return (
    <div className="flex items-center justify-between mt-6 mb-2.5 pb-2.5 border-b border-[#eaecf0]">
      <h2 className="text-[18px] font-extrabold text-[#101828] tracking-tight">{title}</h2>
      <button 
        onClick={onClick}
        className="flex items-center gap-1 text-[13px] font-bold text-[#475467] hover:text-[#f2135d] transition-colors cursor-pointer bg-transparent border-none outline-none"
      >
        {linkText}
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
        </svg>
      </button>
    </div>
  );
}

// ─── Filter Logic Helpers ───
const matchExpertise = (jobTitle: string, category: string, filter: string | null) => {
  if (!filter) return true;
  const f = filter.toLowerCase();
  const title = jobTitle.toLowerCase();
  const cat = category.toLowerCase();
  
  if (f === "engineering") return cat === "engineering" || title.includes("engineer") || title.includes("developer") || title.includes("qa");
  if (f === "back-end development") return title.includes("backend") || title.includes("software engineer") || title.includes("engineer") || title.includes("systems");
  if (f === "product") return cat === "product" || title.includes("product");
  if (f === "project management") return title.includes("manager") || title.includes("product manager") || title.includes("project");
  if (f === "sales") return cat === "sales" || title.includes("sales") || title.includes("account") || title.includes("executive");
  if (f === "sales & account management") return title.includes("sales") || title.includes("account") || title.includes("manager");
  if (f === "design & creative") return title.includes("designer") || title.includes("creative") || title.includes("ux") || title.includes("ui");
  if (f === "data science") return title.includes("data science") || title.includes("analyst") || title.includes("data");
  if (f === "data & analytics") return title.includes("data") || title.includes("analytics") || title.includes("analyst");
  if (f === "finance") return title.includes("finance") || title.includes("financial") || title.includes("accounting");
  if (f === "accounting") return title.includes("accountant") || title.includes("accounting");
  if (f === "marketing") return title.includes("marketing") || title.includes("growth") || title.includes("advocate");
  
  return cat.includes(f) || title.includes(f);
};

const matchLocation = (jobLocation: string, filter: string | null) => {
  if (!filter) return true;
  const f = filter.toLowerCase();
  const loc = jobLocation.toLowerCase();
  
  if (f === "remote") return loc.includes("remote");
  return loc.includes(f);
};

// ─── Main Jobs Page Content ───
function JobsContent() {
  const [email, setEmail] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeExpertise, setActiveExpertise] = useState<string | null>(null);
  const [activeLocation, setActiveLocation] = useState<string | null>(null);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [apiJobs, setApiJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const searchParams = useSearchParams();

  const handleNewsletterSignup = () => {
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    alert(`Subscribed! We will send you handpicked AI jobs at ${email}.`);
    setEmail("");
  };

  const handleGoogleLogin = () => {
    alert("Google authentication is currently in demo mode.");
  };

  const handleCreateAlert = () => {
    alert("Job alert created! We will notify you of new opportunities.");
  };

  const formatSalary = (min?: number | null, max?: number | null): string => {
    if (min && max) return `$${Math.round(min/1000)}k–$${Math.round(max/1000)}k`;
    if (min) return `$${Math.round(min/1000)}k+`;
    if (max) return `Up to $${Math.round(max/1000)}k`;
    return "$100k–$150k";
  };

  const getJobPostedTime = (dateStr: string): string => {
    try {
      const pDate = new Date(dateStr);
      const now = new Date();
      const diffMs = now.getTime() - pDate.getTime();
      const diffDays = Math.floor(diffMs / 86400000);
      if (diffDays === 0) return "today";
      if (diffDays === 1) return "1 day ago";
      return `${diffDays} days ago`;
    } catch (_) {
      return "today";
    }
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        console.log("Fetching jobs from Cloudflare Worker API...");
        const res = await fetch("https://graph-one-api.vcscorecard.workers.dev/api/v1/jobs");
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const json = await res.json();
        const data = json.jobs || json.data || [];
        console.log(`Fetched ${data.length} jobs.`);
        setApiJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs from API, using fallback preseeded jobs:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Map API jobs to UI Job format
  const mappedApiJobs: Job[] = apiJobs.map((job: any) => ({
    id: job.id,
    title: job.title,
    company: job.startup?.name || "Unknown Startup",
    logo: getCompanyLogo(job.startup?.name || "Unknown Startup", job.startup?.logoUrl),
    logoUrl: job.startup?.logoUrl || null,
    description: job.description || null,
    requirements: job.requirements || null,
    companySlug: job.startup?.slug || null,
    workMode: job.isRemote ? "Remote" : "In office",
    location: job.location ? `${job.location.city || ''}, ${job.location.country}` : "Remote",
    salary: formatSalary(job.salaryMinUsd, job.salaryMaxUsd),
    postedTime: getJobPostedTime(job.postedAt),
    slug: job.slug || getJobSlug(job.title, job.startup?.name || "", job.id),
    sourceUrl: job.sourceUrl
  }));

  // Build merged datasets
  const mergedTrendingJobs = [...mappedApiJobs, ...TRENDING_JOBS];

  const mergedEngineeringJobs = [
    ...mappedApiJobs.filter(j => {
      const found = apiJobs.find(x => x.id === j.id);
      if (found) {
        const rf = (found.roleFamily || '').toLowerCase();
        const title = found.title.toLowerCase();
        return rf.includes("engineer") || rf.includes("tech") || rf.includes("dev") || title.includes("engineer") || title.includes("developer");
      }
      return false;
    }),
    ...ENGINEERING_JOBS
  ];

  const mergedProductJobs = [
    ...mappedApiJobs.filter(j => {
      const found = apiJobs.find(x => x.id === j.id);
      if (found) {
        const rf = (found.roleFamily || '').toLowerCase();
        const title = found.title.toLowerCase();
        return rf.includes("product") || rf.includes("pm") || title.includes("product");
      }
      return false;
    }),
    ...PRODUCT_JOBS
  ];

  const mergedDesignJobs = [
    ...mappedApiJobs.filter(j => {
      const found = apiJobs.find(x => x.id === j.id);
      if (found) {
        const rf = (found.roleFamily || '').toLowerCase();
        const title = found.title.toLowerCase();
        return rf.includes("design") || rf.includes("ux") || rf.includes("creative") || title.includes("designer");
      }
      return false;
    }),
    ...DESIGN_JOBS
  ];

  // Group API jobs by company to construct CompanyHiring entries
  const groupedCompanies: Record<string, CompanyHiring> = {};
  apiJobs.forEach((job: any) => {
    const startup = job.startup;
    const startupName = startup?.name || "Unknown Startup";
    if (!groupedCompanies[startupName]) {
      groupedCompanies[startupName] = {
        id: startup?.id || "unknown",
        name: startupName,
        logo: getCompanyLogo(startupName, startup?.logoUrl),
        tagline: startup?.shortDescription || `${startupName} is building the future of AI.`,
        size: startup?.employeeRange || "11-50 Employees",
        badges: [
          startup?.companyStage || "Early Stage",
          startup?.totalFundingUsd ? `$${Math.round(startup.totalFundingUsd / 1000000)}M Funding` : "Venture Backed",
          "AI Focus"
        ],
        jobs: []
      };
    }
    
    let category: "engineering" | "product" | "design" | "sales" | "marketing" | "other" = "other";
    const rf = (job.roleFamily || '').toLowerCase();
    const title = job.title.toLowerCase();
    if (rf.includes("engineer") || rf.includes("tech") || rf.includes("dev") || title.includes("engineer") || title.includes("developer")) category = "engineering";
    else if (rf.includes("product") || rf.includes("pm") || title.includes("product")) category = "product";
    else if (rf.includes("design") || rf.includes("ux") || rf.includes("creative") || title.includes("designer")) category = "design";
    else if (rf.includes("sales") || rf.includes("growth")) category = "sales";
    else if (rf.includes("marketing")) category = "marketing";

    groupedCompanies[startupName].jobs.push({
      id: job.id,
      title: job.title,
      type: job.isRemote ? "Remote" : "Full-time",
      salary: formatSalary(job.salaryMinUsd, job.salaryMaxUsd),
      location: job.location ? `${job.location.city || ''}, ${job.location.country}` : "Remote",
      postedTime: getJobPostedTime(job.postedAt),
      category,
      slug: job.slug || getJobSlug(job.title, startupName, job.id),
      sourceUrl: job.sourceUrl
    });
  });

  const apiCompanyJobs: CompanyHiring[] = Object.values(groupedCompanies);
  const mergedCompanyJobs = [...apiCompanyJobs, ...COMPANY_JOBS];

  const params = useParams();
  const routeSlug = params?.slug as string | undefined;
  const router = useRouter();

  // Check URL params on parameter changes (handles back/forward and sidebar navigation)
  useEffect(() => {
    const category = searchParams.get("category");
    
    if (category) {
      setSelectedCategory(category);
      if (category === "engineering") {
        setActiveExpertise("Engineering");
      } else if (category === "product") {
        setActiveExpertise("Product");
      } else if (category === "design") {
        setActiveExpertise("Design & Creative");
      } else {
        setActiveExpertise(null);
      }
    } else {
      setSelectedCategory(null);
      setActiveExpertise(null);
    }
  }, [searchParams]);

  // Handle active job based on routeSlug (URL path slug) or fallback query parameter jobId
  useEffect(() => {
    let active = true;
    const resolveJob = async () => {
      const targetJobIdOrSlug = routeSlug || searchParams.get("jobId");
      if (!targetJobIdOrSlug) {
        setActiveJobId(null);
        return;
      }

      // 1. Search in local preseeded jobs / existing apiJobs
      const foundLocal = findJobById(targetJobIdOrSlug, apiJobs);
      if (foundLocal) {
        setActiveJobId(foundLocal.id);
        return;
      }

      // If we are still loading, wait
      if (isLoading) return;

      // 2. Fetch from the specific slug endpoint if not found locally
      try {
        console.log(`Job not found locally. Fetching specific job from Worker API for target: ${targetJobIdOrSlug}...`);
        let resolvedId = targetJobIdOrSlug;
        if (targetJobIdOrSlug.length >= 36) {
          const last36 = targetJobIdOrSlug.slice(-36);
          const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
          if (uuidRegex.test(last36)) {
            resolvedId = last36;
          }
        }
        const res = await fetch(`https://graph-one-api.vcscorecard.workers.dev/api/v1/jobs/${resolvedId}`);
        if (res.ok && active) {
          const json = await res.json();
          if (json.success && json.data) {
            const fetchedJob = json.data;
            // Add to apiJobs
            setApiJobs(prev => {
              if (prev.some(j => j.id === fetchedJob.id)) return prev;
              return [...prev, fetchedJob];
            });
            setActiveJobId(fetchedJob.id);
          }
        }
      } catch (err) {
        console.error("Failed to fetch job from Worker API:", err);
      }
    };

    resolveJob();
    return () => {
      active = false;
    };
  }, [routeSlug, searchParams, isLoading]);

  const handleJobClick = (jobId: string, fromView?: 'dashboard' | 'directory') => {
    setActiveJobId(jobId);
    const job = findJobById(jobId, apiJobs);
    const targetSlug = job?.slug || getJobSlug(job?.title || "job", job?.company || "company", jobId);
    
    // Construct new URL path
    const category = searchParams.get("category");
    let url = `/jobs/${targetSlug}`;
    if (category) {
      url += `?category=${category}`;
    }
    if (fromView) {
      // Silence eslint unused warning
    }
    router.push(url);
  };

  const handleBackToJobs = () => {
    setActiveJobId(null);
    const category = searchParams.get("category");
    let url = "/jobs";
    if (category) {
      url += `?category=${category}`;
    }
    router.push(url);
  };

  // Helper to open details view with proper initial filters
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === "engineering") {
      setActiveExpertise("Engineering");
    } else if (category === "product") {
      setActiveExpertise("Product");
    } else if (category === "design") {
      setActiveExpertise("Design & Creative");
    } else {
      setActiveExpertise(null);
    }
    setActiveLocation(null);

    const params = new URLSearchParams(window.location.search);
    params.set("category", category);
    params.delete("jobId"); // Clear job detail if changing category
    router.push(`/jobs?${params.toString()}`);
  };

  const handleBackToDashboard = () => {
    setSelectedCategory(null);
    setActiveExpertise(null);
    setActiveLocation(null);
    
    const params = new URLSearchParams(window.location.search);
    params.delete("category");
    params.delete("jobId");
    const searchStr = params.toString();
    const newUrl = searchStr ? `/jobs?${searchStr}` : "/jobs";
    router.push(newUrl);
  };

  // Filter companies and jobs dynamically based on sidebar filter states
  const filteredCompanies = mergedCompanyJobs.map(company => {
    const matchingJobs = company.jobs.filter(job => {
      const expMatch = matchExpertise(job.title, job.category, activeExpertise);
      const locMatch = matchLocation(job.location, activeLocation);
      return expMatch && locMatch;
    });
    return { ...company, jobs: matchingJobs };
  }).filter(company => company.jobs.length > 0);

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 lg:pl-[250px] flex flex-col min-w-0">
        {/* Navbar / TopBar */}
        <TopBar />
        
        {/* Content Wrapper */}
        <div className="pt-[76px] px-6 md:px-8 pb-8 max-w-[1280px] mx-auto w-full flex flex-col gap-8">
      
      {activeJobId ? (
        <JobDetailView 
          jobId={activeJobId} 
          onBack={handleBackToJobs}
          onJobSelect={handleJobClick}
          apiJobs={apiJobs}
        />
      ) : selectedCategory ? (
        // ─── Wellfound-Style Jobs Directory Page (Category Detail View) ───
        <div className="flex flex-col min-h-screen">
          {/* Header Bar */}
          <div className="bg-white border-b border-[#eaecf0] py-4 px-6 md:px-10 flex items-center justify-end shadow-sm sticky top-[64px] z-20">
            <button 
              onClick={handleBackToDashboard}
              className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold text-[#475467] hover:text-[#f2135d] border border-[#eaecf0] rounded-xl hover:bg-[#f9fafb] transition-all cursor-pointer shadow-sm bg-white"
            >
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="mr-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"/>
              </svg>
              Back to dashboard
            </button>
          </div>

          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-2 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Company list cards (75% split) */}
              <div className="lg:col-span-9 flex flex-col gap-6 min-w-0">
                {filteredCompanies.length > 0 ? (
                  filteredCompanies.map(company => (
                    <div key={company.id} className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm flex flex-col hover:shadow-md transition-all">
                      {/* Company Header Info */}
                      <div className="flex items-start gap-4">
                        {company.logo}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[17px] font-extrabold text-[#101828] leading-tight">
                              {company.name}
                            </h3>
                            <span className="text-[#16a34a] font-extrabold text-[10.5px] px-2 py-0.5 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse"></span>
                              Actively Hiring
                            </span>
                          </div>
                          <p className="text-[13.5px] text-[#475467] font-semibold mt-1">
                            {company.tagline}
                          </p>
                          <span className="text-[11.5px] text-[#98a2b3] font-bold mt-1.5 block">
                            {company.size}
                          </span>
                        </div>
                      </div>

                      {/* Company Details Badges */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {company.badges.map((badge, idx) => (
                          <span key={idx} className="px-2.5 py-1 bg-[#f2f4f7] border border-[#e4e7ec] rounded-lg text-xs font-bold text-[#475467]">
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* Jobs Grouped inside Company Card */}
                      <div className="border-t border-[#f2f4f7] mt-5 pt-3 flex flex-col">
                        {company.jobs.map(job => (
                          <CompanyJobRow 
                            key={job.id} 
                            job={job} 
                            companyName={company.name} 
                            onJobClick={(id) => handleJobClick(id, 'directory')} 
                          />
                        ))}
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="bg-white border border-[#eaecf0] rounded-2xl p-10 text-center shadow-sm">
                    <h3 className="text-lg font-bold text-[#101828]">No matching jobs found</h3>
                    <p className="text-sm text-[#475467] mt-1">Try resetting your filters on the right sidebar.</p>
                    <button 
                      onClick={() => {
                        setActiveExpertise(null);
                        setActiveLocation(null);
                      }}
                      className="mt-4 px-4 py-2 bg-[#f2135d] hover:bg-[#db0f52] text-white text-[13px] font-bold rounded-xl shadow-sm transition-all cursor-pointer"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Dynamic Sidebars (25% split) */}
              <div className="lg:col-span-3 flex flex-col gap-6">
                
                {/* Dynamic Sidebar 1: Expertise */}
                <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 border-b border-[#f2f4f7] pb-3 mb-3">
                    <ExpertiseIconSidebar />
                    <h3 className="text-[15px] font-black text-[#101828] uppercase tracking-wider">
                      Expertise
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                    {[
                      "Accounting",
                      "Accommodations",
                      "Back-End Development",
                      "Data & Analytics",
                      "Data Science",
                      "Design & Creative",
                      "Engineering",
                      "Finance",
                      "Marketing",
                      "Operations",
                      "Product",
                      "Project Management",
                      "Recruiting",
                      "Sales",
                      "Sales & Account Management"
                    ].map(exp => {
                      const isActive = activeExpertise === exp;
                      return (
                        <button
                          key={exp}
                          onClick={() => setActiveExpertise(isActive ? null : exp)}
                          className={`w-full text-left py-2 px-3 text-[13px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer border border-transparent ${
                            isActive 
                              ? "bg-[#fff0f2] text-[#f2135d] border-[#ffd0db]" 
                              : "text-[#475467] hover:text-[#f2135d] hover:bg-[#f9fafb]"
                          }`}
                        >
                          <span>{exp}</span>
                          {isActive && (
                            <svg className="w-4 h-4 text-[#f2135d]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic Sidebar 2: Explore Locations */}
                <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 border-b border-[#f2f4f7] pb-3 mb-3">
                    <LocationIconSidebar />
                    <h3 className="text-[15px] font-black text-[#101828] uppercase tracking-wider">
                      Explore locations
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                    {[
                      "San Francisco",
                      "Los Angeles",
                      "Boston",
                      "Chicago",
                      "Seattle",
                      "Austin",
                      "New York",
                      "Denver",
                      "Washington DC",
                      "Atlanta",
                      "Remote",
                      "London",
                      "Toronto",
                      "Berlin",
                      "Singapore",
                      "Sydney",
                      "Tokyo"
                    ].map(loc => {
                      const isActive = activeLocation === loc;
                      return (
                        <button
                          key={loc}
                          onClick={() => setActiveLocation(isActive ? null : loc)}
                          className={`w-full text-left py-2 px-3 text-[13px] font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer border border-transparent ${
                            isActive 
                              ? "bg-[#fff0f2] text-[#f2135d] border-[#ffd0db]" 
                              : "text-[#475467] hover:text-[#f2135d] hover:bg-[#f9fafb]"
                          }`}
                        >
                          <span>{loc}</span>
                          {isActive && (
                            <svg className="w-4 h-4 text-[#f2135d]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button 
                    onClick={() => setActiveLocation(null)}
                    className="w-full mt-4 text-[13px] font-extrabold text-[#f2135d] hover:text-[#db0f52] transition-colors text-left pl-3 flex items-center gap-1 cursor-pointer"
                  >
                    View all locations
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      ) : (
        // ─── Main Dashboard Page View ───
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-2">
          
          {/* Top Grid Layout (75/25 split: 9 cols left, 3 cols right in a 12-column grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT: Carousel area & Job Lists (75% width) */}
            <div className="lg:col-span-9 flex flex-col min-w-0">
              
              {/* Carousel Header */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[19px] font-extrabold text-[#101828] tracking-tight font-heading">
                  Trending startups hiring now
                </h2>
                <button 
                  onClick={() => handleCategorySelect("all")}
                  className="flex items-center gap-1.5 text-[13px] font-bold text-[#344054] hover:text-[#f2135d] transition-all group cursor-pointer bg-transparent border-none outline-none"
                >
                  View all companies
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="transform group-hover:translate-x-0.5 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
                  </svg>
                </button>
              </div>

              <div className="relative mb-6">
                {/* Carousel Cards */}
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none lg:grid lg:grid-cols-4 lg:overflow-x-visible lg:pb-0">
                  <StartupCard
                    name="OpenAI"
                    logoElem={<OpenAILogo />}
                    tagline="Building safe & beneficial AGI"
                    websiteUrl="https://openai.com"
                    stats={[
                      { icon: <PeopleIcon />, value: "15,000+" },
                      { icon: <BriefcaseIcon />, value: "84" },
                      { icon: <ShieldIcon />, value: "Private" },
                    ]}
                  />
                  <StartupCard
                    name="Anthropic"
                    logoElem={<AnthropicLogo />}
                    tagline="AI safety & research lab"
                    websiteUrl="https://anthropic.com"
                    stats={[
                      { icon: <PeopleIcon />, value: "1,200+" },
                      { icon: <BriefcaseIcon />, value: "51" },
                      { icon: <NetworkIcon />, value: "Series B" },
                    ]}
                  />
                  <StartupCard
                    name="Cursor"
                    logoElem={<CursorLogo />}
                    tagline="AI-first code editor"
                    websiteUrl="https://cursor.com"
                    stats={[
                      { icon: <PeopleIcon />, value: "65+" },
                      { icon: <BriefcaseIcon />, value: "28" },
                      { icon: <NetworkIcon />, value: "Series A" },
                    ]}
                  />
                  <StartupCard
                    name="Mistral AI"
                    logoElem={<MistralLogo />}
                    tagline="Frontier generative AI models"
                    websiteUrl="https://mistral.ai"
                    stats={[
                      { icon: <PeopleIcon />, value: "250+" },
                      { icon: <BriefcaseIcon />, value: "20" },
                      { icon: <NetworkIcon />, value: "Series B" },
                    ]}
                  />
                </div>

                {/* Next arrow button */}
                <button 
                  onClick={() => handleCategorySelect("all")}
                  className="absolute right-[-16px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-[#eaecf0] shadow-md flex items-center justify-center hover:bg-[#f9fafb] hover:scale-105 active:scale-95 transition-all z-10 cursor-pointer hidden lg:flex"
                >
                  <svg width="15" height="15" fill="none" stroke="#344054" strokeWidth="2.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
                  </svg>
                </button>
              </div>

              {/* Jobs listings sections enclosed in rounded white cards with borders */}
              <div className="flex flex-col mt-4">
                
                {/* Category 1 */}
                <div>
                  <SectionHeader title="Trending startup jobs" linkText="View all jobs" onClick={() => handleCategorySelect("trending")}/>
                  <div className="bg-white border border-[#eaecf0] rounded-2xl px-6 py-1 shadow-sm mt-3">
                    {mergedTrendingJobs.slice(0, 5).map((job, idx) => (
                      <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedTrendingJobs.length - 1)} onClick={() => handleJobClick(job.id, 'dashboard')}/>
                    ))}
                  </div>
                </div>

                {/* Category 2 */}
                <div>
                  <SectionHeader title="Engineering jobs" linkText="View all engineering jobs" onClick={() => handleCategorySelect("engineering")}/>
                  <div className="bg-white border border-[#eaecf0] rounded-2xl px-6 py-1 shadow-sm mt-3">
                    {mergedEngineeringJobs.slice(0, 5).map((job, idx) => (
                      <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedEngineeringJobs.length - 1)} onClick={() => handleJobClick(job.id, 'dashboard')}/>
                    ))}
                  </div>
                </div>

                {/* Category 3 */}
                <div>
                  <SectionHeader title="Product jobs" linkText="View all product jobs" onClick={() => handleCategorySelect("product")}/>
                  <div className="bg-white border border-[#eaecf0] rounded-2xl px-6 py-1 shadow-sm mt-3">
                    {mergedProductJobs.slice(0, 5).map((job, idx) => (
                      <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedProductJobs.length - 1)} onClick={() => handleJobClick(job.id, 'dashboard')}/>
                    ))}
                  </div>
                </div>

                {/* Category 4 */}
                <div>
                  <SectionHeader title="Design jobs" linkText="View all design jobs" onClick={() => handleCategorySelect("design")}/>
                  <div className="bg-white border border-[#eaecf0] rounded-2xl px-6 py-1 shadow-sm mt-3">
                    {mergedDesignJobs.slice(0, 5).map((job, idx) => (
                      <JobRow key={job.id} job={job} isLast={idx === Math.min(4, mergedDesignJobs.length - 1)} onClick={() => handleJobClick(job.id, 'dashboard')}/>
                    ))}
                  </div>
                </div>

                {/* Load more button */}
                <div className="flex justify-center mt-6 mb-4">
                  <button 
                    onClick={() => handleCategorySelect("all")}
                    className="flex items-center gap-2 px-6 py-2.5 text-[13.5px] font-bold text-[#344054] bg-white border border-[#d0d5dd] rounded-xl shadow-sm hover:bg-[#f9fafb] hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    Load more jobs
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/>
                    </svg>
                  </button>
                </div>

              </div>

            </div>

            {/* RIGHT: Stacked Sidebar Widgets (25% width / 3 cols of 12-col grid) */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              
              {/* Widget 1: Inbox Sign up */}
              <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm">
                <h3 className="text-[17px] font-extrabold text-[#101828] leading-tight mb-2.5">
                  Get new jobs in<br/>your inbox
                </h3>
                <p className="text-[13px] text-[#475467] leading-relaxed mb-4 font-medium">
                  Join 50K+ professionals getting AI jobs handpicked daily.
                </p>
                
                <div className="flex flex-col gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full h-11 px-3.5 border border-[#d0d5dd] rounded-xl text-[14px] text-[#101828] placeholder-[#98a2b3] outline-none focus:border-[#f2135d] focus:ring-1 focus:ring-[#f2135d] transition-all bg-white"
                  />
                  <button 
                    onClick={handleNewsletterSignup}
                    className="w-full h-11 bg-[#f2135d] hover:bg-[#db0f52] active:scale-[0.98] text-white font-extrabold text-[13.5px] rounded-xl transition-all flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    Sign up
                  </button>
                </div>

                <div className="text-center text-xs font-bold text-[#98a2b3] my-3.5">or</div>

                <button 
                  onClick={handleGoogleLogin}
                  className="w-full h-11 bg-white border border-[#d0d5dd] hover:bg-[#f9fafb] active:scale-[0.98] text-[#344054] font-extrabold text-[13.5px] rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-sm cursor-pointer mb-3.5"
                >
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  Sign up with Google
                </button>
                
                <div className="text-[11.5px] text-[#98a2b3] text-center font-medium mt-0.5">
                  No spam. Unsubscribe anytime.
                </div>
              </div>

              {/* Widget 2: Level up your job search */}
              <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm">
                <h3 className="text-[16px] font-extrabold text-[#101828] mb-4">
                  Level up your job search
                </h3>
                <div className="flex flex-col gap-4 mb-5.5">
                  {[
                    { icon: <SearchIcon/>, text: "Unique jobs in niche industries" },
                    { icon: <DollarIcon/>, text: "Set salary & equity upfront" },
                    { icon: <FilterIcon/>, text: "Personalized job filters" },
                    { icon: <ResumeIcon/>, text: "Showcase skills beyond a resume" },
                    { icon: <RecruiterIcon/>, text: "Let founders and recruiters reach out" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0">{item.icon}</div>
                      <span className="text-[13px] text-[#475467] font-medium leading-tight">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => handleCategorySelect("all")}
                  className="w-full h-11 bg-white border border-[#d0d5dd] hover:bg-[#f9fafb] active:scale-[0.98] text-[#101828] font-extrabold text-[13.5px] rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  Sign up & search
                </button>
              </div>

              {/* Widget 3: Know your worth */}
              <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 shadow-sm">
                <h3 className="text-[16px] font-extrabold text-[#101828] mb-2">
                  Know your worth
                </h3>
                <p className="text-[13px] text-[#475467] leading-relaxed mb-4 font-medium">
                  Know your worth. Filter by industry, job title, location & more.
                </p>
                <button 
                  onClick={() => handleCategorySelect("all")}
                  className="w-full h-11 bg-white border border-[#d0d5dd] hover:bg-[#f9fafb] active:scale-[0.98] text-[#101828] font-extrabold text-[13.5px] rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  Salary calculator
                </button>
              </div>

              {/* Widget 4: Never miss the right opportunity */}
              <div className="bg-[#fff8f9] border border-[#ffd0db] rounded-2xl p-6 shadow-sm flex flex-col items-start">
                <div className="w-10 h-10 rounded-full bg-white border border-[#ffd0db] flex items-center justify-center mb-4">
                  <svg className="w-5.5 h-5.5 text-[#f2135d]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a3 3 0 11-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                  </svg>
                </div>
                <h3 className="text-[16px] font-extrabold text-[#101828] leading-tight mb-2">
                  Never miss the right opportunity
                </h3>
                <p className="text-[13px] text-[#475467] leading-relaxed mb-4 font-medium">
                  Get notified when new AI jobs match your interests and skills.
                </p>
                <button onClick={handleCreateAlert} className="w-full h-11 bg-[#f2135d] hover:bg-[#db0f52] active:scale-[0.98] text-white font-extrabold text-[13.5px] rounded-xl transition-all flex items-center justify-center shadow-sm cursor-pointer">
                  Create job alert
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
} 

export default function JobsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#f2135d]"></div>
      </div>
    }>
      <JobsContent />
    </Suspense>
  );
}
