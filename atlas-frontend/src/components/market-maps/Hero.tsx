import { ArrowUpRight, Filter, Network, Search } from "lucide-react";

export function Hero() {
  const tabs = [
    "Startups",
    "Founders",
    "Investors",
    "Sectors",
    "Jobs",
  ];

  const chips = [
    ["Sector", "AI Agents"],
    ["Stage", "Series A"],
    ["Location", "Anywhere"],
    ["Timeframe", "30 days"],
  ];

  const quick = [
    "AI Agents",
    "Cursor",
    "Andreessen Horowitz",
    "Voice AI",
    "Open Source Models",
    "Acquisitions",
  ];

  return (
    <section className="border-b border-[#EBEBEB]">
      <div className="mx-auto grid max-w-7xl items-end gap-6 px-6 pb-4 pt-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EBEBEB] bg-white px-3 py-1 text-xs text-[#717171]">
            <span className="size-1.5 rounded-full bg-[#FF5A5F]" />
            AI ecosystem intelligence · updated daily
          </div>

          <h1 className="text-3xl font-semibold leading-[1.05] tracking-tight text-[#222] md:text-5xl">
            AI Market Intelligence
            <br />
            <span className="text-[#FF5A5F]">
              for founders and investors
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#717171]">
            Track startups, funding rounds, acquisitions, emerging
            categories, investor activity and market signals across the
            global AI ecosystem.
          </p>

          <div className="mt-5 flex flex-wrap gap-6 text-sm">
            <div>
              <span className="font-semibold text-[#222]">
                26K+
              </span>
              <span className="ml-1 text-[#717171]">
                Startups
              </span>
            </div>

            <div>
              <span className="font-semibold text-[#222]">
                3.8K
              </span>
              <span className="ml-1 text-[#717171]">
                Investors
              </span>
            </div>

            <div>
              <span className="font-semibold text-[#222]">
                $500B+
              </span>
              <span className="ml-1 text-[#717171]">
                Funding tracked
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#EBEBEB] bg-white p-2">
            <div className="flex items-center gap-1 border-b border-[#EBEBEB] px-2 pb-2">
              {tabs.map((t, i) => (
                <button
                  key={t}
                  className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                    i === 0
                      ? "bg-[#FFF1F1] text-[#FF5A5F]"
                      : "text-[#717171] hover:text-[#222]"
                  }`}
                >
                  {t}
                </button>
              ))}

              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-[#717171]">
                <Filter className="size-4" />
                Filters
              </span>
            </div>

            <div className="flex items-center gap-2 p-2">
              <Search className="ml-2 size-4 text-[#717171]" />

              <input
                className="flex-1 bg-transparent text-sm text-[#222] placeholder:text-[#717171] focus:outline-none"
                placeholder="Search startups, investors, founders, funding rounds, acquisitions, reports, and AI categories…"
              />

              <button className="rounded-full bg-[#FF5A5F] px-4 py-1.5 text-sm font-medium text-white">
                Search
              </button>
            </div>

            <div className="flex flex-wrap gap-2 px-2 pt-2 text-[11px] uppercase tracking-wide">
              {chips.map(([k, v]) => (
                <span
                  key={k}
                  className="inline-flex items-center gap-1 rounded-md bg-[#F7F7F7] px-2 py-1"
                >
                  <span className="text-[#717171]">
                    {k}
                  </span>

                  <span className="font-medium text-[#222]">
                    {v}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#717171]">
            <span className="uppercase tracking-wide">
              Trending
            </span>

            {quick.map((q) => (
              <a
                key={q}
                href="#"
                className="rounded-full border border-[#EBEBEB] bg-white px-2.5 py-1 transition-colors hover:border-[#FF5A5F]/40 hover:text-[#222]"
              >
                {q}
              </a>
            ))}
          </div>
        </div>

        <NetworkVisual />
      </div>
    </section>
  );
}

function NetworkVisual() {
  type N = {
    id: string;
    x: number;
    y: number;
    r: number;
    t: "model" | "startup" | "investor";
    bold?: boolean;
  };

  const nodes: N[] = [
    { id: "OpenAI", x: 100, y: 70, r: 6.5, t: "model", bold: true },
    { id: "Anthropic", x: 150, y: 44, r: 4.2, t: "model" },
    { id: "Mistral", x: 46, y: 46, r: 3.8, t: "model" },
    { id: "Cursor", x: 70, y: 102, r: 3.2, t: "startup" },
    { id: "Perplexity", x: 132, y: 106, r: 3.2, t: "startup" },
    { id: "ElevenLabs", x: 32, y: 92, r: 2.8, t: "startup" },
    { id: "Runway", x: 172, y: 92, r: 2.8, t: "startup" },
    { id: "xAI", x: 86, y: 30, r: 2.6, t: "startup" },
    { id: "Cohere", x: 118, y: 28, r: 2.6, t: "startup" },
    { id: "Sequoia", x: 178, y: 132, r: 2.8, t: "investor" },
    { id: "a16z", x: 24, y: 130, r: 2.8, t: "investor" },
  ];

  const colors: Record<N["t"], string> = {
    model: "#FF5A5F",
    startup: "#3B82F6",
    investor: "#8B5CF6",
  };

  const by = (id: string) =>
    nodes.find((n) => n.id === id)!;

  const edges: [string, string][] = [
    ["OpenAI", "Anthropic"],
    ["OpenAI", "Mistral"],
    ["OpenAI", "Cursor"],
    ["OpenAI", "Perplexity"],
    ["OpenAI", "xAI"],
    ["OpenAI", "Cohere"],
    ["Anthropic", "Cohere"],
    ["Mistral", "ElevenLabs"],
    ["Mistral", "a16z"],
    ["Cursor", "a16z"],
    ["Perplexity", "Sequoia"],
    ["Runway", "Anthropic"],
    ["ElevenLabs", "a16z"],
    ["Anthropic", "Runway"],
  ];

  return (
    <div className="relative aspect-[5/4] max-h-[460px] overflow-hidden rounded-2xl border border-[#EBEBEB] bg-white">
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-network)" }}
      />

      <svg
        viewBox="0 0 200 150"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {edges.map(([a, b], i) => {
          const A = by(a);
          const B = by(b);

          return (
            <line
              key={i}
              x1={A.x}
              y1={A.y}
              x2={B.x}
              y2={B.y}
              stroke="rgba(255,90,95,0.25)"
              strokeWidth="0.35"
            />
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r + 1.4}
              fill={colors[n.t]}
              opacity="0.16"
            />

            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={colors[n.t]}
            />

            <text
              x={n.x}
              y={n.y + n.r + 4.2}
              textAnchor="middle"
              fontSize={n.bold ? 4 : 3.2}
              fontWeight={n.bold ? 600 : 500}
              fill="#222"
            >
              {n.id}
            </text>
          </g>
        ))}
      </svg>

      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl bg-white/90 px-3 py-2 text-xs text-[#717171] backdrop-blur">
        <span className="inline-flex items-center gap-1.5">
          <Network className="size-3.5" />
          Live ecosystem map · 26,482 nodes
        </span>

        <a
          href="#map"
          className="inline-flex items-center gap-1 font-medium text-[#222] hover:text-[#FF5A5F]"
        >
          Explore full graph
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}