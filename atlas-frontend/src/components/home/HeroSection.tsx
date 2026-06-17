"use client";
import Link from "next/link";

/* ─── Square icon card ─────────────────────────────────────────── */
function OrbCard({
  website,
  label,
  slug,
  style,
  delay,
  size = 82,
}: {
  website: string;
  label: string;
  slug: string;
  style: React.CSSProperties;
  delay: string;
  size?: number;
}) {
  return (
    <Link
      href={`/startups/${slug}`}
      className="absolute flex flex-col items-center justify-center gap-2 bg-white rounded-2xl border border-[#F0F0F0] shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{
        width: size,
        height: size,
        ...style,
        animation: `floatY 4s ease-in-out ${delay} infinite`,
      }}
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=128&domain=${website}`}
        alt={label}
        width={24}
        height={24}
        style={{ objectFit: "contain" }}
      />
      <span className="text-[11px] font-semibold text-[#222] text-center leading-tight px-1">
        {label}
      </span>
    </Link>
  );
}

/* ─── "Most searched" pill ─────────────────────────────────────── */
function SearchPill({
  name,
  website,
  label,
}: {
  name: string;
  website: string;
  label: string;
}) {
  return (
    <Link
      href={`/startups/${name}`}
      className="flex-shrink-0 flex items-center gap-1.5 bg-white border border-[#E5E5E5] rounded-lg px-2.5 py-1.5 hover:border-[#C8C8C8] hover:shadow-sm transition-all duration-200"
    >
      <img
        src={`https://www.google.com/s2/favicons?sz=64&domain=${website}`}
        alt={label}
        width={16}
        height={16}
        className="flex-shrink-0"
        style={{ objectFit: "contain" }}
      />
      <span className="text-[12.5px] font-semibold text-[#374151] whitespace-nowrap">
        {label}
      </span>
    </Link>
  );
}

