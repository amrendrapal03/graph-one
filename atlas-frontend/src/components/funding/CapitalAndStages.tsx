import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { StagePreSeed, StageSeed, StageGrowth, StageSeriesA, StageSeriesB,
  StageIPO, ArtInfra, ArtAgents, ArtCoding, ArtSearch, ArtHealth, ArtRobotics } 
  from "@/components/funding/icons";
import { MiniSpark } from "./shared";

export function CapitalAndStages() {
  const capital = [
    { name: "AI Infrastructure", slug: "ai-infrastructure", amt: "$12.1B", delta: "28% vs last year", Art: ArtInfra },
    { name: "AI Agents", slug: "ai-agents", amt: "$8.4B", delta: "32% vs last year", Art: ArtAgents },
    { name: "AI Coding", slug: "ai-coding", amt: "$4.3B", delta: "24% vs last year", Art: ArtCoding },
    { name: "AI Search", slug: "ai-search", amt: "$3.8B", delta: "18% vs last year", Art: ArtSearch },
    { name: "AI Healthcare", slug: "ai-healthcare", amt: "$2.9B", delta: "22% vs last year", Art: ArtHealth },
    { name: "AI Robotics", slug: "ai-robotics", amt: "$1.7B", delta: "15% vs last year", Art: ArtRobotics },
  ];

  const stages = [
    { icon: <StagePreSeed />, name: "Pre-Seed", slug: "pre-seed", rounds: "2,840", total: "$1.2B", bg: "#FFF2EF" },
    { icon: <StageSeed />, name: "Seed", slug: "seed", rounds: "5,120", total: "$6.1B", bg: "#EDF9F3" },
    { icon: <StageSeriesA />, name: "Series A", slug: "series-a", rounds: "2,340", total: "$9.8B", bg: "#F4EEFF" },
    { icon: <StageSeriesB />, name: "Series B", slug: "series-b", rounds: "1,420", total: "$7.2B", bg: "#EEF6FF" },
    { icon: <StageGrowth />, name: "Growth", slug: "growth", rounds: "620", total: "$8.3B", bg: "#EEF2FF" },
    { icon: <StageIPO />, name: "IPO", slug: "ipo", rounds: "18", total: "$24.5B", subLabel: "Events", bg: "#EEF6FF" },
  ];

  const movement = [
    { name: "AI Agents", slug: "ai-agents", amt: "$2.3B", d: "34%", up: true, data: [8, 10, 9, 13, 12, 20] },
    { name: "AI Coding", slug: "ai-coding", amt: "$1.4B", d: "18%", up: true, data: [10, 12, 11, 15, 14, 18] },
    { name: "AI Healthcare", slug: "ai-healthcare", amt: "$320M", d: "12%", up: false, data: [18, 14, 16, 10, 8, 4] },
    { name: "AI Infrastructure", slug: "ai-infrastructure", amt: "$5.1B", d: "41%", up: true, data: [4, 10, 8, 16, 14, 22] },
  ];

  return (
    <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-stretch">
      {/* Where capital is flowing */}
      <div className="flex h-full flex-col rounded-[14px] border border-[#ECECEC] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_1px_3px_rgba(16,24,40,.05)]">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-[#0B0B0F]">
            Where capital is flowing
          </h2>

          <Link
            href="/funding/categories"
            className="shrink-0 text-[11px] font-medium text-[#FF5A4E] hover:opacity-80"
          >
            View all →
          </Link>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2">
          {capital.map((c) => (
            <Link
              key={c.name}
              href={`/funding/categories/${c.slug}`}
              className="group relative block h-full min-h-[140px] overflow-hidden rounded-[10px] cursor-pointer"
            >
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                <c.Art />
              </div>

              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg,rgba(0,0,0,0.02) 10%,rgba(0,0,0,.72) 100%)",
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-2.5">
                <p className="min-h-[2.2em] text-[11px] font-medium leading-tight text-white">
                  {c.name}
                </p>

                <h3 className="mt-0.5 text-[18px] font-bold leading-none tracking-[-0.03em] text-white">
                  {c.amt}
                </h3>

                <div className="mt-1 flex items-start gap-1 text-[9px] font-medium leading-tight text-[#FFD4CC]">
                  <ArrowUpRight size={10} className="mt-[1px] shrink-0" />
                  <span>{c.delta}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex h-full flex-col gap-4">
        {/* Funding by stage */}
        <div className="flex flex-1 flex-col rounded-[18px] border border-[#EFEDE8] bg-white p-[14px]">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-[14px] font-semibold">Funding by stage</h3>

            <Link href="/funding/stages" className="shrink-0 text-[12px] text-[#FF5A4E]">
              View all stages →
            </Link>
          </div>

          <div className="grid flex-1 grid-cols-6 gap-3">
            {stages.map((s) => (
              <Link
                key={s.name}
                href={`/funding/stages/${s.slug}`}
                className="flex min-w-0 flex-col items-center justify-center rounded-[8px] bg-[#FBFBFB] p-2.5 text-center transition-colors hover:bg-[#F3F3F3]"
              >
                <div
                  className="mx-auto mb-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[18px]"
                  style={{ background: s.bg }}
                >
                  {s.icon}
                </div>

                <div className="min-h-[2.2em] text-[11px] font-semibold leading-tight">
                  {s.name}
                </div>

                <div className="mt-2 text-[14px] font-bold leading-tight">{s.rounds}</div>

                <div className="text-[10px] leading-tight text-[#8A8A92]">
                  {s.subLabel ?? "Rounds"}
                </div>

                <div className="mt-2 text-[12px] font-bold leading-tight">{s.total}</div>

                <div className="text-[10px] leading-tight text-[#8A8A92]">Total raised</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Capital movement */}
        <div className="flex flex-1 flex-col rounded-[18px] border border-[#FFD9D3] bg-[#FFF5F3] p-[14px]">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-[14px] font-semibold">Capital movement this month</h3>

            <Link href="/funding/trends" className="shrink-0 text-[12px] text-[#FF5A4E]">
              View trends →
            </Link>
          </div>

          <div className="grid flex-1 grid-cols-4 gap-3">
            {movement.map((m) => (
              <Link
                key={m.name}
                href={`/funding/trends/${m.slug}`}
                className="flex min-w-0 flex-col justify-center overflow-hidden rounded-md p-1 -m-1 transition-colors hover:bg-white/60"
              >
                <div className="min-h-[2.2em] text-[11px] leading-tight text-[#6B6B73]">
                  {m.name}
                </div>

                <div className="mt-1 text-[15px] font-bold leading-tight">{m.amt}</div>

                <div
                  className={`mt-1 flex shrink-0 items-center gap-1 text-[12px] font-semibold ${
                    m.up ? "text-[#1E8A4B]" : "text-[#FF5A4E]"
                  }`}
                >
                  {m.up ? (
                    <ArrowUpRight size={11} className="shrink-0" />
                  ) : (
                    <ArrowDownRight size={11} className="shrink-0" />
                  )}
                  {m.d}
                </div>

                <div className="mt-2 min-w-0 w-full overflow-hidden">
                  <MiniSpark data={m.data} color={m.up ? "#1E8A4B" : "#FF5A4E"} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}