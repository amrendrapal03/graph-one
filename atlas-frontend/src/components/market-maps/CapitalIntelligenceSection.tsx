"use client";

import { useState } from "react";
import { Investors } from "@/components/sliders/Investors";
import { Acquisitions } from "@/components/sliders/Acquisitions";

export function CapitalIntelligenceSection() {
  const [view, setView] = useState<"investors" | "acquisitions">(
    "investors"
  );

  const isInvestors = view === "investors";

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
            {isInvestors
              ? "Investor Intelligence"
              : "M&A Intelligence"}
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#222]">
            {isInvestors
              ? "Where Capital Is Flowing"
              : "Strategic Acquisitions"}
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-[#717171]">
            {isInvestors
              ? "Track the investors shaping the AI ecosystem through deal velocity, sector focus, portfolio concentration and capital deployment trends."
              : "Understand how hyperscalers and platform companies are acquiring AI talent, infrastructure and strategic capabilities."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex rounded-xl border border-[#EBEBEB] bg-white p-1">
            <button
              onClick={() => setView("investors")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                isInvestors
                  ? "bg-[#FF5A5F] text-white"
                  : "text-[#717171] hover:text-[#222]"
              }`}
            >
              Investors
            </button>

            <button
              onClick={() => setView("acquisitions")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                !isInvestors
                  ? "bg-[#FF5A5F] text-white"
                  : "text-[#717171] hover:text-[#222]"
              }`}
            >
              Acquisitions
            </button>
          </div>

          <a
            href="#"
            className="hidden sm:inline-flex text-sm font-semibold text-[#FF5A5F] hover:opacity-80"
          >
            {isInvestors
              ? "View all investors →"
              : "View all deals →"}
          </a>
        </div>
      </div>

      {isInvestors ? <Investors /> : <Acquisitions />}
    </section>
  );
}