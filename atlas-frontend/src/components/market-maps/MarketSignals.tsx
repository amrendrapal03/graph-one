import { FundingCategoryChart } from "@/components/charts/FundingCategoryChart";
import { FundingTrendChart } from "@/components/charts/FundingTrendChart";
import { StartupRegionChart } from "@/components/charts/StartupRegionChart";

export function MarketSignals() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
          Market Signals
        </p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#222]">
          Where the AI market is moving
        </h2>

        <p className="mt-2 text-sm text-[#717171]">
          Funding, startup formation and geographic concentration across the
          global AI ecosystem.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <FundingCategoryChart />
        <FundingTrendChart />
        <StartupRegionChart />
      </div>
    </section>
  );
}