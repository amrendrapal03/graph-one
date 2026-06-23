"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const SIDEBAR_W = 200;

function HexagonLogo() {
  return (
    <div className="flex-shrink-0" style={{ width: 38, height: 38 }}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
        <polygon
          points="19,2 35,10.5 35,27.5 19,36 3,27.5 3,10.5"
          fill="#FF5A5F"
        />
        <path d="M19 11.5L12 15.5L19 19.5L26 15.5L19 11.5z" fill="white" />
        <path
          d="M12 19.5L19 23.5L26 19.5"
          stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"
        />
        <path
          d="M12 23.5L19 27.5L26 23.5"
          stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"
        />
      </svg>
    </div>
  );
}

const Icons = {
  Home: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"
        fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.7" strokeLinejoin="round"
      />
      <path
        d="M9 21V13h6v8"
        stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),
  Rocket: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
        fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.6" strokeLinejoin="round"
      />
      <path
        d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
        fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.6" strokeLinejoin="round"
      />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  ),
  Cube: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
        fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.65" strokeLinejoin="round"
      />
      <polyline points="3.27,6.96 12,12.01 20.73,6.96" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <line x1="12" y1="22.08" x2="12" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  Users: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.65" strokeLinecap="round" fill="none" />
      <circle cx="9" cy="7" r="4" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.65" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  ),
  Coins: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="6" rx="7" ry="3" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.65" />
      <path d="M5 6v5c0 1.66 3.13 3 7 3s7-1.34 7-3V6" stroke={color} strokeWidth="1.65" strokeLinecap="round" fill="none" />
      <path d="M5 11v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" stroke={color} strokeWidth="1.65" strokeLinecap="round" fill="none" />
      <path d="M8 14.5c1.1.55 2.5.85 4 .85s2.9-.3 4-.85" stroke={color} strokeWidth="1.45" strokeLinecap="round" fill="none" />
    </svg>
  ),
  Briefcase: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="7" width="20" height="14" rx="2" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.65" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke={color} strokeWidth="1.65" strokeLinecap="round" fill="none" />
      <line x1="2" y1="13" x2="22" y2="13" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  Newspaper: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"
        fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.65" strokeLinejoin="round"
      />
      <polyline points="14,2 14,8 20,8" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
      <path d="M2 15h10M2 18h6M2 12h3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  PlusSquare: ({ color }: { color: string }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.65" />
      <line x1="12" y1="8" x2="12" y2="16" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
      <line x1="8" y1="12" x2="16" y2="12" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
};

const NAV_MAIN = [
  { href: "/",          label: "Home",        color: "#FF5A5F", icon: "Home"      },
  { href: "/startups",  label: "AI Startups", color: "#3B82F6", icon: "Rocket"    },
  { href: "/products",  label: "AI Products", color: "#10B981", icon: "Cube"      },
  { href: "/investors/sequoia-capital", label: "Investors",   color: "#F59E0B", icon: "Users"     },
  { href: "/funding",   label: "Funding",     color: "#22C55E", icon: "Coins"     },
  { href: "/jobs",      label: "Jobs",        color: "#0EA5E9", icon: "Briefcase" },
  { href: "/news",      label: "News",        color: "#8B5CF6", icon: "Newspaper" },
] as const;

const NAV_CONTRIBUTE = [
  { href: "/submit/startup", label: "Submit Startup", color: "#FF5A5F", icon: "Rocket"     },
  { href: "/submit/product", label: "Submit Product", color: "#6366F1", icon: "PlusSquare" },
] as const;

type IconName = keyof typeof Icons;

export default function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => { setOpen(false); }, [path]);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("sidebar:open", handler);
    return () => window.removeEventListener("sidebar:open", handler);
  }, []);

  const SidebarInner = () => (
    <div
      className="flex flex-col h-full overflow-y-auto overflow-x-hidden"
      style={{ scrollbarWidth: "none" } as React.CSSProperties}
    >
      {/* ── Logo ── */}
      <Link
  href="/"
  className="flex items-center gap-3 px-5 flex-shrink-0 hover:opacity-90 transition-opacity"
  style={{ height: 58 }}
>
        <HexagonLogo />
        <span className="text-[17px] font-bold text-[#111] tracking-tight">
          GraphOne
        </span>
      </Link>

      {/* ── Main nav ── */}
      <nav className="px-3 mt-1">
        {NAV_MAIN.map((item) => {
          const IconComp = Icons[item.icon as IconName];
          const active =
            item.href === "/"
              ? path === "/"
              : path
              ? path.startsWith(item.href)
              : false;

          // ── KEY FIX: NO inline style for background.
          // All bg states handled purely via className so hover works.
          const rowClass = [
            "flex items-center gap-3 px-3 py-[8px] rounded-xl mb-2",
            "text-[14px] font-medium transition-all duration-150",
            active
              ? "bg-[#FEF0F0] hover:bg-[#FEE8E8]"
              : "bg-transparent hover:bg-[#F7F7F7]",
          ].join(" ");

          const labelColor = active ? "#FF5A5F" : "#374151";
          const iconColor  = active ? "#FF5A5F" : item.color;

          return (
            <Link key={item.href} href={item.href} className={rowClass}>
              <span className="flex-shrink-0 flex items-center justify-center" style={{ width: 24 }}>
                <IconComp color={iconColor} />
              </span>
              <span style={{ color: labelColor }}>{item.label}</span>
            </Link>
          );
        })}

        {/* ── Divider ── */}
        <div className="my-6 mx-1" style={{ height: 1, background: "#F0F0F0" }} />

        {/* ── Contribute label ── */}
        <div className="mb-2 px-3">
          <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">
            Contribute
          </p>
        </div>

        {/* ── Contribute items ── */}
        {NAV_CONTRIBUTE.map((item) => {
          const IconComp = Icons[item.icon as IconName];
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-[8px] rounded-xl mb-2 text-[14px] font-medium text-[#374151] bg-transparent hover:bg-[#F7F7F7] transition-colors"
            >
              <span className="flex-shrink-0 flex items-center justify-center" style={{ width: 24 }}>
                <IconComp color={item.color} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );



  if (isMobile) {
    return (
      <>
        {open && (
          <div
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
        )}
        <aside
          className="fixed top-0 left-0 h-screen z-50 bg-white border-r border-[#EBEBEB] shadow-2xl transition-transform duration-300"
          style={{
            width: SIDEBAR_W,
            transform: open ? "translateX(0)" : `translateX(-${SIDEBAR_W + 10}px)`,
          }}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-[#F7F7F7] hover:bg-[#EBEBEB] transition-colors z-10"
            aria-label="Close menu"
          >
            <svg width="12" height="12" fill="none" stroke="#484848" strokeWidth="2.2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <SidebarInner />
        </aside>
      </>
    );
  }

  return (
    <aside
      className="fixed left-0 top-0 h-screen bg-white border-r border-[#EBEBEB] z-40"
      style={{ width: SIDEBAR_W }}
    >
      <SidebarInner />
    </aside>
  );
}
