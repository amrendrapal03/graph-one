"use client";

import type { EcosystemNode } from "@/data/companyProfile";

type Props = {
  nodes: EcosystemNode[];
  companyName: string;
  companyLogoUrl: string;
};

const LEGEND = [
  { color: "#6ee7b7", label: "Products" },
  { color: "#f9a8d4", label: "Investors" },
  { color: "#a5b4fc", label: "Acquisitions" },
  { color: "#67e8f9", label: "Investments" },
  { color: "#fde047", label: "Competitors" },
  { color: "#fdba74", label: "Alumni / Talent Flow" },
  { color: "#fca5a5", label: "Research" },
];

const STYLE = {
  products:     { fill: "#d1fae5", stroke: "#34d399", textFill: "#065f46", connectorStroke: "#34d399" },
  investors:    { fill: "#fce7f3", stroke: "#f472b6", textFill: "#831843", connectorStroke: "#f472b6" },
  acquisitions: { fill: "#ede9fe", stroke: "#818cf8", textFill: "#3730a3", connectorStroke: "#818cf8" },
  investments:  { fill: "#cffafe", stroke: "#22d3ee", textFill: "#164e63", connectorStroke: "#22d3ee" },
  competitors:  { fill: "#fef9c3", stroke: "#facc15", textFill: "#713f12", connectorStroke: "#facc15" },
  alumni:       { fill: "#ffedd5", stroke: "#fb923c", textFill: "#7c2d12", connectorStroke: "#fb923c" },
  research:     { fill: "#fee2e2", stroke: "#f87171", textFill: "#7f1d1d", connectorStroke: "#f87171" },
} as const;

type GroupKey = keyof typeof STYLE;

const PILL_WIDTHS: Record<string, number> = {
  "ChatGPT":               92,
  "GPT-4o":                80,
  "Codex":                 74,
  "Sora":                  62,
  "Operator":              84,
  "Agents SDK":            96,
  "Microsoft":            108,
  "Sequoia Capital":      144,
  "Andreessen Horowitz":  186,
  "SoftBank":              96,
  "Tiger Global":         116,
  "Y Combinator":         126,
  "Rockset":               96,
  "io":                    52,
  "Global Illumination":  162,
  "Physical Intelligence": 166,
  "Harvey":                84,
  "Figure AI":             96,
  "Anthropic":             108,
  "Google DeepMind":       152,
  "xAI":                    70,
  "Mistral AI":            110,
  "Cohere":                 96,
  "Thinking Machines Lab": 162,
  "Safe Superintelligence":172,
  "Perplexity":            106,
  "World Labs":             96,
  "Research Papers":       128,
  "Patents":                80,
};

function pillWidth(label: string, hasLogo?: boolean): number {
  if (PILL_WIDTHS[label]) return PILL_WIDTHS[label];
  const charWidth = 7.2;
  const padding = 28;
  const logoSpace = hasLogo ? 18 : 0;
  return Math.max(52, Math.ceil(label.length * charWidth + padding + logoSpace));
}

const POSITIONS: Record<string, [number, number][]> = {
  products: [
    [148, 46], [260, 46], [360, 46], [454, 46], [536, 46], [640, 46],
  ],
  investors: [
    [82, 138], [58, 184], [30, 230], [66, 276], [64, 320], [62, 364],
  ],
  acquisitions: [
    [754, 130], [768, 192], [750, 254],
  ],
  investments: [
    [748, 312], [764, 358], [752, 404],
  ],
  competitors: [
    [182, 444], [310, 444], [482, 444], [572, 444], [702, 444],
  ],
  alumni: [
    [48, 486], [48, 524], [240, 486], [240, 524], [500, 486], [500, 524],
  ],
  research: [
    [750, 490], [750, 528],
  ],
};

