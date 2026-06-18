import Link from "next/link";

const NAV_COLS = [
  {
    heading: "AI News",
    links: [
      { label: "Latest News", href: "/news" },
      { label: "Funding News", href: "/news?tag=funding" },
      { label: "Product Updates", href: "/news?tag=products" },
      { label: "Company News", href: "/news?tag=companies" },
      { label: "Trending Stories", href: "/news?sort=trending" },
    ],
  },

  {
    heading: "AI Startups",
    links: [
      { label: "Discover Startups", href: "/startups" },
      { label: "Top Startups", href: "/startups/all?sort=Trending" },
      { label: "Recently Funded", href: "/startups/all?sort=Most+Funded" },
      { label: "Startup Directory", href: "/startups/all" },
      { label: "Submit Startup", href: "/submit/startup" },
    ],
  },

  {
    heading: "AI Investors",
    links: [
      { label: "Top Investors", href: "/investors" },
      { label: "VC Directory", href: "/investors?type=vc" },
      { label: "Angel Investors", href: "/investors?type=angel" },
      { label: "Recent Investments", href: "/investors?sort=recent" },
      { label: "Add Investor", href: "/submit/investor" },
    ],
  },

  {
    heading: "AI Products",
    links: [
      { label: "Featured Products", href: "/products" },
      { label: "New Launches", href: "/products?sort=new" },
      { label: "Top Rated Tools", href: "/products?sort=rating" },
      { label: "Product Directory", href: "/products/all" },
      { label: "Submit Product", href: "/submit/product" },
    ],
  },

  {
    heading: "AI Jobs",
    links: [
      { label: "Browse Jobs", href: "/jobs" },
      { label: "Remote Jobs", href: "/jobs?type=remote" },
      { label: "AI Engineering", href: "/jobs?category=engineering" },
      { label: "Marketing Roles", href: "/jobs?category=marketing" },
      { label: "Post a Job", href: "/submit/job" },
    ],
  },
];
const BOTTOM_COLS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    heading: "Partners",
    links: [
      { label: "Advertise", href: "/advertise" },
      { label: "API Access", href: "/api" },
      { label: "Data Partnerships", href: "/partnerships" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const SOCIALS = [
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.628 5.905-5.628Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: "Discord",
    href: "https://discord.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
];

export default function Footer({ plClassName = "lg:pl-[200px]" }: { plClassName?: string }) {
  return (
    // NEW
<footer style={{ background: "#1A2E35" }}>
  <div className={`w-full ${plClassName}`}>
      {/* ── Top section ── */}
      <div className="px-6 lg:px-10 pt-10 pb-8">
        <div
  className="
    grid
    grid-cols-1
    lg:grid-cols-[220px_1fr_260px]
    gap-10
  ">

          {/* Brand */}
          <div className="flex-shrink-0 max-w-[320px]">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#FF5A5F" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" fill="white"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="1.8"/>
                </svg>
              </div>
              <p className="text-[16px] font-semibold text-white tracking-[-0.02em]">GraphOne</p>
            </div>
            <p className="text-[12.5px] leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>
              The intelligence layer for the AI ecosystem. Real-time news, startups, investors, products & jobs — all in one place.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.55)" }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div
  className="
    grid
    grid-cols-2
    sm:grid-cols-3
    lg:grid-cols-5
    gap-x-8
    gap-y-8
    "
    >
            {NAV_COLS.map(col => (
              <div key={col.heading}>
                <p className="text-[11px] font-semibold text-white mb-3 tracking-[0.04em]">{col.heading}</p>
                <ul className="space-y-2">
                  {col.links.map(link => (
  <li key={`${col.heading}-${link.label}`}>
                      <Link href={link.href}
                        className="text-[12px] transition-colors hover:text-white"
                        style={{ color: "rgba(255,255,255,0.45)" }}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Email subscribe */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "rgba(255,90,95,0.15)" }}>
              <svg width="18" height="18" fill="none" stroke="#FF5A5F" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <p className="text-[15px] font-semibold text-white mb-2 tracking-[-0.02em]">Stay ahead in AI</p>
            <p className="text-[12px] leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
              Get the latest AI news, funding updates, and job opportunities in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                suppressHydrationWarning
                type="email"
                placeholder="Enter your email"
                className="
  w-full
  sm:flex-1
  px-3
  py-2
  rounded-xl
  text-[12px]
  outline-none
"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              />
              <button suppressHydrationWarning
                className="w-full
  sm:w-auto
  flex-shrink-0
  px-4
  py-2
  rounded-xl text-[12px] font-bold text-white transition-opacity hover:opacity-90"
                style={{ background: "#FF5A5F" }}>
                Subscribe
              </button>
            </div>
            <p className="text-[10px] mt-2 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.25)" }}>
              <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}/>

      {/* ── Bottom section ── */}
      <div className="px-6 lg:px-10 py-6">
        <div
  className="
    flex
    flex-col
    lg:flex-row
    lg:items-start
    justify-between
    gap-8">
          {/* Bottom link columns */}
          <div
  className="
    grid
    grid-cols-2
    sm:grid-cols-3
    gap-8
  "
>
            {BOTTOM_COLS.map(col => (
              <div key={col.heading}>
                <p className="text-[11px] font-bold text-white mb-2.5 tracking-wide">{col.heading}</p>
                <ul className="space-y-1.5">
                  {col.links.map(link => (
  <li key={`${col.heading}-${link.label}`}>
                      <Link href={link.href}
                        className="text-[12px] transition-colors hover:text-white"
                        style={{ color: "rgba(255,255,255,0.35)" }}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* Copyright */}
          <p className="text-[12px] flex-shrink-0 mt-1" style={{ color: "rgba(255,255,255,0.25)" }}>
            © {new Date().getFullYear()} GraphOne. All rights reserved.
          </p>
        </div>
      </div>
      </div>
    </footer>
  );
}