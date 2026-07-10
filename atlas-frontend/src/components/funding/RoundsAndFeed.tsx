import Link from "next/link";
import { useState } from "react";
import {
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { BrandAmazon, BrandIconiq, BrandMicrosoft, BrandNEA, BrandThrive } from "./icons";
export function RoundsAndFeed() {
  const rounds = [
    { name: "OpenAI", amt: "$40B", series: "Series F", date: "Mar 2025", lead: <BrandMicrosoft /> , website: "https://openai.com" },
    { name: "Anthropic", amt: "$4B", series: "Series E", date: "Mar 2025", lead: <BrandAmazon />, website: "https://anthropic.com" },
    { name: "Cursor", amt: "$900M", series: "Series C", date: "Feb 2025", lead: <BrandThrive /> , website: "https://cursor.com" },
    { name: "Perplexity", amt: "$500M", series: "Series D", date: "Jan 2025", lead: <BrandNEA /> , website: "https://perplexity.ai" },
    { name: "ElevenLabs", amt: "$180M", series: "Series C", date: "Jan 2025", lead: <BrandIconiq /> , website: "https://elevenlabs.io" },
  ];
  const feed = [
    { name: "Cursor", text: "$900M Series C", sub: "Thrive Capital led the round", time: "2h", color: "#0B0B0F", website: "https://cursor.com" },
    { name: "Anthropic", text: "$4B Series E", sub: "Amazon led the round", time: "4h", color: "#E8D9C9", website: "https://anthropic.com" },
    { name: "Lovable", text: "$45M Series A", sub: "Accel led the round", time: "6h", color: "#FF5A4E", website: "https://lovable.dev" },
    { name: "Harvey", text: "$300M Series D", sub: "Sequoia led the round", time: "8h", color: "#1A2E2A", website: "https://www.harvey.ai/" },
    { name: "Synthesia", text: "$180M Series C", sub: "NEA led the round", time: "10h", color: "#0B0B0F", website: "https://synthesia.io" },
  ];
  const [logoFailed, setLogoFailed] = useState(false);
  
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
            href="#"
            className="shrink-0 text-[12px] font-medium text-[#FF5A4E] hover:opacity-80"
          >
            View all rounds →
          </Link>
        </div>

        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-5 gap-3">
          {rounds.map((r) => (
            <div
              key={r.name}
              className="
                min-h-[240px]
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
                <div
                  className="relative mb-5 h-10 w-10 rounded-[12px]"
                >
                 {!logoFailed ? (
                  <img
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${r.website}`}
                    alt={r.name}
                    width={40}
                    height={40}
                    onError={() => setLogoFailed(true)}
                    style={{ objectFit: "contain" }}
                  />
                ) : (
                  <span className="text-sm font-bold">
                    {r.name[0]}
                  </span>
                )}
                </div>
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
                  {r.lead}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile / Tablet */}
        <div className="lg:hidden relative w-full min-w-0 overflow-hidden">
          <div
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
              <div
                key={r.name}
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
                  <div
                    className="relative mb-4 h-10 w-10 rounded-[10px]"
                  >
                     {!logoFailed ? (
                      <img
                        src={`https://www.google.com/s2/favicons?sz=64&domain=${r.website}`}
                        alt={r.name}
                        width={40}
                        height={40}
                        onError={() => setLogoFailed(true)}
                        style={{ objectFit: "contain" }}
                      />
                    ) : (
                      <span className="text-sm font-bold">
                        {r.name[0]}
                      </span>
                    )}
                  </div>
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
                    {r.lead}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop arrows */}
        <button
          aria-label="Previous rounds"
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
          aria-label="Next rounds"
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
            href="#"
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

              {/* Avatar */}
              <div
                className="relative h-7 w-7 shrink-0 rounded-lg"
              >
                 {!logoFailed ? (
                  <img
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${f.website}`}
                    alt={f.name}
                    width={40}
                    height={40}
                    onError={() => setLogoFailed(true)}
                    style={{ objectFit: "contain" }}
                  />
                ) : (
                  <span className="text-sm font-bold">
                    {f.name[0]}
                  </span>
                )}
              </div>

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
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}