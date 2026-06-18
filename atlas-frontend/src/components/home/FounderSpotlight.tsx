"use client";
import { useState } from "react";
import Link from "next/link";
import { FOUNDERS_SPOTLIGHT, type Founder } from "@/data/homepage";
import { HScroll, SectionHead, VerifiedBadge } from "./shared";

const domainMap: Record<string, string> = {
  "OpenAI": "openai.com", "Anthropic": "anthropic.com", "NVIDIA": "nvidia.com",
  "Google DeepMind": "deepmind.com", "Perplexity": "perplexity.ai",
  "Scale AI": "scale.com", "Mistral AI": "mistral.ai",
  "Databricks": "databricks.com", "World Labs": "worldlabs.ai", "xAI": "x.ai",
};

function FounderCard({ founder }: { founder: Founder }) {
  const [src, setSrc] = useState(founder.photo);
  const [attempt, setAttempt] = useState(0);
  const [hovered, setHovered] = useState(false);
  const fallbacks = [
    founder.photo,
    `https://ui-avatars.com/api/?name=${encodeURIComponent(founder.name)}&size=400&background=${founder.initBg.replace("#", "")}&color=fff&bold=true&font-size=0.35`,
  ];
  const handleError = () => {
    const next = attempt + 1;
    if (next < fallbacks.length) { setAttempt(next); setSrc(fallbacks[next]); }
  };
  return (
    <Link href={`/startups/${founder.companySlug}`}
      className="flex-shrink-0 w-[160px] sm:w-[185px] rounded-2xl overflow-hidden border border-[#EBEBEB] bg-white hover:shadow-lg hover:border-[#D0D0D0] transition-all duration-300 cursor-pointer"
      style={{ display: "block" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "3/4", background: "#F5F5F5" }}>
        <img src={src} alt={founder.name}
          className="w-full h-full object-cover object-top transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
          onError={handleError}/>
        <div className="absolute inset-0 transition-opacity duration-300"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 40%, transparent 65%)", opacity: hovered ? 1 : 0.85 }}/>
        <div className="absolute bottom-3 left-3 w-8 h-8 rounded-xl border-2 border-white shadow-lg flex items-center justify-center bg-white overflow-hidden">
          <img src={`https://www.google.com/s2/favicons?sz=64&domain=${domainMap[founder.company] ?? "google.com"}`}
            alt={founder.company} width={50} height={50} style={{ objectFit: "contain" }}/>
        </div>
        <div className="absolute bottom-3 right-3 transition-all duration-300"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(4px)" }}>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
            <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="text-[9px] text-white/90 font-medium whitespace-nowrap">{founder.location}</span>
          </div>
        </div>
      </div>
      <div className="p-3.5">
        <div className="flex items-center gap-1.5 mb-0.5">
          <p className="text-[13px] font-bold text-[#111] leading-tight truncate">{founder.name}</p>
          {founder.verified && <VerifiedBadge />}
        </div>
        <p className="text-[11px] text-[#717171] mb-2 leading-snug">{founder.role}</p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg"
            style={{ background: "rgba(255,90,95,0.08)", color: "#FF5A5F" }}>
            {founder.company}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function FounderSpotlight() {
  return (
    <section className="mb-12">
      <SectionHead title="Founder Spotlight" href="/founders" label="View all founders →"/>
      <HScroll cardWidth={195}>
        {FOUNDERS_SPOTLIGHT.map(f => <FounderCard key={f.id} founder={f}/>)}
      </HScroll>
    </section>
  );
}