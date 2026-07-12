"use client";
import { useState } from "react";
import Link from "next/link";
import type { FundingRound } from "@/data/homepage";
import { HScroll, SectionHead } from "./shared";

const CARD_ACCENTS = [
   "#1a3a1a", // deep forest
  "#4a0a2a", // deep magenta
  "#003a4d", // deep teal
  "#3d1a00", // deep amber
  "#1a1a4d", // deep indigo
  "#5c3020", // deep brown-red
  "#0a3d6b", // deep blue
  "#2e1566", // deep purple
  "#004d3d", // deep green
  "#6b2e10", // deep orange
];

function FundingCard({ r }: { r: FundingRound }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const waveId = `wave-${r.id}`;
  return (
    <Link href={`/startups/${r.slug}`}
      className="flex-shrink-0 w-[180px] sm:w-[200px] rounded-2xl relative flex flex-col justify-between p-5 hover:scale-[1.02] min-h-[170px] sm:min-h-[185px] transition-transform duration-200 overflow-hidden"
      style={{ background: `linear-gradient(150deg, ${r.accentColor} 0%, #080808 100%)` }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 55%)" }}/>
      <svg className="absolute bottom-0 left-0 w-full pointer-events-none" height="80" viewBox="0 0 200 80"
        preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={waveId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
          </linearGradient>
        </defs>
        <path d="M0 55 Q25 35 50 50 Q75 65 100 45 Q125 25 150 40 Q175 55 200 35 L200 80 L0 80 Z" fill={`url(#${waveId})`}/>
        <path d="M0 65 Q30 50 60 62 Q90 74 120 58 Q150 42 180 55 Q195 62 200 55 L200 80 L0 80 Z" fill="rgba(255,255,255,0.05)"/>
      </svg>
      <div className="flex items-center gap-2.5 relative z-10">
        <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
          {!logoFailed ? (
            <img src={`https://www.google.com/s2/favicons?sz=64&domain=${r.website}`}
              alt={r.company} width={50} height={50} onError={() => setLogoFailed(true)} style={{ objectFit: "contain" }}/>
          ) : (
            <span className="text-white font-bold text-[13px]">{r.logoInitial}</span>
          )}
        </div>
        <div>
          <p className="text-[13px] font-semibold text-white leading-tight">{r.company}</p>
          <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.45)" }}>{r.round}</p>
        </div>
      </div>
      <div className="relative z-10 mt-5">
        <p className="text-[30px] font-black text-white leading-none tracking-tight mb-1.5">{r.amount}</p>
        <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.5)" }}>
          Led by <span className="font-semibold text-white">{r.leadInvestor}</span>
        </p>
        <p className="text-[10px] mt-1.5" style={{ color: "rgba(255,255,255,0.28)" }}>{r.timeAgo}</p>
      </div>
    </Link>
  );
}

export default function FundingRounds({ rounds }: { rounds: FundingRound[] }) {
  return (
    <section className="mb-12">
      <SectionHead title="Latest Funding Rounds" href="/startups/all?sort=Most+Funded" label="View all funding →"/>
      <HScroll cardWidth={210}>
        {rounds.map((r, idx) => (
  <FundingCard key={r.id} r={{ ...r, accentColor: CARD_ACCENTS[idx % CARD_ACCENTS.length] }} />
))}
      </HScroll>
    </section>
  );
}