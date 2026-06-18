interface BigGraphProps {
  selectedNode: string;
  setSelectedNode: (id: string) => void;
}

export function BigGraph({
  selectedNode,
  setSelectedNode,
}: BigGraphProps) {
  type N = {
    id: string;
    x: number;
    y: number;
    r: number;
    t: "model" | "startup" | "investor" | "enterprise";
    bold?: boolean;
  };

  const nodes: N[] = [
    { id: "OpenAI", x: 100, y: 60, r: 8, t: "model", bold: true },
    { id: "Anthropic", x: 64, y: 36, r: 5, t: "model" },
    { id: "Mistral", x: 138, y: 36, r: 4.5, t: "model" },
    { id: "Meta Llama", x: 158, y: 70, r: 2.8, t: "model" },

    { id: "Cursor", x: 78, y: 92, r: 2.6, t: "startup" },
    { id: "Perplexity", x: 116, y: 96, r: 2.6, t: "startup" },
    { id: "ElevenLabs", x: 44, y: 70, r: 2.2, t: "startup" },
    { id: "Runway", x: 156, y: 96, r: 2.2, t: "startup" },
    { id: "Harvey", x: 24, y: 50, r: 2, t: "startup" },
    { id: "Sierra", x: 176, y: 50, r: 2, t: "startup" },

    { id: "Sequoia", x: 16, y: 92, r: 2.4, t: "investor" },
    { id: "a16z", x: 50, y: 104, r: 2.2, t: "investor" },
    { id: "Thrive", x: 96, y: 108, r: 2, t: "investor" },
    { id: "Founders Fund", x: 134, y: 108, r: 2, t: "investor" },

    { id: "Microsoft", x: 50, y: 14, r: 4, t: "enterprise" },
    { id: "Amazon", x: 100, y: 8, r: 2.4, t: "enterprise" },
    { id: "Google", x: 150, y: 14, r: 4, t: "enterprise" },
    { id: "Nvidia", x: 184, y: 28, r: 4, t: "enterprise" },
  ];

  const colors: Record<N["t"], string> = {
    model: "#FF5A5F",
    startup: "#3B82F6",
    investor: "#8B5CF6",
    enterprise: "#10B981",
  };

  const by = (id: string) => nodes.find((n) => n.id === id)!;

  const edges: [string, string, "primary" | "secondary"][] = [
    ["OpenAI", "Microsoft", "primary"],
    ["OpenAI", "Thrive", "primary"],
    ["OpenAI", "Cursor", "primary"],
    ["OpenAI", "Perplexity", "secondary"],
    ["OpenAI", "Anthropic", "secondary"],
    ["Anthropic", "Amazon", "primary"],
    ["Anthropic", "Google", "secondary"],
    ["Mistral", "a16z", "primary"],
    ["Mistral", "Google", "secondary"],
    ["Meta Llama", "Sierra", "secondary"],
    ["Cursor", "Thrive", "primary"],
    ["Cursor", "a16z", "secondary"],
    ["Perplexity", "Nvidia", "primary"],
    ["Perplexity", "Founders Fund", "secondary"],
    ["ElevenLabs", "a16z", "primary"],
    ["ElevenLabs", "Sequoia", "secondary"],
    ["Runway", "Nvidia", "primary"],
    ["Runway", "Google", "secondary"],
    ["Harvey", "Sequoia", "primary"],
    ["Sierra", "Founders Fund", "primary"],
  ];

  return (
    <svg
      viewBox="0 0 200 120"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {edges.map(([a, b, kind], i) => {
        const A = by(a);
        const B = by(b);

        return (
          <line
            key={i}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke={
              kind === "primary"
                ? "rgba(255,90,95,0.35)"
                : "rgba(113,113,113,0.15)"
            }
            strokeWidth={kind === "primary" ? 0.55 : 0.35}
          />
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r + 1.2}
            fill={colors[n.t]}
            opacity="0.18"
          />

          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={colors[n.t]}
            onClick={() => setSelectedNode(n.id)}
            style={{
              cursor: "pointer",
            }}
          />

          {selectedNode === n.id && (
            <>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r + 3}
                fill="none"
                stroke={colors[n.t]}
                strokeWidth="0.8"
                opacity="0.8"
              />

              <circle
                cx={n.x}
                cy={n.y}
                r={n.r + 6}
                fill="none"
                stroke={colors[n.t]}
                strokeWidth="0.4"
                opacity="0.25"
              />
            </>
          )}

          <text
            x={n.x}
            y={n.y + n.r + 3.2}
            textAnchor="middle"
            fontSize={n.bold ? 3.3 : 2.5}
            fontWeight={n.bold ? 600 : 500}
            fill="#222"
            style={{
              paintOrder: "stroke",
              stroke: "white",
              strokeWidth: 0.6,
              strokeLinejoin: "round",
            }}
          >
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
}