import Link from "next/link";
import { NEWS_ITEMS } from "@/data/homepage";

export default function NewsSection() {
  const tagColors: Record<string, string> = { green: "#10B981", coral: "#FF5A5F", blue: "#3B82F6", purple: "#8B5CF6" };
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[clamp(20px,2.5vw,28px)] font-black text-[#111]">News & Insights</h2>
        <Link href="/news" className="text-[13px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>View all news →</Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5">
        <div>
          {NEWS_ITEMS.filter(n => n.featured).slice(0, 1).map(n => (
            <div key={n.id} className="rounded-2xl overflow-hidden border border-[#F0F0F0] hover:shadow-md transition-shadow group cursor-pointer h-full">
              <div className="relative overflow-hidden" style={{ height: 300 }}>
                <img src={n.featuredImage} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.75) 0%, rgba(0,0,0,.1) 60%, transparent 100%)" }}/>
                <span className="absolute top-4 left-4 text-[10px] font-bold px-3 py-1 rounded-full" style={{ background: "#FF5A5F", color: "#fff" }}>Featured</span>
              </div>
              <div className="p-5">
                <p className="text-[18px] font-bold text-[#111] leading-snug mb-3 line-clamp-2">{n.title}</p>
                <div className="flex items-center justify-between">
                  <p className="text-[12px] text-[#9CA3AF]">{n.source} · {n.date}</p>
                  <Link href="/news" className="text-[12px] font-semibold hover:underline" style={{ color: "#FF5A5F" }}>Read more →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {NEWS_ITEMS.filter(n => !n.featured).slice(0, 4).map(n => (
            <div key={n.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F9F9F9] transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden border border-[#F0F0F0] bg-white">
                <img src={`https://www.google.com/s2/favicons?sz=64&domain=${n.sourceLogo}`} width={26} height={26} style={{ objectFit: "contain" }}/>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] font-bold uppercase" style={{ color: tagColors[n.tagColor] ?? "#9CA3AF" }}>{n.tag}</span>
                  <span className="text-[9px] text-[#9CA3AF]">{n.date}</span>
                </div>
                <p className="text-[13px] font-semibold text-[#222] leading-snug line-clamp-2">{n.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}