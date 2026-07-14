import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stats } from "@/data/funding";

function statHref(label: string) {
  const map: Record<string, string> = {
    "Funding Tracked": "/funding",
    "Funding Rounds": "/funding/leaderboards/largest-rounds",
    "Funded Startups": "/startups",
    "Active Investors": "/investors",
    "Acquisitions": "/funding/acquisitions",
    "AI Unicorns": "/funding/unicorns",
  };
  return map[label] ?? "/funding";
}

export function StatsStrip() {
  return (
    <section className="mt-6">
      <div
        className="
          overflow-hidden
          rounded-[10px]
          border
          border-[#ECECEC]
          bg-white
          shadow-[0_2px_6px_rgba(16,24,40,0.05),0_8px_20px_rgba(16,24,40,0.04)]
        "
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={statHref(item.label)}
                className={`
                  flex
                  items-center
                  gap-3
                  px-5
                  py-4
                  transition-colors
                  hover:bg-[#FAFAFA]

                  ${
                    index !== stats.length - 1
                      ? "lg:border-r border-[#F3F3F3]"
                      : ""
                  }

                  ${
                    index < 4
                      ? "border-b border-[#F3F3F3] lg:border-b-0"
                      : ""
                  }
                `}
              >
                {/* Icon */}
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-[#FFF1ED]
                    text-[#FF5A4E]
                  "
                >
                  <Icon
                    size={17}
                    strokeWidth={2}
                  />
                </div>

                {/* Text */}
                <div className="min-w-0">
                  <div
                    className="
                      text-[22px]
                      font-bold
                      leading-none
                      tracking-[-0.03em]
                      text-[#0B0B0F]
                    "
                  >
                    {item.value}
                  </div>

                  <div
                    className="
                      mt-1
                      whitespace-nowrap
                      text-[11px]
                      leading-4
                      text-[#6B7280]
                    "
                  >
                    {item.label}
                  </div>

                  <div
                    className="
                      mt-1.5
                      flex
                      items-center
                      gap-1
                      whitespace-nowrap
                      text-[10px]
                    "
                  >
                    <ArrowUpRight
                      size={11}
                      strokeWidth={2.5}
                      className="text-[#10B981]"
                    />

                    <span className="font-semibold text-[#10B981]">
                      {item.delta}
                    </span>

                    <span className="text-[#9CA3AF]">
                      vs last year
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}