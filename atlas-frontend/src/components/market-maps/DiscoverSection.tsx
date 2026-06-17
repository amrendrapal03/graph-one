"use client";

import { useState } from "react";
import { TrendingStartups } from "@/components/sliders/TrendingStartups";
import { CategoryCard } from "@/components/market-maps/CategoryCard";

export function DiscoverSection() {
  const [view, setView] = useState<"startups" | "categories">(
    "startups"
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
            {view === "startups"
              ? "Trending Now"
              : "Category Discovery"}
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#222]">
            {view === "startups"
              ? "The startups everyone is watching"
              : "Track emerging AI categories"}
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-[#717171]">
            {view === "startups"
              ? "Curated by the GraphOne research desk and refreshed daily to highlight the fastest-growing companies across the AI ecosystem."
              : "Explore the most important AI sectors ranked by funding activity, startup creation, hiring momentum and product velocity."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex rounded-xl border border-[#EBEBEB] bg-white p-1">
            <button
              onClick={() => setView("startups")}
              className={`w-40 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                view === "startups"
                  ? "bg-[#FF5A5F] text-white"
                  : "text-[#717171] hover:text-[#222]"
              }`}
            >
              Trending Startups
            </button>

            <button
              onClick={() => setView("categories")}
              className={`w-40 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                view === "categories"
                  ? "bg-[#FF5A5F] text-white"
                  : "text-[#717171] hover:text-[#222]"
              }`}
            >
              Categories
            </button>
          </div>

          <a
            href="#"
            className="hidden sm:inline-flex text-sm font-semibold text-[#FF5A5F] hover:opacity-80"
          >
            {view === "startups"
              ? "View all startups →"
              : "View all categories →"}
          </a>
        </div>
      </div>

      {view === "startups" ? (
        <TrendingStartups />
      ) : (
        <CategoryCard />
      )}
    </section>
  );
}