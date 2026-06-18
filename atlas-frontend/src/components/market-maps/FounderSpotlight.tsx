import HorizontalScroll from "@/components/ui/HorizontalScroll";
import { founders } from "@/data/marketMaps";

export function FounderSpotlight() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
            Founder Intelligence
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#222]">
            The founders shaping AI
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-[#717171]">
            Track the entrepreneurs building the most influential AI companies
            across foundation models, infrastructure, search and developer tools.
          </p>
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#FF5A5F] hover:opacity-80"
        >
          View all founders →
        </a>
      </div>

      <HorizontalScroll>
        {founders.map((f) => (
          <article
            key={f.name}
            className="w-[340px] shrink-0 snap-start rounded-2xl border border-[#EBEBEB] bg-white p-5 transition hover:border-[#D5D5D5] hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-[rgba(255,90,95,0.10)] text-sm font-semibold text-[#FF5A5F]">
                {f.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </span>

              <div>
                <h3 className="font-semibold tracking-tight text-[#222]">
                  {f.name}
                </h3>

                <p className="text-sm text-[#717171]">
                  {f.company}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-[rgba(255,90,95,0.10)] px-2.5 py-1 text-[11px] font-medium text-[#FF5A5F]">
                {f.focus}
              </span>

              <span className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[11px] text-[#717171]">
                {f.funding}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div>
                <span className="text-[#717171]">
                  Previous:
                </span>{" "}
                <span className="text-[#222]">
                  {f.previous}
                </span>
              </div>

              <p className="leading-relaxed text-[#717171]">
                {f.note}
              </p>
            </div>

            <div className="mt-5 border-t border-[#EBEBEB] pt-3">
              <a
                href="#"
                className="text-sm font-medium text-[#FF5A5F] hover:underline"
              >
                View profile →
              </a>
            </div>
          </article>
        ))}
      </HorizontalScroll>
    </section>
  );
}