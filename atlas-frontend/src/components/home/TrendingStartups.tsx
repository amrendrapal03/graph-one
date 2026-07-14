"use client";
import Link from "next/link";
import type { Startup } from "@/data/startups";

const cardBgs = [
  "linear-gradient(135deg, #FFF8EE 0%, #FFF0D6 100%)",
  "linear-gradient(135deg, #EDFFF8 0%, #D0F7EB 100%)",
  "linear-gradient(135deg, #EEF4FF 0%, #D8E8FF 100%)",
  "linear-gradient(135deg, #F4EEFF 0%, #E8D8FF 100%)",
  "linear-gradient(135deg, #EEF8FF 0%, #D8EEFF 100%)",
  "linear-gradient(135deg, #FFF0F5 0%, #FFD8E8 100%)",
];

const statColors = [
  "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6", "#0EA5E9", "#EC4899",
];

export default function TrendingStartups({ startups }: { startups: Startup[] }) {
  const items = startups.slice(0, 7);
  const featured = items[0];
  const rest = items.slice(1, 7);

  return (
    <section
      className="mb-12 relative"
      style={{ background: "radial-gradient(circle at top center, rgba(255,90,95,.04), transparent 55%)" }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-0 items-start justify-between mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold mb-2 tracking-wide"
            style={{ background: "rgba(255,90,95,0.08)", color: "#FF5A5F" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] inline-block"/>
            TRENDING NOW
          </div>
          <h2 className="text-[clamp(22px,3vw,32px)] font-black text-[#111] leading-tight">Trending AI Startups</h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">Discover the fastest-growing AI companies making waves right now.</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0 mt-1">
          <div className="flex items-center gap-1.5 text-[11px] text-[#10B981] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block animate-pulse"/>
            Updated just now
          </div>
          <Link href="/startups/all?sort=Trending"
            className="text-[12px] font-bold px-4 py-2 rounded-xl border hover:shadow-sm transition-all"
            style={{ color: "#FF5A5F", borderColor: "#FF5A5F" }}>
            View all startups →
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.3fr_repeat(3,1fr)] gap-4 mt-8">

        {/* Featured large card */}
        <Link
          href={`/startups/${featured.slug}`}
          className="lg:row-span-2 rounded-[24px] lg:rounded-[32px] overflow-hidden flex flex-col relative group hover:scale-[1.015] transition-all duration-300 min-h-[380px] md:min-h-[440px] lg:min-h-[520px]"
          style={{
            background: `linear-gradient(180deg, rgba(255,255,255,.82) 0%, rgba(255,255,255,.88) 100%), linear-gradient(135deg, #FFECEF 0%, #FFF3F5 45%, #FFF8F9 100%)`,
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,90,95,.18)",
            boxShadow: "0 24px 60px rgba(255,90,95,.08), 0 4px 20px rgba(255,90,95,.04)",
          }}
        >
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 25%, rgba(255,90,95,.10) 0%, rgba(255,90,95,.04) 35%, transparent 70%)" }}/>

          {/* Logo area */}
          <div className="flex items-center justify-center relative h-[220px] sm:h-[280px] md:h-[320px] lg:h-[340px]">
            <svg className="absolute inset-0 w-full h-full opacity-70" viewBox="0 0 600 400">
              <path d="M80 200C160 60 420 80 520 220" stroke="#FFE8EA" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <path d="M60 260C200 360 440 330 550 150" stroke="#FFF0F2" strokeWidth="2" fill="none"/>
            </svg>
            <div className="absolute top-6 left-6 w-2 h-2 rounded-full bg-[#FF5A5F] opacity-20"/>
            <div className="absolute top-12 right-8 w-1.5 h-1.5 rounded-full bg-[#FF5A5F] opacity-15"/>
            <div className="absolute bottom-10 left-10 w-1 h-1 rounded-full bg-[#FF5A5F] opacity-10"/>
            <div className="absolute top-8 right-16 w-1 h-1 rounded-full bg-[#FF5A5F] opacity-12"/>

            <div className="flex flex-col items-center gap-0">
              <div className="relative flex items-center justify-center z-20" style={{ marginBottom: "-30px" }}>
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-[160px] h-[160px] rounded-full opacity-20"
                    style={{ background: "radial-gradient(circle, #FF5A5F 0%, transparent 70%)" }}/>
                  <div className="rounded-[30px] bg-white flex items-center justify-center overflow-hidden relative z-10"
                    style={{ border: "1px solid rgba(255,255,255,.9)", boxShadow: "0 25px 60px rgba(255,90,95,.12)" }}>
                    <img src={`https://www.google.com/s2/favicons?sz=128&domain=${featured.website}`}
                      alt={featured.name} width={105} height={105} style={{ objectFit: "contain" }}/>
                  </div>
                </div>
              </div>

              {/* Podium */}
              <div className="relative w-[280px] h-[140px]" style={{ marginTop: "-10px" }}>
                <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[260px] h-[80px] rounded-full"
                  style={{ background: "radial-gradient(circle, rgba(255,90,95,.10) 0%, rgba(255,90,95,.04) 45%, transparent 75%)", filter: "blur(16px)" }}/>
                <svg width="280" height="140" viewBox="0 0 280 140" className="absolute inset-0">
                  <defs>
                    <linearGradient id="topSurface" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#FFFDFD"/>
                    </linearGradient>
                    <linearGradient id="frontWall" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFF7F8"/><stop offset="100%" stopColor="#FFEDEE"/>
                    </linearGradient>
                    <linearGradient id="ringGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#FFFDFD"/>
                    </linearGradient>
                    <linearGradient id="innerPlatform" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFF0F2"/><stop offset="100%" stopColor="#FFE4E7"/>
                    </linearGradient>
                  </defs>
                  <ellipse cx="140" cy="110" rx="100" ry="28" fill="#FFCDD2" opacity=".18"/>
                  <path d="M55 72 C75 58 205 58 225 72 L225 96 C205 112 75 112 55 96 Z" fill="url(#frontWall)"/>
                  <ellipse cx="140" cy="72" rx="85" ry="24" fill="url(#topSurface)"/>
                  <path d="M85 66 C98 58 182 58 195 66 L195 78 C182 86 98 86 85 78 Z" fill="#FDEBED" opacity=".55"/>
                  <ellipse cx="140" cy="66" rx="55" ry="16" fill="url(#ringGrad)"/>
                  <path d="M108 63 C118 57 162 57 172 63 L172 72 C162 78 118 78 108 72 Z" fill="#FFC8CD" opacity=".9"/>
                  <ellipse cx="140" cy="63" rx="32" ry="10" fill="url(#innerPlatform)"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="px-5 pb-5" style={{ marginTop: "-60px", position: "relative", zIndex: 30 }}>
            <h3 className="text-center text-[#111] font-extrabold text-[24px] sm:text-[28px] md:text-[32px] lg:text-[34px]"
              style={{ fontWeight: 800, lineHeight: 1, marginBottom: "12px" }}>{featured.name}</h3>
            <div className="flex justify-center" style={{ marginBottom: "36px" }}>
              <span className="px-4 py-1.5 rounded-full"
                style={{ fontSize: "13px", fontWeight: 600, color: "#FF5A5F", background: "#FFF6F6", border: "1px solid rgba(255,90,95,.25)" }}>
                {featured.category}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2 mb-6">
              {[
                { label: "Funding", value: featured.totalFunding ?? "$13B+" },
                { label: "Employees", value: featured.employees ?? "4,000+" },
                { label: "Open Jobs", value: featured.open_job_count ? `${featured.open_job_count}` : "—" },
              ].map((stat, si) => (
                <div key={stat.label} className="text-center">
                  <div className="w-7 h-7 rounded-lg mx-auto mb-1 flex items-center justify-center"
                    style={{ background: "rgba(255,90,95,0.08)" }}>
                    <svg width="12" height="12" fill="none" stroke="#FF5A5F" strokeWidth="2" viewBox="0 0 24 24">
                      {si === 0 && <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>}
                      {si === 1 && <><circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></>}
                      {si === 2 && <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2"/></>}
                    </svg>
                  </div>
                  <p className="text-[13px] font-black text-[#111]">{stat.value}</p>
                  <p className="text-[9px] text-[#9CA3AF]">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="w-full flex items-center justify-center gap-2 py-4 mt-4 rounded-2xl text-[14px] font-bold transition-all duration-300 group-hover:bg-white/60"
              style={{ color: "#FF5A5F", background: "rgba(255,255,255,0.35)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,.75)", boxShadow: "0 8px 24px rgba(255,90,95,.06)" }}>
              View company profile →
            </div>
          </div>
        </Link>

        {/* 6 small cards */}
        {rest.map((s, i) => {
          const color = statColors[i % statColors.length];
          const bg    = cardBgs[i % cardBgs.length];
          return (
          <Link key={s.id} href={`/startups/${s.slug}`}
            className="rounded-3xl overflow-hidden hover:shadow-xl hover:scale-[1.015] transition-all duration-300 flex flex-col relative"
            style={{
                background: `linear-gradient(180deg, rgba(255,255,255,.88), rgba(255,255,255,.72)), ${bg}`,
                minHeight: 210,
                border: `1px solid ${color}40`,
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              boxShadow: "0 18px 45px rgba(0,0,0,.04)",
            }}>
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse 80% 60% at 50% 30%, ${color}22 0%, transparent 70%)` }}/>
            <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 300 220">
              <path d="M20 110C80 40 220 50 280 120" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M10 160C100 200 200 180 290 90" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <div className="absolute top-4 right-5 w-2 h-2 rounded-full opacity-30" style={{ background: color }}/>
              <div className="absolute top-8 left-6 w-1.5 h-1.5 rounded-full opacity-20" style={{ background: color }}/>

            <div className="flex flex-col items-center pt-5 pb-3 px-4 flex-1 relative z-10">
              <div className="w-[60px] h-[60px] rounded-2xl bg-white shadow-lg flex items-center justify-center overflow-hidden mb-4"
                style={{ background: `${color}18`, color: color }}>
                <img src={`https://www.google.com/s2/favicons?sz=128&domain=${s.website}`} alt={s.name} width={60} height={60} style={{ objectFit: "contain" }}/>
              </div>
              <p className="text-[15px] font-bold text-[#111] text-center leading-tight mb-2">{s.name}</p>
              <span className="inline-block text-[10px] font-bold px-3 py-1 rounded-full"
                style={{ background: `${color}18`, color: color }}>
                {s.category}
              </span>
            </div>

            <div className="grid grid-cols-3 mx-3 mb-5 relative z-10" style={{ borderTop: `1px solid ${color}15`, paddingTop: "18px" }}>
              {[
                { label: "Funding", value: s.totalFunding ?? "$1B+", icon: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></> },
                { label: "Employees", value: s.employees ?? "500+", icon: <><circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></> },
                { label: "Open Jobs", value: s.open_job_count ? `${s.open_job_count}` : "—", icon:<><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2"/></> },
              ].map((stat, si) => (
                <div key={stat.label} className="flex flex-col items-center py-2.5 gap-1"
                  style={{ borderRight: si < 2 ? `1px solid ${color}20` : "none" }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: `${color}18` }}>
                    <svg width="12" height="12" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">{stat.icon}</svg>
                  </div>
                  <p className="text-[13px] font-black text-[#111] leading-none">{stat.value}</p>
                  <p className="text-[9px] text-[#9CA3AF] leading-none">{stat.label}</p>
                </div>
              ))}
            </div>
          </Link>
        );
        })}
      </div>

      {/* CTA banner */}
      <div className="mt-6 flex flex-col md:flex-row gap-4 md:gap-0 items-start md:items-center justify-between px-6 py-5 rounded-[28px]"
        style={{ background: "linear-gradient(180deg,#FFFFFF 0%,#FFF7F8 100%)", border: "1px solid rgba(255,255,255,.9)", boxShadow: "0 12px 40px rgba(255,90,95,.05)" }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#FF5A5F" }}>
            <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24">
              <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/><polyline points="16,7 22,7 22,13"/>
            </svg>
          </div>
          <div>
            <p className="text-[13px] font-bold text-[#111]">Want deeper insights?</p>
            <p className="text-[11px] text-[#9CA3AF]">Explore detailed company profiles, funding rounds, investors, and hiring trends.</p>
          </div>
        </div>
        <Link href="/startups"
          className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-[12px] font-bold text-white hover:opacity-90 transition-opacity"
          style={{ background: "#FF5A5F" }}>
          Explore all startups →
        </Link>
      </div>
    </section>
  );
}