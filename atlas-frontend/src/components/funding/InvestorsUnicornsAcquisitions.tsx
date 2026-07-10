import { useState } from "react";
export function InvestorsUnicornsAcquisitions() {
  const investors = [
    { name: "Sequoia Capital", deals: "32 ", website: "https://www.sequoiacap.com/" },
    { name: "Accel", deals: "28 ", website: "https://www.accel.com/" },
    { name: "Lightspeed", deals: "24 ", website: "https://www.lsvp.com/" },
    { name: "General Catalyst", deals: "22 ", website: "https://www.generalcatalyst.com/" },
    { name: "Andreessen Horowitz", deals: "20 ", website: "https://a16z.com/" },
  ];
  const unicorns = [
    { name: "Cursor", val: "$10B+", date: "Feb 2025", bg: "#0B0B0F", website: "https://www.cursor.com/" },
    { name: "Perplexity", val: "$18B+", date: "Jan 2025", bg: "#FFFFFF", website: "https://www.perplexity.ai/" },
    { name: "ElevenLabs", val: "$3B+", date: "Jan 2025", bg: "#0B0B0F", website: "https://www.elevenlabs.io/" },
    { name: "Harvey", val: "$5B+", date: "Dec 2024", bg: "#1A2E2A", website: "https://www.harvey.ai/" },
    { name: "Synthesia", val: "$2B+", date: "Dec 2024", bg: "#FFFFFF", website: "https://www.synthesia.io/" },
  ];
  const acq = [
    { buyer: "OpenAI", target: "Global Illumination", date: "Mar 2025", bg: "#F3EFEA", website: "https://www.openai.com/" },
    { buyer: "Perplexity", target: "Read.cv", date: "Feb 2025", bg: "#FFFFFF", website: "https://www.perplexity.ai/" },
    { buyer: "Anthropic", target: "Quill", date: "Jan 2025", bg: "#E8D9C9", website: "https://www.anthropic.com/" },
    { buyer: "NVIDIA", target: "Run:ai", date: "Dec 2024", bg: "#0B6B2E", website: "https://www.nvidia.com/" },
  ];
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="rounded-[12px] border border-[#EFEDE8] bg-white px-4 py-3">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-[#111]">
            Most active investors
          </h3>

          <a
            href="#"
            className="text-[11px] font-semibold text-[#FF5A4E] hover:opacity-80"
          >
            View all investors →
          </a>
        </div>

        <ul className="space-y-3">
          {investors.map((inv, i) => (
            <li
              key={inv.name}
              className="flex h-[18px] items-center"
            >
              {/* Rank */}
              <span className="w-5 text-[11px] font-medium text-[#8E8E93]">
                {i + 1}
              </span>

              {/* Logo */}
              <div className="relative ml-1 h-5 w-5 shrink-0 overflow-hidden rounded-[6px]">
                {!logoFailed ? (
                  <img
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${inv.website}`}
                    alt={inv.name}
                    width={40}
                    height={40}
                    onError={() => setLogoFailed(true)}
                    style={{ objectFit: "contain" }}
                  />
                ) : (
                  <span className="text-sm font-bold">
                    {inv.name[0]}
                  </span>
                )}
              </div>

              {/* Name */}
              <span className="ml-2.5 flex-1 text-[12px] font-medium text-[#222]">
                {inv.name}
              </span>

              {/* Deals */}
              <span className="text-[12px] font-semibold text-[#444]">
                {inv.deals}
              </span>

              <span className="ml-1 text-[11px] text-[#9A9A9A]">
                deals
              </span>
            </li>
          ))}
        </ul>

        <button
          className="
            mt-4
            w-full
            rounded-lg
            border
            border-[#ECEAE5]
            bg-white
            py-2
            text-[11px]
            font-medium
            text-[#333]
            transition
            hover:bg-[#FAFAF8]
          "
        >
          Explore all investors
        </button>
      </div>

      <div className="rounded-[12px] border border-[#EFEDE8] bg-white px-4 py-3">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-[#111]">
            New AI unicorns
          </h3>

          <a
            href="#"
            className="text-[11px] font-semibold text-[#FF5A4E] transition hover:opacity-80"
          >
            View all unicorns →
          </a>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {unicorns.map((u) => (
            <div
              key={u.name}
              className="flex flex-col items-center p-2.5 rounded-[12px] border border-[#F3F3F1] bg-[#FCFCFC] px-2.5 py-3"
            >
              <div
                className="relative mb-2 h-9 w-9 overflow-hidden rounded-[6px]"
              >
                {!logoFailed ? (
                  <img
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${u.website}`}
                    alt={u.name}
                    width={40}
                    height={40}
                    onError={() => setLogoFailed(true)}
                    style={{ objectFit: "contain" }}
                  />
                ) : (
                  <span className="text-sm font-bold">
                    {u.name[0]}
                  </span>
                )}
              </div>

              <h4 className="text-center text-[9px] font-semibold text-[#111]">
                {u.name}
              </h4>

              <div className="mt-2 text-[13px] font-bold leading-none text-[#FF5A4E]">
                {u.val}
              </div>

              <span className="mt-2 text-[9px] font-medium text-[#FF5A4E]">
                Valuation
              </span>

              <span className="mt-2 text-[9px] text-[#8E8E93] whitespace-nowrap">
                {u.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] border border-[#EFEDE8] bg-white px-4 py-3">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[13px] font-semibold text-[#111]">
            Latest acquisitions
          </h3>

          <a
            href="#"
            className="text-[10px] font-semibold text-[#FF5A4E] transition hover:opacity-80"
          >
            View all acquisitions →
          </a>
        </div>

        <ul className="space-y-3">
          {acq.map((a) => (
            <li
              key={a.buyer + a.target}
              className="flex items-center gap-3"
            >
              <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-[6px]">
                {!logoFailed ? (
                  <img
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${a.website}`}
                    alt={a.buyer}
                    width={40}
                    height={40}
                    onError={() => setLogoFailed(true)}
                    style={{ objectFit: "contain" }}
                  />
                ) : (
                  <span className="text-sm font-bold">
                    {a.buyer[0]}
                  </span>
                )}
              </div>

              <p className="min-w-0 flex-1 truncate text-[11px] font-medium text-[#111]">
                <span>{a.buyer}</span>
                <span> acquired </span>
                <span>{a.target}</span>
              </p>

              <span className="shrink-0 text-[10px] text-[#8E8E93]">
                {a.date}
              </span>
            </li>
          ))}
        </ul>

        <button
          className="
            mt-5
            h-9
            w-full
            rounded-xl
            border border-[#E8E6E1]
            bg-white
            text-[11px]
            font-medium
            text-[#444]
            transition
            hover:bg-[#FAFAF8]
          "
        >
          Explore all acquisitions
        </button>
      </div>
    </section>
  );
}