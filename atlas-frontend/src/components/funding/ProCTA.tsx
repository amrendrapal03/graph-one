import Link from "next/link";
import {
  BarChart3,
  Star,
} from "lucide-react";

export function ProCTA() {
  return (
    <section className="mt-6 flex items-center justify-between rounded-[20px] border border-[#FFD9D3] bg-[#FFF5F3] p-5">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#FF5A4E] shadow-sm">
          <BarChart3 size={18} />
        </div>

        <div>
          <div className="text-[15px] font-semibold leading-tight">
            Unlock deeper insights with Graph1 Pro
          </div>

          <div className="mt-1 text-[13px] leading-5 text-[#6B6B73]">
            Advanced filters, custom alerts, export data and exclusive market
            intelligence.
          </div>
        </div>
      </div>

      <Link
        href="/pricing"
        className="
          group
          flex
          items-center
          gap-2
          rounded-[14px]
          bg-[#FF5A4E]
          px-5
          py-3
          text-[14px]
          font-semibold
          text-white
          shadow-[0_4px_12px_rgba(255,90,78,.30)]
          transition-all
          duration-200
          hover:bg-[#FF6B60]
          hover:shadow-[0_6px_18px_rgba(255,90,78,.45)]
          hover:-translate-y-0.5
          active:translate-y-0
          active:scale-[0.97]
          active:shadow-[0_2px_8px_rgba(255,90,78,.30)]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#FF5A4E]
          focus-visible:ring-offset-2
        "
      >
        <Star
          size={14}
          className="fill-white transition-transform duration-200 group-hover:rotate-[20deg] group-hover:scale-110"
        />
        Get Pro Access
      </Link>
    </section>
  );
}