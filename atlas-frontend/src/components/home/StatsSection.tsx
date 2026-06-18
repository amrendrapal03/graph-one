const STATS = [
  {
    value: "32,480+", label: "AI Companies", growth: "+2.7% this month", color: "#FF5A5F",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M9 21V9m6 12V9"/>
      </svg>
    ),
  },
  {
    value: "8,920+", label: "Founders", growth: "+3.1% this month", color: "#3B82F6",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/>
      </svg>
    ),
  },
  {
    value: "6,210+", label: "Investors", growth: "+8.0% this month", color: "#10B981",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/><polyline points="16,7 22,7 22,13"/>
      </svg>
    ),
  },
  {
    value: "$202B+", label: "Funding Tracked", growth: "+75% YoY 2025", color: "#F59E0B",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    value: "18,240+", label: "News & Updates", growth: "+4.2% this month", color: "#8B5CF6",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/>
        <path d="M18 14h-8M18 18h-8M18 10h-8"/>
      </svg>
    ),
  },
  {
    value: "98", label: "Countries Covered", growth: "Global reach", color: "#0EA5E9",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
];

export default function StatsSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-10 py-5 border-y border-[#F0F0F0] mb-10">
      <div className="flex overflow-x-auto lg:grid lg:grid-cols-6 no-scrollbar gap-0 xl:divide-x divide-[#F0F0F0]">
        {STATS.map((s, i) => (
          <div key={s.label}
            className={`flex items-center gap-3 px-4 py-3 ${i === 0 ? "pl-0" : ""} ${i === STATS.length - 1 ? "pr-0" : ""}`}>
            <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: `${s.color}14`, color: s.color }}>
              {s.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[17px] font-black text-[#111] leading-tight tracking-tight">{s.value}</p>
              <p className="text-[10px] text-[#9CA3AF] leading-tight truncate mt-0.5">{s.label}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <svg width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                  style={{ color: s.color, flexShrink: 0 }}>
                  <polyline points="18 15 12 9 6 15"/>
                </svg>
                <p className="text-[9px] font-semibold leading-tight truncate" style={{ color: s.color }}>{s.growth}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}