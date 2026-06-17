import { BookOpen, ChevronRight, FileText, TrendingUp } from "lucide-react";
import { reports, reportImages } from "@/data/marketMaps";
import Image from "next/image";

export function ReportCard({
  r,
  featured = false,
}: {
  r: (typeof reports)[number];
  featured?: boolean;
}) {
  const tones: Record<
    string,
    {
      tint: string;
      chip: string;
      text: string;
    }
  > = {
    pink: {
      tint: "linear-gradient(180deg, rgba(255,90,95,0.04) 0%, rgba(170,40,45,0.82) 100%)",
      chip: "bg-white/90 text-[#C0393E]",
      text: "text-white",
    },
    orange: {
      tint: "linear-gradient(180deg, rgba(249,115,22,0.04) 0%, rgba(154,52,18,0.82) 100%)",
      chip: "bg-white/90 text-[#9A3412]",
      text: "text-white",
    },
    blue: {
      tint: "linear-gradient(180deg, rgba(59,130,246,0.04) 0%, rgba(29,93,168,0.82) 100%)",
      chip: "bg-white/90 text-[#1D5DA8]",
      text: "text-white",
    },
    teal: {
      tint: "linear-gradient(180deg, rgba(20,184,166,0.04) 0%, rgba(15,95,86,0.82) 100%)",
      chip: "bg-white/90 text-[#0F5F56]",
      text: "text-white",
    },
  };

  const tone = tones[r.tone] ?? tones.pink;
  const img = reportImages[r.image];

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EBEBEB] transition-all duration-300 hover:shadow-md ${tone.text} ${
        featured
          ? "row-span-2 min-h-[420px] p-4"
          : "min-h-[250px] p-4"
      }`}
    >
      <Image
        src={img}
        alt={r.title}
        fill
        sizes="(max-width: 768px) 100vw, 400px"
        priority
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div
        className="absolute inset-0"
        style={{ background: tone.tint }}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur ${tone.chip}`}
        >
          {featured ? <FileText className="size-3" /> : null}
          {featured ? "Flagship" : r.category}
        </span>
      </div>

      <div className="relative">
        <p className="text-[11px] uppercase tracking-[0.14em] text-white/80">
          {r.date} · {r.author}
        </p>

        <h3
          className={`mt-2 font-semibold leading-tight tracking-tight ${
            featured ? "text-2xl" : "text-lg"
          }`}
        >
          {r.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/80">
          <span className="inline-flex items-center gap-1">
            <FileText className="size-3" />
            {r.pages} pages
          </span>

          <span className="inline-flex items-center gap-1">
            <BookOpen className="size-3" />
            {r.readTime}
          </span>

          <span className="inline-flex items-center gap-1">
            <TrendingUp className="size-3" />
            {r.downloads} downloads
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="inline-flex items-center gap-1.5 text-white/80">
            <BookOpen className="size-4" />
            {r.date}
          </span>

          <a
            href="#"
            className="inline-flex items-center gap-1 font-medium text-white transition-opacity hover:opacity-80"
          >
            Read
            <ChevronRight className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}