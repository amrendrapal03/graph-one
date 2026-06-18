import HorizontalScroll from "@/components/ui/HorizontalScroll";
import { acquisitions } from "@/data/marketMaps";

export function Acquisitions() {
  return (
    <HorizontalScroll>
      {acquisitions.map((a) => (
        <article
          key={`${a.acquirer}-${a.target}`}
          className="w-[360px] shrink-0 snap-start rounded-2xl border border-[#EBEBEB] bg-white p-5 transition hover:border-[#D5D5D5] hover:shadow-md"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#717171]">
            <span>{a.type}</span>
            <span>{a.date}</span>
          </div>

          <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#222]">
            <span className="text-[#FF5A5F]">
              {a.acquirer}
            </span>

            <span className="mx-2 text-[#B0B0B0]">
              →
            </span>

            {a.target}
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[rgba(255,90,95,0.10)] px-2.5 py-1 text-[11px] font-medium text-[#FF5A5F]">
              {a.size}
            </span>

            <span className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[11px] text-[#717171]">
              {a.sector}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#717171]">
            {a.reason}
          </p>

          <div className="mt-5 border-t border-[#EBEBEB] pt-4">
            <p className="text-xs leading-relaxed text-[#717171]">
              <span className="font-medium text-[#222]">
                Sector impact:
              </span>{" "}
              {a.impact}
            </p>
          </div>

          <div className="mt-4 flex justify-between border-t border-[#EBEBEB] pt-3 text-xs">
            <span className="text-[#717171]">
              Updated this week
            </span>

            <a
              href="#"
              className="font-semibold text-[#FF5A5F] hover:underline"
            >
              View deal →
            </a>
          </div>
        </article>
      ))}
    </HorizontalScroll>
  );
}