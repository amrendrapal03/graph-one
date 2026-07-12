"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import {
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { BrandAmazon, BrandIconiq, BrandMicrosoft, BrandNEA, BrandThrive } from "@/components/funding/icons";

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function Logo({
  website,
  name,
  className,
}: {
  website: string;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      {!failed ? (
        <img
          src={`https://www.google.com/s2/favicons?sz=64&domain=${website}`}
          alt={name}
          width={40}
          height={40}
          onError={() => setFailed(true)}
          style={{ objectFit: "contain", borderRadius: "8px" }}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-sm font-bold">
          {name[0]}
        </span>
      )}
    </div>
  );
}

// Curated brand logos — add new investors here as you build components for them.
// Anyone not in this list automatically falls back to a favicon via <Logo />.
const CURATED_INVESTOR_LOGOS: Record<string, React.ReactNode> = {
  microsoft: <BrandMicrosoft />,
  amazon: <BrandAmazon />,
  thrive: <BrandThrive />,
  "thrive capital": <BrandThrive />,
  nea: <BrandNEA />,
  iconiq: <BrandIconiq />,
};

function InvestorLogo({ name, website }: { name: string; website: string }) {
  const curated = CURATED_INVESTOR_LOGOS[name.toLowerCase()];
  if (curated) return <>{curated}</>;
  return <Logo website={website} name={name} className="h-5 w-16" />;
}

