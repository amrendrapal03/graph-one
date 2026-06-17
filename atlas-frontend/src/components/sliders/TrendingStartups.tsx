import { Users } from "lucide-react";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import { MomentumBadge } from "@/components/ui/MomentumBadge";
import { trendingStartups } from "@/data/marketMaps";

export function TrendingStartups() {
  return (
    <HorizontalScroll>
      {trendingStartups.map((s) => (
        <article
          key={s.name}
          className="w-[320px] shrink-0 snap-start rounded-2xl border border-[#EBEBEB] bg-white p-5 transition hover:border-[#D5D5D5] hover:shadow-md"
        >
          <header className="flex items-start gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-xl text-sm font-semibold text-white"
              style={{
                background: s.color,
              }}
            >
              {s.initials}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold tracking-tight text-[#222]">
                {s.name}
              </h3>

              <p className="text-xs text-[#717171]">
                {s.category} · {s.hq.split(",")[0]}
              </p>
            </div>
          </header>

          <p className="mt-4 text-sm leading-relaxed text-[#717171]">
            {s.tagline}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <MomentumBadge m={s.momentum} />

            <span className="rounded-full bg-[#F7F7F7] px-2 py-1 text-[11px] text-[#717171]">
              {s.stage}
            </span>
          </div>

          <div className="mt-5 border-t border-[#EBEBEB] pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#717171]">
                Funding
              </span>

              <span className="font-semibold text-[#222]">
                {s.funding}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-[#717171]">
                Growth
              </span>

              <span className="font-semibold text-[#FF5A5F]">
                {s.growth}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-[#717171]">
                Team
              </span>

              <span className="font-semibold text-[#222]">
                {s.employees}
              </span>
            </div>
          </div>

          <div className="mt-4 border-t border-[#EBEBEB] pt-3">
            <div className="flex items-center gap-1 text-xs text-[#717171]">
              <Users className="h-3 w-3" />

              <span className="truncate">
                {s.investors.slice(0, 3).join(" · ")}
                {s.investors.length > 3
                  ? ` +${s.investors.length - 3}`
                  : ""}
              </span>
            </div>
          </div>

          <div className="mt-4 flex justify-between border-t border-[#EBEBEB] pt-3 text-xs">
            <span className="text-[#717171]">
              Updated today
            </span>

            <a
              href="#"
              className="font-semibold text-[#FF5A5F] hover:underline"
            >
              View startup →
            </a>
          </div>
        </article>
      ))}
    </HorizontalScroll>
  );
}