import { Activity, Bookmark } from "lucide-react";
import { intelligenceBrief, recentFunding } from "@/data/marketMaps";

export function FundingAndMarket() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="grid items-stretch gap-4 lg:grid-cols-[1.55fr_1fr]">

        {/* RECENT FUNDING */}
        <div className="flex h-[580px] flex-col rounded-2xl border border-[#EBEBEB] bg-white p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
                Live Ecosystem Activity
              </p>

              <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#222]">
                Recent Funding
              </h3>

              <p className="text-sm text-[#717171]">
                Investments tracked over the past 7 days.
              </p>
            </div>

            <a
              href="#"
              className="text-sm font-medium text-[#FF5A5F] hover:underline"
            >
              View all →
            </a>
          </div>

          <div className="mt-5 flex-1 overflow-y-auto pr-2 no-scrollbar divide-y divide-[#EBEBEB]">
            {recentFunding.map((r) => (
              <div
                key={r.company}
                className="group grid grid-cols-12 items-center gap-3 rounded-xl py-3 text-sm transition-colors hover:bg-[#FAFAFA]"
              >
                <div className="col-span-4 flex min-w-0 items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-[rgba(255,90,95,0.10)] text-[11px] font-semibold text-[#FF5A5F]">
                    {r.company.slice(0, 2)}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate font-semibold tracking-tight text-[#222]">
                      {r.company}
                    </p>

                    <p className="truncate text-xs text-[#717171]">
                      {r.category} · {r.valuation} valuation
                    </p>
                  </div>
                </div>

                <div className="col-span-2 font-semibold text-[#FF5A5F] tabular-nums">
                  {r.amount}
                </div>

                <div className="col-span-2">
                  <span className="rounded-full bg-[#F7F7F7] px-2 py-0.5 text-[11px] text-[#717171]">
                    {r.round}
                  </span>
                </div>

                <div className="col-span-2 flex min-w-0 items-center gap-2 text-xs text-[#717171]">
                  <span className="size-5 rounded-full bg-[rgba(255,90,95,0.10)] ring-1 ring-[rgba(255,90,95,0.20)]" />
                  <span className="truncate">{r.lead}</span>
                </div>

                <div className="col-span-2 flex items-center justify-end gap-2">
                  <span className="text-xs text-[#717171]">
                    {r.date}
                  </span>

                  <button
                    aria-label={`Save ${r.company} funding round`}
                    title={`Save ${r.company} funding round`}
                    className="rounded-md p-1 text-[#717171] transition hover:bg-[#F7F7F7] hover:text-[#FF5A5F]"
                  >
                    <Bookmark className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[#EBEBEB] pt-4 text-[11px]">
            <span className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[#717171]">
              AI coding startups dominated Series A activity
            </span>

            <span className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[#717171]">
              Voice AI funding +42% QoQ
            </span>

            <span className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[#717171]">
              Enterprise copilots lead Series B
            </span>
          </div>
        </div>

        {/* INTELLIGENCE BRIEF */}
        <div className="flex h-[580px] flex-col rounded-2xl border border-[#EBEBEB] bg-white p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
                GraphOne Intelligence Brief
              </p>

              <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#222]">
                What the data is telling us
              </h3>

              <p className="text-sm text-[#717171]">
                Six ecosystem observations from our research desk this week.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[rgba(255,90,95,0.10)] px-2 py-1 text-[11px] text-[#FF5A5F]">
              <Activity className="size-3" />
              Daily
            </span>
          </div>

          <ul className="mt-5 flex-1 overflow-y-auto no-scrollbar space-y-4 pr-2">
            {intelligenceBrief.map((b) => (
              <li
                key={b.text}
                className="group grid grid-cols-[72px_1fr] gap-4 rounded-2xl border border-[#EBEBEB] bg-[#FAFAFA] p-4 transition-all hover:border-[#D5D5D5] hover:bg-white"
              >
                <div className="flex items-center justify-center">
                  <span className="text-xl font-bold tracking-tight text-[#FF5A5F] tabular-nums">
                    {b.stat}
                  </span>
                </div>

                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#717171]">
                    {b.tag}
                  </span>

                  <p className="mt-1 text-sm leading-relaxed text-[#222]">
                    {b.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}