export function RoundsAndFeed() {
  const rounds = [
    { name: "OpenAI", amt: "$40B", series: "Series F", date: "Mar 2025", leadName: "Microsoft", leadWebsite: "https://microsoft.com", website: "https://openai.com" },
    { name: "Anthropic", amt: "$4B", series: "Series E", date: "Mar 2025", leadName: "Amazon", leadWebsite: "https://amazon.com", website: "https://anthropic.com" },
    { name: "Cursor", amt: "$900M", series: "Series C", date: "Feb 2025", leadName: "Thrive Capital", leadWebsite: "https://thrivecap.com", website: "https://cursor.com" },
    { name: "Perplexity", amt: "$500M", series: "Series D", date: "Jan 2025", leadName: "NEA", leadWebsite: "https://nea.com", website: "https://perplexity.ai" },
    { name: "ElevenLabs", amt: "$180M", series: "Series C", date: "Jan 2025", leadName: "ICONIQ", leadWebsite: "https://iconiqcapital.com", website: "https://elevenlabs.io" },
    { name: "Harvey", amt: "$300M", series: "Series D", date: "Dec 2024", leadName: "NEA", leadWebsite: "https://nea.com", website: "https://www.harvey.ai" },
    { name: "Mistral AI", amt: "$640M", series: "Series B", date: "Jun 2024", leadName: "Thrive Capital", leadWebsite: "https://thrivecap.com", website: "https://mistral.ai" },
    { name: "Synthesia", amt: "$180M", series: "Series C", date: "Nov 2024", leadName: "ICONIQ", leadWebsite: "https://iconiqcapital.com", website: "https://synthesia.io" },
  ];
  const feed = [
    { name: "Cursor", text: "$900M Series C", sub: "Thrive Capital led the round", time: "2h", website: "https://cursor.com" },
    { name: "Anthropic", text: "$4B Series E", sub: "Amazon led the round", time: "4h", website: "https://anthropic.com" },
    { name: "Lovable", text: "$45M Series A", sub: "Accel led the round", time: "6h", website: "https://lovable.dev" },
    { name: "Harvey", text: "$300M Series D", sub: "Sequoia led the round", time: "8h", website: "https://www.harvey.ai/" },
    { name: "Synthesia", text: "$180M Series C", sub: "NEA led the round", time: "10h", website: "https://synthesia.io" },
  ];

  const scrollerRef = useRef<HTMLDivElement>(null);
  const desktopScrollerRef = useRef<HTMLDivElement>(null);

  function scrollByAmount(dir: "left" | "right") {
    const el = desktopScrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  }

  return (
    <section className="mt-6 w-full max-w-full overflow-hidden grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_340px]">
      {/* Biggest funding rounds */}
      <div
        className="
          relative
          min-w-0
          w-full
          rounded-[16px]
          border
          border-[#ECECEC]
          bg-white
          p-5
          shadow-[0_1px_2px_rgba(16,24,40,.04),0_1px_3px_rgba(16,24,40,.06)]
        "
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0B0B0F]">
            Biggest funding rounds
          </h2>

          <Link
            href="/funding/leaderboards/largest-rounds"
            className="shrink-0 text-[12px] font-medium text-[#FF5A4E] hover:opacity-80"
          >
            View all rounds →
          </Link>
        </div>

        {/* Desktop */}
        <div
          ref={desktopScrollerRef}
          className="
            hidden
            lg:flex
            gap-3
            overflow-x-auto
            overscroll-x-contain
            pb-2
            scroll-smooth
            snap-x
            snap-mandatory
            [-ms-overflow-style:none]
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {rounds.map((r) => (
            <Link
              key={r.name}
              href={`/startups/${slugify(r.name)}`}
              className="
                min-h-[240px]
                w-[calc((100%-48px)/5)]
                min-w-[calc((100%-48px)/5)]
                flex-shrink-0
                snap-start
                rounded-[14px]
                border
                border-[#ECECEC]
                bg-[#FBFBFB]
                p-4
                flex
                flex-col
                transition-shadow
                hover:shadow-md
              "
            >
              <div className="flex justify-center">
                <Logo website={r.website} name={r.name} className="mb-5 h-10 w-10 rounded-[12px]" />
              </div>

              <h3 className="text-[12px] font-bold text-[#0B0B0F]">
                {r.name}
              </h3>

              <p className="mt-1 text-[20px] font-bold tracking-[-0.03em] text-[#FF5A4E]">
                {r.amt}
              </p>

              <p className="mt-1 text-[10px] font-bold text-[#0B0B0F]">
                {r.series}
              </p>

              <p className="text-[9px] font-semibold text-[#9CA3AF]">
                {r.date}
              </p>

              <div className="mt-auto">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                  Lead investor
                </p>

                <div className="mt-1.5 flex h-5 items-center">
                  <InvestorLogo name={r.leadName} website={r.leadWebsite} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile / Tablet */}
        <div className="lg:hidden relative w-full min-w-0 overflow-hidden">
          <div
            ref={scrollerRef}
            className="
              flex
              w-full
              gap-3
              overflow-x-auto
              overscroll-x-contain
              pb-2
              snap-x
              snap-mandatory
              touch-pan-x
              [-ms-overflow-style:none]
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {rounds.map((r) => (
              <Link
                key={r.name}
                href={`/startups/${slugify(r.name)}`}
                className="
                  w-[165px]
                  min-w-[165px]
                  flex-shrink-0
                  snap-start
                  rounded-[14px]
                  border
                  border-[#ECECEC]
                  bg-[#FBFBFB]
                  p-3
                "
              >
                <div className="flex justify-center">
                  <Logo website={r.website} name={r.name} className="mb-4 h-10 w-10 rounded-[10px]" />
                </div>

                <h3 className="text-[12px] font-bold text-[#0B0B0F]">
                  {r.name}
                </h3>

                <p className="mt-1 text-[20px] font-bold tracking-[-0.03em] text-[#FF5A4E]">
                  {r.amt}
                </p>

                <p className="mt-1 text-[10px] font-bold text-[#0B0B0F]">
                  {r.series}
                </p>

                <p className="text-[9px] text-[#9CA3AF]">
                  {r.date}
                </p>

                <div className="mt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Lead investor
                  </p>

                  <div className="mt-1.5 flex h-5 items-center">
                    <InvestorLogo name={r.leadName} website={r.leadWebsite} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop arrows */}
        <button
          type="button"
          aria-label="Previous rounds"
          onClick={() => scrollByAmount("left")}
          className="
            absolute
            -left-4
            top-1/2
            hidden
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#ECECEC]
            bg-white
            text-[#6B7280]
            shadow-[0_6px_16px_rgba(15,23,42,.08)]
            lg:flex
          "
        >
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          aria-label="Next rounds"
          onClick={() => scrollByAmount("right")}
          className="
            absolute
            -right-4
            top-1/2
            hidden
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#ECECEC]
            bg-white
            text-[#6B7280]
            shadow-[0_6px_16px_rgba(15,23,42,.08)]
            lg:flex
          "
        >
          <ChevronRight size={16} />
        </button>
      </div>

     {/* Activity feed */}
      <div
        className="
          flex
          h-full
          min-w-0
          w-full
          flex-col
          rounded-[16px]
          border
          border-[#ECECEC]
          bg-white
          p-5
          shadow-[0_1px_2px_rgba(16,24,40,.04),0_1px_3px_rgba(16,24,40,.06)]
        "
      >
        {/* Header */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-[#0B0B0F]">
            Funding activity feed
          </h2>

          <Link
            href="/funding/activity"
            className="shrink-0 text-[10px] font-medium text-[#FF5A4E] hover:opacity-80"
          >
            View all →
          </Link>
        </div>

        <p className="mb-4 text-[10px] font-medium capitalize tracking-[0.08em] text-[#9CA3AF]">
          Today
        </p>

        <ul className="relative flex-1 h-full min-w-0 border-l-[1.5px] border-[#ECECEC] pl-4">
          {feed.map((f) => (
            <li
              key={f.name}
              className="relative mb-3 flex items-start gap-3 last:mb-0"
            >
              {/* Timeline dot */}
              <span
                className="
                  absolute
                  -left-[20.3px]
                  top-3.5
                  h-2
                  w-2
                  rounded-full
                  border-[3px]
                  border-[#ECECEC]
                  bg-[#FBFBFB]
                "
              />

              <Link
                href={`/startups/${slugify(f.name)}`}
                className="flex min-w-0 flex-1 items-start gap-3 rounded-md transition hover:opacity-80"
              >
                {/* Avatar */}
                <Logo website={f.website} name={f.name} className="h-7 w-7 shrink-0 rounded-lg" />

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] leading-5 break-words">
                    <span className="font-bold text-[#0B0B0F]">
                      {f.name}
                    </span>
                    <span className="text-[#6B7280]">{" raised "}</span>
                    <span className="font-bold text-[#0B0B0F]">
                      {f.text}
                    </span>
                  </p>

                  <p className="mt-0.5 text-[9px] text-[#9CA3AF] break-words">
                    {f.sub}
                  </p>
                </div>

                {/* Time */}
                <span className="shrink-0 pt-[1px] text-[8px] font-medium text-[#9CA3AF]">
                  {f.time}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}