export default function EcosystemGraph({ nodes, companyName, companyLogoUrl }: Props) {
  const byGroup = nodes.reduce<Record<string, EcosystemNode[]>>((acc, n) => {
    (acc[n.group] ||= []).push(n);
    return acc;
  }, {});

  const CX = 490;
  const CY = 235;
  const PH = 22;

  const groups: GroupKey[] = [
    "products",
    "investors",
    "acquisitions",
    "investments",
    "competitors",
    "alumni",
    "research",
  ];

  return (
    <section
      className="eco-section"
      style={{
        marginTop: 24,
        background: "#fff",
        borderRadius: 18,
        border: "1px solid #ececec",
        padding: "20px 24px",
        fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      }}
    >
      <style>{`
        .eco-body { display: flex; gap: 20px; align-items: flex-start; }
        .eco-legend {
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex-shrink: 0;
          padding-top: 8px;
          min-width: 160px;
        }
        .eco-graph-wrap { flex: 1; overflow-x: auto; }
        .eco-graph-wrap::-webkit-scrollbar { display: none; }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .eco-section { padding: 18px !important; }
        }

        /* ── Phone: stack legend above graph, run legend as a
           horizontally-scrollable pill row instead of a column,
           since a 160px column would eat ~45% of a phone screen ── */
        @media (max-width: 768px) {
          .eco-section { padding: 16px 14px !important; border-radius: 14px !important; }
          .eco-title { font-size: 15px !important; }
          .eco-viewfull { font-size: 12px !important; }
          .eco-body { flex-direction: column !important; gap: 14px !important; }
          .eco-legend {
            flex-direction: row !important;
            flex-wrap: wrap !important;
            gap: 8px 14px !important;
            min-width: 0 !important;
            padding-top: 0 !important;
          }
          .eco-graph-wrap { width: 100% !important; }
        }
      `}</style>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h2 className="eco-title" style={{ fontSize: 17, fontWeight: 700, color: "#111", margin: 0 }}>
          AI Ecosystem Graph
        </h2>
        <button
          className="eco-viewfull"
          style={{
            border: "none",
            background: "transparent",
            color: "#FF5A5F",
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
            padding: 0,
            whiteSpace: "nowrap",
          }}
        >
          View full ecosystem →
        </button>
      </div>

      <div className="eco-body">
        {/* Legend */}
        <div className="eco-legend">
          {LEGEND.map((l) => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: l.color,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 12, color: "#444", fontWeight: 500, whiteSpace: "nowrap" }}>
                {l.label}
              </span>
            </div>
          ))}
        </div>

        {/* SVG Graph */}
        <div className="eco-graph-wrap">
          <svg
            viewBox="0 0 980 560"
            style={{ display: "block", width: "100%", minWidth: 760 }}
          >
            {/* ── CONNECTORS (behind pills) ── */}
            {groups.map((group) => {
              const positions = POSITIONS[group] ?? [];
              const s = STYLE[group];
              const groupNodes = (byGroup[group] ?? []).slice(0, positions.length);

              return groupNodes.map((node, i) => {
                const [px, py] = positions[i];
                const pw = pillWidth(node.label, !!node.logoUrl);
                const pillCX = px + pw / 2;
                const pillCY = py + PH / 2;

                const dx = pillCX - CX;
                const dy = pillCY - CY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const ux = dx / dist;
                const uy = dy / dist;

                const sx = CX + ux * 43;
                const sy = CY + uy * 43;

                const bend = Math.min(dist * 0.18, 55);
                const c1x = sx + dx * 0.33 + (-uy) * bend;
                const c1y = sy + dy * 0.33 + ux * bend;
                const c2x = pillCX - dx * 0.18 + (-uy) * bend * 0.35;
                const c2y = pillCY - dy * 0.18 + ux * bend * 0.35;

                return (
                  <path
                    key={node.id + "-line"}
                    d={`M ${sx} ${sy} C ${c1x} ${c1y} ${c2x} ${c2y} ${pillCX} ${pillCY}`}
                    fill="none"
                    stroke={s.connectorStroke}
                    strokeWidth={1}
                    opacity={0.5}
                  />
                );
              });
            })}

            {/* ── PILLS ── */}
            {groups.map((group) => {
              const positions = POSITIONS[group] ?? [];
              const s = STYLE[group];
              const groupNodes = (byGroup[group] ?? []).slice(0, positions.length);

              return groupNodes.map((node, i) => {
                const [px, py] = positions[i];
                const pw = pillWidth(node.label, !!node.logoUrl);
                const logoOffset = node.logoUrl ? 18 : 0;
                const textX = px + logoOffset + (pw - logoOffset) / 2;
                const truncated =
                  node.label.length > 22 ? node.label.slice(0, 20) + "…" : node.label;

                return (
                  <g key={node.id}>
                    {node.meta && (
                      <text
                        x={px}
                        y={py - 4}
                        fontSize={9}
                        fill="#999"
                        fontFamily="Inter, sans-serif"
                      >
                        {node.meta}
                      </text>
                    )}
                    <rect
                      x={px}
                      y={py}
                      width={pw}
                      height={PH}
                      rx={PH / 2}
                      fill={s.fill}
                      stroke={s.stroke}
                      strokeWidth={1}
                    />
                    {node.logoUrl && (
                      <image
                        href={node.logoUrl}
                        x={px + 5}
                        y={py + 4}
                        width={13}
                        height={13}
                      />
                    )}
                    <text
                      x={textX}
                      y={py + PH / 2 + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={11}
                      fontWeight={500}
                      fill={s.textFill}
                      fontFamily="Inter, sans-serif"
                    >
                      {truncated}
                    </text>
                  </g>
                );
              });
            })}

            {/* ── CENTER NODE ── */}
            <circle cx={CX} cy={CY} r={42} fill="#fff" stroke="#e5e7eb" strokeWidth={2} />
            <circle cx={CX} cy={CY} r={39} fill="#fafafa" stroke="#ebebeb" strokeWidth={1} />
            <defs>
              <clipPath id="centerClip">
                <circle cx={CX} cy={CY} r={30} />
              </clipPath>
            </defs>
            <image
              href={companyLogoUrl}
              x={CX - 30}
              y={CY - 30}
              width={60}
              height={60}
              clipPath="url(#centerClip)"
              preserveAspectRatio="xMidYMid slice"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}