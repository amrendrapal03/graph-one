import HorizontalScroll from "@/components/ui/HorizontalScroll";
import { MomentumBadge } from "@/components/ui/MomentumBadge";
import { categories } from "@/data/marketMaps";
import {
  Bot,
  Brain,
  Server,
  Code2,
  Film,
  Mic,
  Search,
  HeartPulse,
  Cpu,
  ShieldCheck,
  Scale,
  LineChart,
  Microscope,
  GitBranch,
  Sparkles,
  Building2,
} from "lucide-react";

const iconMap: Record<string, typeof Bot> = {
  Bot,
  Brain,
  Server,
  Code2,
  Film,
  Mic,
  Search,
  HeartPulse,
  Cpu,
  ShieldCheck,
  Scale,
  LineChart,
  Microscope,
  GitBranch,
  Sparkles,
  Building2,
};

export function CategoryCard() {
  return (
    <HorizontalScroll>
      {categories.map((c) => {
        const Icon = iconMap[c.icon];

        return (
          <article
            key={c.name}
            className="snap-start shrink-0 w-[270px] rounded-2xl border border-[#EBEBEB] bg-white p-4 transition-all duration-200 hover:border-[#D5D5D5] hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[rgba(255,90,95,0.10)] text-[#FF5A5F]">
                <Icon className="h-4 w-4" />
              </span>

              <MomentumBadge m={c.momentum} />
            </div>

            <h3 className="mt-4 text-[15px] font-semibold text-[#222]">
              {c.name}
            </h3>

            <p className="mt-2 text-[13px] leading-relaxed text-[#717171]">
              {c.notable}
            </p>

            <div className="mt-5 border-t border-[#EBEBEB] pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#717171]">
                  Startups
                </span>

                <span className="font-semibold text-[#222]">
                  {c.count.toLocaleString()}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-[#717171]">
                  Growth
                </span>

                <span className="font-semibold text-[#FF5A5F]">
                  {c.growth}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#EBEBEB] pt-3 text-xs">
              <span className="text-[#717171]">
                Updated daily
              </span>

              <a
                href="#"
                className="font-semibold text-[#FF5A5F] hover:opacity-80"
              >
                Explore →
              </a>
            </div>
          </article>
        );
      })}
    </HorizontalScroll>
  );
}