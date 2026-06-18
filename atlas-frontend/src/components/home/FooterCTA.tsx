import Link from "next/link";

export default function FooterCTA() {
  return (
    <section className="rounded-3xl overflow-hidden mb-10 relative"
      style={{ background: "linear-gradient(135deg, #FF5A5F 0%, #C0392B 55%, #7B0000 100%)" }}>
      <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" aria-hidden="true">
        <defs><pattern id="ctadots" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="white"/>
        </pattern></defs>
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
        <div className="grid grid-cols-2 gap-5">
          {[
            { label: "Real-time Data", desc: "Live updates on funding, companies and markets.", icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
            { label: "Advanced Filters", desc: "Powerful search and custom analytics.", icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/></svg> },
            { label: "Global Coverage", desc: "Comprehensive data across 98 countries.", icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
            { label: "Save & Track", desc: "Bookmark and get alerts on what matters.", icon: <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> },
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
  );
}