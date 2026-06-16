"use client";
import Link from "next/link";

const SOCIALS = [
  {
    label: "Twitter / X",
    href: "https://x.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.628 5.905-5.628Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Discord",
    href: "https://discord.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    ),
  },
];

const COLUMN_LINKS = {
  "AI News": [
    { label: "Latest News", href: "/news" },
    { label: "Funding News", href: "/news?category=funding" },
    { label: "Product Updates", href: "/news?category=tools" },
    { label: "Company News", href: "/news" },
    { label: "All News", href: "/news" },
  ],
  "AI Startups": [
    { label: "Discover Startups", href: "/startups" },
    { label: "Top Startups", href: "/startups?filter=top" },
    { label: "Recently Funded", href: "/startups?filter=funded" },
    { label: "Startup Directory", href: "/startups" },
    { label: "Submit Startup", href: "/contribute/startup" },
  ],
  "AI Investors": [
    { label: "Top Investors", href: "/investors" },
    { label: "VC Directory", href: "/investors?type=vc" },
    { label: "Investor Portfolio", href: "/investors" },
    { label: "Recent Investments", href: "/investors" },
    { label: "Add Investor", href: "/contribute/investor" },
  ],
  "AI Products": [
    { label: "Featured Products", href: "/products" },
    { label: "New Launches", href: "/products?filter=new" },
    { label: "Product Directory", href: "/products" },
    { label: "Product Categories", href: "/products" },
    { label: "Submit Product", href: "/contribute/product" },
  ],
  "AI Jobs": [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Top Companies", href: "/jobs?filter=top" },
    { label: "Remote Jobs", href: "/jobs?filter=remote" },
    { label: "Job Categories", href: "/jobs" },
    { label: "Post a Job", href: "/jobs/new" },
  ],
};

const BOTTOM_LINKS = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
  ],
  Partners: [
    { label: "Advertise", href: "/advertise" },
    { label: "API Access", href: "/docs/api" },
    { label: "Data Partnerships", href: "/partnerships" },
  ],
  Legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0B0F19] text-white border-t border-slate-900 mt-10">
      <div className="px-6 lg:px-10 py-12 max-w-7xl mx-auto">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Brand Column */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-rose-500"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" fill="white" />
                  <path
                    d="M2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="white"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <div>
                <p className="text-[16px] font-bold tracking-tight text-white">GraphOne</p>
              </div>
            </div>
            
            <p className="text-[13px] text-slate-400 leading-relaxed max-w-xs">
              The intelligence layer for the AI ecosystem. Real-time news, startups, investors, products & jobs — all in one place.
            </p>
            
            {/* Social links */}
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full border border-slate-800 hover:border-slate-600 bg-slate-900/50 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-5 gap-6">
            {Object.entries(COLUMN_LINKS).map(([heading, items]) => (
              <div key={heading} className="space-y-3">
                <p className="text-[11px] font-bold text-white uppercase tracking-wider select-none">
                  {heading}
                </p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-slate-400 hover:text-white transition-colors duration-150"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 lg:border-l lg:border-slate-800/80 lg:pl-8 flex flex-col justify-start">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 mb-3.5 shadow-[0_0_15px_rgba(239,68,68,0.08)]">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            
            <h3 className="text-[15px] font-bold text-white mb-1">Stay ahead in AI</h3>
            <p className="text-[12.5px] text-slate-400 leading-relaxed mb-4">
              Get the latest AI news, funding updates, and job opportunities in your inbox.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-[#0F172A] border border-slate-800 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-white placeholder-slate-500 text-xs rounded-xl px-3.5 py-2.5 outline-none transition-all"
                  required
                />
                <button
                  type="submit"
                  className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>No spam. Unsubscribe anytime.</span>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(BOTTOM_LINKS).map(([heading, items]) => (
              <div key={heading} className="space-y-3">
                <p className="text-[11px] font-bold text-white uppercase tracking-wider select-none">
                  {heading}
                </p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-slate-400 hover:text-white transition-colors duration-150"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-[13px] text-slate-500 select-none">
            © 2026 GraphOne. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
