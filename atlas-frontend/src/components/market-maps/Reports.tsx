import { reports } from "@/data/marketMaps";
import { ReportCard } from "@/components/cards/ReportCard";

export function Reports() {
  const small = reports.filter((r) => !r.featured);
  const featured = reports.find((r) => r.featured)!;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
            GraphOne Research
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#222]">
            Reports & Deep Dives
          </h2>

          <p className="mt-2 text-sm text-[#717171]">
            In-house intelligence from the GraphOne research desk.
          </p>
        </div>

        <a
          href="#"
          className="hidden sm:inline-flex text-sm font-semibold text-[#FF5A5F] hover:underline"
        >
          View all reports →
        </a>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ReportCard
          r={featured}
          featured
        />

        {small.map((r) => (
          <ReportCard
            key={r.title}
            r={r}
          />
        ))}
      </div>
    </section>
  );
}