/* ─── Main hero ────────────────────────────────────────────────── */
export default function HeroSection() {
  const CX = 180;
  const CY = 180;

  /* 5 spoke angles */
  const angles = [-90, -18, 54, 126, 198];

  const pt = (angle: number, r: number) => ({
    x: CX + r * Math.cos((angle * Math.PI) / 180),
    y: CY + r * Math.sin((angle * Math.PI) / 180),
  });

  /* 5 concentric rings like the reference */
  const rings = [40, 70, 100, 130, 160];

  /* Sparse dots per ring — only a handful, placed at specific angles */
  const ringDots: { r: number; angles: number[]; size: number; opacity: number }[] = [
    { r: 55,  angles: [0, 72, 144, 216, 288],              size: 2.5, opacity: 0.35 },
    { r: 95,  angles: [20, 92, 164, 236, 308, 56, 128],    size: 3,   opacity: 0.30 },
    { r: 140, angles: [10, 46, 82, 118, 190, 262, 334],    size: 3,   opacity: 0.25 },
    { r: 185, angles: [0, 36, 72, 108, 144, 216, 252, 288, 324], size: 3.5, opacity: 0.55 },
    { r: 225, angles: [18, 54, 90, 126, 162, 198, 234, 270, 306, 342], size: 2.5, opacity: 0.20 },
  ];

  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 py-4 lg:py-6">
  <div className="mx-auto max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-center min-h-[380px]">
        {/* ── LEFT ─────────────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col justify-center max-w-[580px]">

          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold mb-5 tracking-wide w-fit"
            style={{ background: "#FEF0F0", color: "#FF5A5F" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] inline-block animate-pulse" />
            LIVE AI INTELLIGENCE
          </div>

          <h1 className="text-[clamp(28px,4.5vw,50px)] font-black text-[#111] leading-[1.1] tracking-tight mb-4">
            The Global Intelligence<br />
            Layer <span style={{ color: "#FF5A5F" }}>for AI.</span>
          </h1>

          <p className="text-[15px] text-[#717171] leading-relaxed mb-7 max-w-[460px]">
            One graph connecting companies, founders, investors, products,
            funding and talent.
          </p>

          <div className="flex items-center gap-3 bg-white border border-[#EBEBEB] rounded-2xl px-4 py-3 shadow-sm hover:border-[#D0D0D0] focus-within:border-[#FF5A5F] focus-within:ring-2 focus-within:ring-[#FF5A5F]/10 transition-all max-w-[560px] mb-5">
            <svg width="17" height="17" fill="none" stroke="#9CA3AF" strokeWidth="1.8" viewBox="0 0 24 24" className="flex-shrink-0">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              suppressHydrationWarning
              type="text"
              placeholder="Search companies, founders, investors, products or funding rounds..."
              className="flex-1 outline-none bg-transparent text-[13px] text-[#222] placeholder-[#B0B0B0] min-w-0"
            />
            <button
              suppressHydrationWarning
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
              style={{ background: "#FF5A5F" }}
              aria-label="Search"
            >
              <svg width="15" height="15" fill="none" stroke="white" strokeWidth="2.4" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
  <span className="text-[12px] font-semibold text-[#9CA3AF]">Most searched</span>
  <div className="flex items-center gap-2 flex-wrap">
    <SearchPill name="databricks" website="databricks.com" label="Databricks" />
    <SearchPill name="notion" website="notion.so" label="Notion" />
    <SearchPill name="pinecone" website="pinecone.io" label="Pinecone" />
    <SearchPill name="weaviate" website="weaviate.io" label="Weaviate" />
    <SearchPill name="langchain" website="langchain.com" label="LangChain" />
  </div>
</div>
        </div>

        {/* ── RIGHT: orbital diagram ────────────────────────────────── */}
        <div className="relative hidden lg:flex items-center justify-center w-full">
          <div className="relative flex-shrink-0" style={{ width: 360, height: 360 }}>

            {/* ── SVG ── */}
            <svg
              viewBox="0 0 360 360"
              width="360"
              height="360"
              className="absolute inset-0"
              aria-hidden="true"
            >
              <defs>
                {/* Soft outer wash */}
                <radialGradient id="bgWash" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                </radialGradient>
                {/* Multi-layer center glow matching reference */}
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#FF5A5F" stopOpacity="0.30" />
                  <stop offset="35%"  stopColor="#FF5A5F" stopOpacity="0.14" />
                  <stop offset="70%"  stopColor="#FF5A5F" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#FF5A5F" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background wash */}
              <circle cx={CX} cy={CY} r="230" fill="url(#bgWash)" />

              {/* Layered glow — large then medium for depth */}
              <circle cx={CX} cy={CY} r="170" fill="url(#coreGlow)" />
              <circle cx={CX} cy={CY} r="90"  fill="url(#innerGlow)" />

              {/* ── 5 concentric dashed rings ── */}
              {rings.map((r) => (
                <circle
                  key={r}
                  cx={CX} cy={CY} r={r}
                  fill="none"
                  stroke="#FF5A5F"
                  strokeOpacity={r <= 95 ? 0.18 : 0.14}
                  strokeWidth="0.8"
                  strokeDasharray="5 7"
                />
              ))}

              {/* ── Spokes — thin, subtle ── */}
              {angles.map((a, i) => {
                const end = pt(a, 165);
                return (
                  <line
                    key={`spoke-${i}`}
                    x1={CX} y1={CY}
                    x2={end.x} y2={end.y}
                    stroke="#FF5A5F"
                    strokeOpacity="0.19"
                    strokeWidth="0.9"
                  />
                );
              })}

              {/* ── Spoke endpoint dots ── */}
              {angles.map((a, i) => {
                const end = pt(a, 165);
                return (
                  <circle
                    key={`endpoint-${i}`}
                    cx={end.x} cy={end.y}
                    r="4.5"
                    fill="#FF5A5F"
                    fillOpacity="0.75"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* ── Sparse ring dots (reference-style) ── */}
              {ringDots.map(({ r, angles: dotAngles, size, opacity }) =>
                dotAngles.map((a, i) => {
                  const p = pt(a, r);
                  return (
                    <circle
                    key={`dot-${r}-${i}`}
                    cx={parseFloat(p.x.toFixed(4))} cy={parseFloat(p.y.toFixed(4))}
                    r={size}
                      fill="#FF5A5F"
                      fillOpacity={opacity}
                    />
                  );
                })
              )}
            </svg>

            {/* ── Center: rounded hexagon stack (SVG-based for true rounded hex) ── */}
            <div
              className="absolute flex items-center justify-center"
              style={{ left: CX, top: CY, transform: "translate(-50%, -50%)", zIndex: 20, width: 160, height: 160 }}
            >
              <svg width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                <defs>
                  {/* Rounded hexagon paths at 3 sizes, all centered at 80,80 */}

                  {/* Outer hex: r=74, corner radius=14 */}
                  <clipPath id="hexOuter">
                    <path d="
                      M80,6
                      L137,39 L137,105
                      L80,138 L23,105
                      L23,39 Z
                    " />
                  </clipPath>
                </defs>

                {/* Outermost glow halo */}
                <path
                  d="M80 8 L140 43 L140 117 L80 152 L20 117 L20 43 Z"
                  fill="rgba(255,90,95,0.06)"
                  stroke="rgba(255,90,95,0.08)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />

                {/* Outer white hex — smooth rounded corners via strokeLinejoin + large rx trick */}
                <path
                  d="M80 14 L134 46 L134 110 L80 142 L26 110 L26 46 Z"
                  fill="white"
                  stroke="rgba(255,90,95,0.08)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  style={{ filter: "drop-shadow(0 4px 16px rgba(255,90,95,0.10))" }}
                />

                {/* Middle pink-tinted hex */}
                <path
                  d="M80 26 L122 50 L122 98 L80 122 L38 98 L38 50 Z"
                  fill="#FFF3F3"
                  strokeLinejoin="round"
                />

                {/* Inner coral hex */}
                <path
                  d="M80 40 L108 57 L108 91 L80 108 L52 91 L52 57 Z"
                  fill="#FF5A5F"
                  strokeLinejoin="round"
                  style={{ filter: "drop-shadow(0 4px 14px rgba(255,90,95,0.40))" }}
                />

                {/* Logo icon centered at 80,74 */}
                <g transform="translate(67, 62)">
                  <path d="M13 0L0 6.5l13 6.5 13-6.5L13 0z" fill="white" />
                  <path d="M0 19.5l13 6.5 13-6.5M0 13l13 6.5 13-6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </g>
              </svg>
            </div>

            {/* ── Orbital cards ── */}
            {/* ── Orbital cards ── */}

<OrbCard
  website="openai.com"
  label="OpenAI"
  slug="openai"
  size={82}
  delay="0s"
  style={{
    left: 139,
    top: -5,
  }}
/>

<OrbCard
  website="cursor.com"
  label="Cursor"
  slug="cursor"
  size={82}
  delay="0.5s"
  style={{
    right: -5,
    top: 115,
  }}
/>

<OrbCard
  website="perplexity.ai"
  label="Perplexity"
  slug="perplexity"
  size={82}
  delay="1s"
  style={{
    right: 20,
    bottom: 20,
  }}
/>

<OrbCard
  website="midjourney.com"
  label="Midjourney"
  slug="midjourney"
  size={82}
  delay="1.5s"
  style={{
    left: 20,
    bottom: 20,
  }}
/>

<OrbCard
  website="anthropic.com"
  label="Anthropic"
  slug="anthropic"
  size={82}
  delay="2s"
  style={{
    left: -5,
    top: 105,
  }}
/>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; }
        }
      `}</style>
    </section>
  );
}