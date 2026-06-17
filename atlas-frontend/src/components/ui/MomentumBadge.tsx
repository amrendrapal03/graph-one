import { Activity, Eye, Flame, TrendingUp } from "lucide-react";
import { type Momentum } from "@/data/marketMaps";

export function MomentumBadge({ m }: { m: Momentum }) {
  const styles: Record<Momentum, string> = {
    Breakout:
      "bg-[rgba(255,90,95,0.10)] text-[#FF5A5F]",

    "Heating up":
      "bg-[rgba(249,115,22,0.10)] text-[#F97316]",

    Steady:
      "bg-[#F7F7F7] text-[#717171]",

    Watch:
      "bg-[rgba(59,130,246,0.10)] text-[#3B82F6]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${styles[m]}`}
    >
      {m === "Breakout" && (
        <Flame className="size-3" />
      )}

      {m === "Heating up" && (
        <TrendingUp className="size-3" />
      )}

      {m === "Steady" && (
        <Activity className="size-3" />
      )}

      {m === "Watch" && (
        <Eye className="size-3" />
      )}

      {m}
    </span>
  );
}