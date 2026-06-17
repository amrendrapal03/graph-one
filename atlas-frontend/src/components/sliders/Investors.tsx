import { MomentumBadge } from "@/components/ui/MomentumBadge";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import { investors } from "@/data/marketMaps";

export function Investors() {
  return (
    <HorizontalScroll>
      {investors.map((inv) => (
        <article
          key={inv.name}
          className="w-[360px] shrink-0 snap-start rounded-2xl border border-[#EBEBEB] bg-white p-5 transition hover:border-[#D5D5D5] hover:shadow-md"
        >
          <header className="flex items-start gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-xl text-sm font-semibold text-white"
              style={{
                background: inv.color,
              }}
            >
              {inv.initials}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold tracking-tight text-[#222]">
                {inv.name}
              </h3>

              <p className="text-xs text-[#717171]">
                {inv.aum} AUM · {inv.dealsYtd} AI deals YTD
              </p>
            </div>
          </header>

          <div className="mt-4">
            <MomentumBadge m={inv.momentum} />
          </div>

          <div className="mt-5 border-t border-[#EBEBEB] pt-4">
            <p className="text-[11px] uppercase tracking-wider text-[#717171]">
              Sector Focus
            </p>

            <div className="mt-2 flex flex-wrap gap-1">
              {inv.sectors.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-[#F7F7F7] px-2 py-1 text-[11px] text-[#717171]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[11px] uppercase tracking-wider text-[#717171]">
              Recent Investments
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#717171]">
              {inv.recent.join(" · ")}
            </p>
          </div>

          <div className="mt-4 border-t border-[#EBEBEB] pt-4">
            <p className="text-xs leading-relaxed text-[#717171]">
              {inv.note}
            </p>
          </div>

          <div className="mt-4 flex justify-between border-t border-[#EBEBEB] pt-3 text-xs">
            <span className="text-[#717171]">
              Updated today
            </span>

            <a
              href="#"
              className="font-semibold text-[#FF5A5F] hover:underline"
            >
              View investor →
            </a>
          </div>
        </article>
      ))}
    </HorizontalScroll>
  );
}