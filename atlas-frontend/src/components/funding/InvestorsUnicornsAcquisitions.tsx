"use client";

import { useState } from "react";
import Link from "next/link";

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
    <div className={`relative overflow-hidden rounded-[6px] ${className ?? ""}`}>
      {!failed ? (
        <img
          src={`https://www.google.com/s2/favicons?sz=64&domain=${website}`}
          alt={name}
          width={40}
          height={40}
          onError={() => setFailed(true)}
          style={{ objectFit: "contain" }}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-sm font-bold">
          {name[0]}
        </span>
      )}
    </div>
  );
}

export function InvestorsUnicornsAcquisitions() {
  const investors = [
    { name: "Sequoia Capital", deals: "32 ", website: "https://www.sequoiacap.com/" },
    { name: "Accel", deals: "28 ", website: "https://www.accel.com/" },
    { name: "Lightspeed", deals: "24 ", website: "https://www.lsvp.com/" },
    { name: "General Catalyst", deals: "22 ", website: "https://www.generalcatalyst.com/" },
    { name: "Andreessen Horowitz", deals: "20 ", website: "https://a16z.com/" },
  ];
  const unicorns = [
    { name: "Cursor", val: "$10B+", date: "Feb 2025", bg: "#0B0B0F", website: "https://www.cursor.com/" },
    { name: "Perplexity", val: "$18B+", date: "Jan 2025", bg: "#FFFFFF", website: "https://www.perplexity.ai/" },
    { name: "ElevenLabs", val: "$3B+", date: "Jan 2025", bg: "#0B0B0F", website: "https://www.elevenlabs.io/" },
    { name: "Harvey", val: "$5B+", date: "Dec 2024", bg: "#1A2E2A", website: "https://www.harvey.ai/" },
    { name: "Synthesia", val: "$2B+", date: "Dec 2024", bg: "#FFFFFF", website: "https://www.synthesia.io/" },
  ];
  const acq = [
    { buyer: "OpenAI", target: "Global Illumination", date: "Mar 2025", bg: "#F3EFEA", website: "https://www.openai.com/" },
    { buyer: "Perplexity", target: "Read.cv", date: "Feb 2025", bg: "#FFFFFF", website: "https://www.perplexity.ai/" },
    { buyer: "Anthropic", target: "Quill", date: "Jan 2025", bg: "#E8D9C9", website: "https://www.anthropic.com/" },
    { buyer: "NVIDIA", target: "Run:ai", date: "Dec 2024", bg: "#0B6B2E", website: "https://www.nvidia.com/" },
  ];

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="rounded-[12px] border border-[#EFEDE8] bg-white px-4 py-3">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-[#111]">
            Most active investors
          </h3>

          <Link
            href="/investors"
            className="text-[11px] font-semibold text-[#FF5A4E] hover:opacity-80"
          >
            View all investors →
          </Link>
        </div>

        <ul className="space-y-3">
          {investors.map((inv, i) => (
            <li key={inv.name} className="flex h-[18px] items-center">
              <Link
                href={`/investors/${slugify(inv.name)}`}
                className="flex flex-1 items-center rounded-md transition hover:opacity-80"
              >
                {/* Rank */}
                <span className="w-5 text-[11px] font-medium text-[#8E8E93]">
                  {i + 1}
                </span>

                {/* Logo */}
                <Logo website={inv.website} name={inv.name} className="ml-1 h-5 w-5 shrink-0" />

                {/* Name */}
                <span className="ml-2.5 flex-1 text-[12px] font-medium text-[#222]">
                  {inv.name}
                </span>

                {/* Deals */}
                <span className="text-[12px] font-semibold text-[#444]">
                  {inv.deals}
                </span>

                <span className="ml-1 text-[11px] text-[#9A9A9A]">deals</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/investors"
          className="
            mt-4
            block
            w-full
            rounded-lg
            border
            border-[#ECEAE5]
            bg-white
            py-2
            text-center
            text-[11px]
            font-medium
            text-[#333]
            transition
            hover:bg-[#FAFAF8]
          "
        >
          Explore all investors
        </Link>
      </div>

      <div className="rounded-[12px] border border-[#EFEDE8] bg-white px-4 py-3">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-[#111]">
            New AI unicorns
          </h3>

          <Link
            href="/funding/unicorns"
            className="text-[11px] font-semibold text-[#FF5A4E] transition hover:opacity-80"
          >
            View all unicorns →
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {unicorns.map((u) => (
            <Link
              key={u.name}
              href={`/startups/${slugify(u.name)}`}
              className="flex flex-col items-center rounded-[12px] border border-[#F3F3F1] bg-[#FCFCFC] px-2.5 py-3 transition hover:opacity-70"
            >
              <Logo website={u.website} name={u.name} className="mb-2 h-9 w-9" />

              <h4 className="text-center text-[9px] font-semibold text-[#111]">
                {u.name}
              </h4>

              <div className="mt-2 text-[13px] font-bold leading-none text-[#FF5A4E]">
                {u.val}
              </div>

              <span className="mt-2 text-[9px] font-medium text-[#FF5A4E]">
                Valuation
              </span>

              <span className="mt-2 text-[9px] text-[#8E8E93] whitespace-nowrap">
                {u.date}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] border border-[#EFEDE8] bg-white px-4 py-3">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-[#111]">
            Latest acquisitions
          </h3>

          <Link
            href="/funding/acquisitions"
            className="text-[10px] font-semibold text-[#FF5A4E] transition hover:opacity-80"
          >
            View all acquisitions →
          </Link>
        </div>

        <ul className="space-y-3">
          {acq.map((a) => (
            <li key={a.buyer + a.target}>
              <Link
                href={`/startups/${slugify(a.buyer)}`}
                className="flex items-center gap-3 rounded-md transition hover:opacity-80"
              >
                <Logo website={a.website} name={a.buyer} className="h-6 w-6 shrink-0" />

                <p className="min-w-0 flex-1 truncate text-[11px] font-medium text-[#111]">
                  <span>{a.buyer}</span>
                  <span> acquired </span>
                  <span>{a.target}</span>
                </p>

                <span className="shrink-0 text-[10px] text-[#8E8E93]">
                  {a.date}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/funding/acquisitions"
          className="
            mt-5
            flex
            h-9
            w-full
            items-center
            justify-center
            rounded-xl
            border border-[#E8E6E1]
            bg-white
            text-[11px]
            font-medium
            text-[#444]
            transition
            hover:bg-[#FAFAF8]
          "
        >
          Explore all acquisitions
        </Link>
      </div>
    </section>
  );
}