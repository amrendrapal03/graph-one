import { useState, useEffect, useRef } from 'react';
import { INVESTORS } from '../data';
import { 
  Sparkles, 
  Orbit as OrbitIcon, 
  Activity, 
  Search, 
  Compass, 
  Globe, 
  Cpu, 
  Shield, 
  TrendingUp, 
  Info, 
  ArrowRight,
  User,
  Zap
} from 'lucide-react';

interface GalaxyNode {
  id: string;
  name: string;
  logo: string;
  type: 'fund' | 'angel';
  size: number; // planet size in pixel radius
  orbitRadius: number; // radius from core in scale
  baseAngle: number; // orbital start angle in radians
  speed: number; // multiplier of overall speed
  stats: {
    score: number;
    totalInvestments: number; // in count
    portfolioValue: string;
    recentDealsCount: number;
    mostActiveSector: string;
    totalCapitalDeployed: string;
  };
  portfolio: string[];
  website?: string;
  focus: string[];
}

export default function InvestorLeaderboard() {
  const [selectedID, setSelectedID] = useState<string | null>("sequoia");
  const [searchQuery, setSearchQuery] = useState("");
  const [simSpeed, setSimSpeed] = useState<number>(0.5); // Multiplier
  const [showConnections, setShowConnections] = useState(true);
  const [highlightCoInvest, setHighlightCoInvest] = useState(true);
  const [hoverNode, setHoverNode] = useState<string | null>(null);
  
  // Custom rotation tick tracked in React state and ref
  const [angleOffset, setAngleOffset] = useState(0);
  const animationRef = useRef<number | null>(null);

  // Extend INVESTORS with angel investors and rich mathematical dimensions for the Galaxy
  const galaxyNodes: GalaxyNode[] = [
    {
      id: "sequoia",
      name: "Sequoia Capital",
      logo: "🌲",
      type: "fund",
      size: 20,
      orbitRadius: 180,
      baseAngle: 0,
      speed: 0.15,
      stats: {
        score: 98,
        totalInvestments: 245,
        portfolioValue: "$124B",
        recentDealsCount: 12,
        mostActiveSector: "AI Agents",
        totalCapitalDeployed: "$18.5B"
      },
      portfolio: ["OpenAI", "xAI", "ElevenLabs", "Harvey", "Linear"],
      focus: ["Generative AI", "AI Infrastructure", "Enterprise Tech"],
      website: "https://www.sequoiacap.com"
    },
    {
      id: "a16z",
      name: "a16z",
      logo: "🍊",
      type: "fund",
      size: 22,
      orbitRadius: 215,
      baseAngle: (2 * Math.PI) / 5,
      speed: 0.12,
      stats: {
        score: 99,
        totalInvestments: 310,
        portfolioValue: "$152B",
        recentDealsCount: 18,
        mostActiveSector: "Autonomous Agents & DevTools",
        totalCapitalDeployed: "$24.2B"
      },
      portfolio: ["Perplexity", "Cursor", "ElevenLabs", "Mistral AI", "Character.ai"],
      focus: ["Bio AI", "Crypto", "Consumer AI", "Agentic Networks"],
      website: "https://a16z.com"
    },
    {
      id: "lightspeed",
      name: "Lightspeed",
      logo: "⚡",
      type: "fund",
      size: 18,
      orbitRadius: 150,
      baseAngle: (4 * Math.PI) / 5,
      speed: 0.20,
      stats: {
        score: 95,
        totalInvestments: 140,
        portfolioValue: "$85B",
        recentDealsCount: 9,
        mostActiveSector: "AI Developer Platforms",
        totalCapitalDeployed: "$14.1B"
      },
      portfolio: ["Mistral AI", "Poolside AI", "Cresta", "Snorkel AI", "Stability AI"],
      focus: ["AI DevTools", "Enterprise SaaS", "Foundation Models"],
      website: "https://lsvp.com"
    },
    {
      id: "ycombinator",
      name: "Y Combinator",
      logo: "🧱",
      type: "fund",
      size: 17,
      orbitRadius: 250,
      baseAngle: (6 * Math.PI) / 5,
      speed: 0.08,
      stats: {
        score: 94,
        totalInvestments: 850,
        portfolioValue: "$98B",
        recentDealsCount: 52,
        mostActiveSector: "Early Stage Agent Workflows",
        totalCapitalDeployed: "$8.9B"
      },
      portfolio: ["Glean", "Klu", "Heyscience", "PromptLayer", "Decagon"],
      focus: ["Early Stage AI", "AI Agent SaaS", "Workspace Search"],
      website: "https://www.ycombinator.com"
    },
    {
      id: "accel",
      name: "Accel",
      logo: "🟢",
      type: "fund",
      size: 16,
      orbitRadius: 280,
      baseAngle: (8 * Math.PI) / 5,
      speed: 0.10,
      stats: {
        score: 92,
        totalInvestments: 122,
        portfolioValue: "$74B",
        recentDealsCount: 8,
        mostActiveSector: "Enterprise SaaS & Workflows",
        totalCapitalDeployed: "$12.8B"
      },
      portfolio: ["AssemblyAI", "Sentry", "Scale AI", "Synthesia", "Celonis"],
      focus: ["Enterprise Data Workflows", "Cybersecurity AI"],
      website: "https://www.accel.com"
    },
    // Angel Investors (Smaller planets)
    {
      id: "aravind",
      name: "Aravind Srinivas",
      logo: "🧠",
      type: "angel",
      size: 12,
      orbitRadius: 110,
      baseAngle: 1.1,
      speed: 0.25,
      stats: {
        score: 94,
        totalInvestments: 32,
        portfolioValue: "$2.4B",
        recentDealsCount: 6,
        mostActiveSector: "Search & LLMs",
        totalCapitalDeployed: "$180M"
      },
      portfolio: ["Perplexity", "Klu", "Decagon", "Cognitive Core"],
      focus: ["LLM Applications", "Generative Web Infra"],
      website: "https://twitter.com/aravsrinivas"
    },
    {
      id: "truell",
      name: "Michael Truell",
      logo: "💻",
      type: "angel",
      size: 11,
      orbitRadius: 130,
      baseAngle: 2.8,
      speed: 0.22,
      stats: {
        score: 91,
        totalInvestments: 15,
        portfolioValue: "$1.2B",
        recentDealsCount: 4,
        mostActiveSector: "AI Developer Tools",
        totalCapitalDeployed: "$65M"
      },
      portfolio: ["Cursor", "Anysphere", "Linear", "CodeSandbox"],
      focus: ["AI Engineering IDEs", "Developer Experience"],
      website: "https://twitter.com/truell"
    },
    {
      id: "pg",
      name: "Paul Graham",
      logo: "📜",
      type: "angel",
      size: 13,
      orbitRadius: 200,
      baseAngle: 4.2,
      speed: 0.18,
      stats: {
        score: 97,
        totalInvestments: 112,
        portfolioValue: "$18.6B",
        recentDealsCount: 15,
        mostActiveSector: "B2B AI Agents",
        totalCapitalDeployed: "$1.4B"
      },
      portfolio: ["Glean", "Klu", "PromptLayer", "Frontier LLM"],
      focus: ["Aesthetic Software", "B2B workflows"],
      website: "http://paulgraham.com"
    },
    {
      id: "nat",
      name: "Nat Friedman",
      logo: "🚀",
      type: "angel",
      size: 14,
      orbitRadius: 165,
      baseAngle: 5.4,
      speed: 0.24,
      stats: {
        score: 99,
        totalInvestments: 184,
        portfolioValue: "$42.0B",
        recentDealsCount: 28,
        mostActiveSector: "AI Core & Infra",
        totalCapitalDeployed: "$3.8B"
      },
      portfolio: ["ElevenLabs", "LM Studio", "Cursor", "Pika", "Phind"],
      focus: ["Multimodality", "Local Models", "Code Intelligence"],
      website: "https://twitter.com/natfriedman"
    }
  ];

  // Tick animation loop to rotate planets slowly over time
  useEffect(() => {
    let lastTime = 0;
    const tick = (time: number) => {
      if (lastTime !== 0) {
        setAngleOffset(prev => prev + 0.005 * simSpeed);
      }
      lastTime = time;
      animationRef.current = requestAnimationFrame(tick);
    };
    animationRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [simSpeed]);

  const activeNode = galaxyNodes.find(n => n.id === selectedID) || galaxyNodes[0];

  // Filter based on search query
  const filteredNodes = galaxyNodes.filter(node => 
    node.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    node.stats.mostActiveSector.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Predefined co-investment links in the galaxy
  const coInvestmentLinks = [
    { from: "sequoia", to: "a16z" },
    { from: "sequoia", to: "nat" },
    { from: "a16z", to: "lightspeed" },
    { from: "a16z", to: "truell" },
    { from: "ycombinator", to: "pg" },
    { from: "nat", to: "truell" },
    { from: "aravind", to: "a16z" },
    { from: "aravind", to: "sequoia" }
  ];

  // Center coordinate of SVG universe view
  const cx = 350;
  const cy = 250;

  // Compute calculated positions of nodes based on custom time translation
  const getPosition = (node: GalaxyNode) => {
    const angle = node.baseAngle + (angleOffset * node.speed);
    // Draw elliptical orbits representing realistic 3D perspective skew look
    const x = cx + node.orbitRadius * Math.cos(angle);
    const y = cy + (node.orbitRadius * 0.58) * Math.sin(angle); // Squashed height for pseudo-3D look
    return { x, y, angle };
  };

  return (
    <div id="investor-leaderboard-universe-wrapper" className="bg-white border border-gray-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
      
      {/* Module Title Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-gray-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 px-2.5 bg-[#ff3b4e]/5 text-[#ff3b4e] border border-red-100 rounded-lg text-[10px] font-bold tracking-wider uppercase flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Live Dynamic Simulation
            </span>
            <span className="w-2 h-2 rounded-full bg-[#ff3b4e] animate-ping" />
          </div>
          <h2 className="text-xl md:text-2xl font-display font-black text-gray-950">Explore the AI Investment Universe</h2>
          <p className="text-xs text-gray-400 font-medium mt-1">
            Discover how the world's leading AI investors connect with startups, founders, and funding opportunities.
          </p>
        </div>

        {/* Search and control filter hub */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative max-w-xs">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search space universe..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 border border-gray-200 rounded-xl bg-gray-50/50 text-xs text-gray-800 focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all w-52 font-medium"
            />
          </div>

          {/* Speed Selector */}
          <div className="flex items-center bg-gray-50 border border-gray-200/80 rounded-xl p-1 text-xs font-semibold text-gray-600">
            <span className="px-2 text-[10px] text-gray-400 uppercase tracking-widest font-mono">Orbit Speed:</span>
            <button 
              onClick={() => setSimSpeed(0)}
              className={`px-2 py-0.5 rounded-lg ${simSpeed === 0 ? 'bg-white text-[#ff3b4e] shadow-xs' : 'hover:text-gray-950'}`}
            >
              Freeze
            </button>
            <button 
              onClick={() => setSimSpeed(0.5)}
              className={`px-2 py-0.5 rounded-lg ${simSpeed === 0.5 ? 'bg-white text-[#ff3b4e] shadow-xs' : 'hover:text-gray-950'}`}
            >
              0.5x
            </button>
            <button 
              onClick={() => setSimSpeed(1.5)}
              className={`px-2 py-0.5 rounded-lg ${simSpeed === 1.5 ? 'bg-white text-[#ff3b4e] shadow-xs' : 'hover:text-gray-950'}`}
            >
              1.5x
            </button>
          </div>
        </div>
      </div>

      {/* Main Galaxy Grid System */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Hand: High Fidelity SVG Investment Space Galaxy Stage */}
        <div className="lg:col-span-8 bg-[#fafafa] rounded-3xl border border-gray-150 p-4 relative min-h-[520px] overflow-hidden flex flex-col justify-between">
          
          {/* Subtle Celestial backdrop grid lines */}
          <div className="absolute inset-0 bg-radial-gradient from-white to-[#f5f5f5]/50 pointer-events-none" />
          
          {/* Grid coordinates labels in Apple-inspired minimal display */}
          <div className="absolute top-4 left-4 font-mono text-[9px] text-gray-400 flex flex-col gap-0.5 z-10 pointer-events-none">
            <span>RA: 14h 20m / DEC: +45°</span>
            <span>SIM STATUS: ACTIVE RECONSTRUCT</span>
          </div>
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <button 
              onClick={() => setShowConnections(!showConnections)}
              className={`p-1 px-2 text-[10px] font-mono rounded-lg border flex items-center gap-1 transition-all ${
                showConnections ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/20 text-[#ff3b4e]' : 'bg-white border-gray-150 text-gray-400'
              }`}
            >
              <Activity className="w-3.5 h-3.5" /> Connections
            </button>
            <button 
              onClick={() => setHighlightCoInvest(!highlightCoInvest)}
              className={`p-1 px-2 text-[10px] font-mono rounded-lg border flex items-center gap-1 transition-all ${
                highlightCoInvest ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/20 text-[#ff3b4e]' : 'bg-white border-gray-150 text-gray-400'
              }`}
            >
              <Compass className="w-3.5 h-3.5" /> Co-Invest Blocks
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center relative select-none">
            <svg 
              viewBox="0 0 700 500" 
              className="w-full h-full max-h-[500px]"
            >
              {/* STAGE CENTER: The GraphOne Supermassive Capital Singularity Core */}
              <circle cx={cx} cy={cy} r={55} fill="url(#core-glow)" opacity="0.12" />
              <circle cx={cx} cy={cy} r={35} fill="url(#core-gradient)" />
              <text 
                x={cx} 
                y={cy + 5} 
                textAnchor="middle" 
                className="fill-white font-display text-xs font-black tracking-widest text-[#ff3b4e]"
              >
                GRAPHONE CORE
              </text>
              
              {/* Draw Orbits Path (Staggered Ellipses for perspective skew) */}
              {galaxyNodes.map((node) => (
                <ellipse 
                  key={`orbit-${node.id}`}
                  cx={cx} 
                  cy={cy} 
                  rx={node.orbitRadius} 
                  ry={node.orbitRadius * 0.58} 
                  fill="none" 
                  stroke={selectedID === node.id ? "rgba(255,59,78,0.22)" : "rgba(0,0,0,0.03)"} 
                  strokeWidth={selectedID === node.id ? 1.5 : 1}
                  strokeDasharray={node.type === 'angel' ? "3 3" : "none"}
                />
              ))}

              {/* DRAW CO-INVESTMENT NETWORK LINES (If active) */}
              {showConnections && coInvestmentLinks.map((link, idx) => {
                const sourceNode = galaxyNodes.find(n => n.id === link.from);
                const destNode = galaxyNodes.find(n => n.id === link.to);
                if (!sourceNode || !destNode) return null;

                const pos1 = getPosition(sourceNode);
                const pos2 = getPosition(destNode);

                const isActiveConnection = selectedID === link.from || selectedID === link.to;

                return (
                  <path
                    key={`co-invest-${idx}`}
                    d={`M ${pos1.x} ${pos1.y} Q ${(pos1.x + pos2.x)/2} ${(pos1.y + pos2.y)/2 - 30}, ${pos2.x} ${pos2.y}`}
                    fill="none"
                    stroke={isActiveConnection ? "#ff3b4e" : "rgba(0,0,0,0.06)"}
                    strokeWidth={isActiveConnection ? 1.8 : 0.8}
                    strokeDasharray={isActiveConnection ? "none" : "2 3"}
                    className={isActiveConnection ? "animate-pulse" : ""}
                    opacity={isActiveConnection ? 0.75 : 0.35}
                  />
                );
              })}

              {/* DETAILED RENDERING OF EACH CELESTIAL NODE (Planets and their orbiting portfolio companies) */}
              {filteredNodes.map((node) => {
                const pos = getPosition(node);
                const isSelected = selectedID === node.id;
                const isHovered = hoverNode === node.id;
                const matchesSearch = searchQuery !== "" && node.name.toLowerCase().includes(searchQuery.toLowerCase());

                // Calculate color schemes
                const strokeColor = isSelected ? '#ff3b4e' : (node.type === 'fund' ? '#3b82f6' : '#e2e8f0');
                const fillColor = isSelected ? '#ff3b4e' : '#ffffff';

                return (
                  <g 
                    key={node.id} 
                    className="cursor-pointer group"
                    onClick={() => setSelectedID(node.id)}
                    onMouseEnter={() => setHoverNode(node.id)}
                    onMouseLeave={() => setHoverNode(null)}
                  >
                    {/* Pulsing highlights for matches/selection */}
                    {(isSelected || matchesSearch) && (
                      <circle 
                        cx={pos.x} 
                        cy={pos.y} 
                        r={node.size + 12} 
                        fill="none" 
                        stroke="#ff3b4e" 
                        strokeWidth="1.5"
                        strokeDasharray="4 2"
                        className="animate-[spin_8s_linear_infinite]" 
                        opacity="0.8"
                      />
                    )}

                    {/* Outer glowing aura layer */}
                    <circle 
                      cx={pos.x} 
                      cy={pos.y} 
                      r={node.size + (isHovered ? 8 : 4)} 
                      fill={node.type === 'fund' ? 'rgba(255, 59, 78, 0.04)' : 'rgba(0,0,0,0.02)'} 
                      className="transition-all duration-300"
                    />

                    {/* Planet Sphere Object */}
                    <circle 
                      cx={pos.x} 
                      cy={pos.y} 
                      r={node.size} 
                      fill={fillColor} 
                      stroke={strokeColor} 
                      strokeWidth={isSelected ? 3 : 1.5}
                      className="transition-transform duration-300 drop-shadow-md"
                    />

                    {/* Logo Emblem Symbol Text inside planet */}
                    <text 
                      x={pos.x} 
                      y={pos.y + 4} 
                      textAnchor="middle" 
                      className="text-sm font-sans pointer-events-none select-none"
                    >
                      {node.logo}
                    </text>

                    {/* Planet Label Node Header */}
                    <text 
                      x={pos.x} 
                      y={pos.y - node.size - 8} 
                      textAnchor="middle" 
                      className={`font-display text-[10px] tracking-tight font-bold select-none transition-colors ${
                        isSelected ? 'fill-[#ff3b4e]' : 'fill-gray-700 group-hover:fill-gray-950'
                      }`}
                    >
                      {node.name}
                    </text>

                    {/* ORBITING PORTFOLIO MOONS (portfolio companies revolving around the parent planet) */}
                    {(isSelected || isHovered) && node.portfolio.map((company, cIdx) => {
                      // Orbit moon around planet
                      const moonAngle = angleOffset * 3.5 + (cIdx * (2 * Math.PI) / node.portfolio.length);
                      const moonDist = node.size + 24;
                      const mx = pos.x + moonDist * Math.cos(moonAngle);
                      const my = pos.y + (moonDist * 0.7) * Math.sin(moonAngle);

                      return (
                        <g key={`${node.id}-moon-${cIdx}`}>
                          {/* Fine connection orbit laser path to portfolio moon */}
                          <line 
                            x1={pos.x} 
                            y1={pos.y} 
                            x2={mx} 
                            y2={my} 
                            stroke="rgba(255,59,78,0.18)" 
                            strokeWidth="0.5" 
                          />
                          {/* Mini moon dot */}
                          <circle 
                            cx={mx} 
                            cy={my} 
                            r={3.5} 
                            fill="#111827" 
                            stroke="#ff3b4e" 
                            strokeWidth="1"
                          />
                          {/* Moon text tag */}
                          <text 
                            x={mx} 
                            y={my - 6} 
                            textAnchor="middle" 
                            className="fill-gray-800 text-[8px] font-mono font-bold bg-white"
                          >
                            {company}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* DEFINITIONS OF SVG DEFI GRADIENTS */}
              <defs>
                <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff3b4e" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ff3b4e" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="core-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>
            </svg>

            {/* Float HUD tooltips on live Hover Node */}
            {hoverNode && (
              <div 
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md border border-red-150 p-3 rounded-2xl shadow-xl flex items-center justify-between gap-4 z-20 animate-[fadeIn_0.15s_ease-out]"
              >
                {(() => {
                  const node = galaxyNodes.find(n => n.id === hoverNode);
                  if (!node) return null;
                  return (
                    <>
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{node.logo}</span>
                        <div>
                          <p className="text-xs font-bold text-gray-900 leading-tight">{node.name}</p>
                          <p className="text-[10px] text-gray-400 font-mono mt-0.5">Most Active Sector: {node.stats.mostActiveSector}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <span className="text-[9px] text-gray-400 block uppercase tracking-wider font-mono">Portfolio Value</span>
                          <span className="text-xs font-mono font-black text-gray-900">{node.stats.portfolioValue}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-[#ff3b4e] block uppercase tracking-wider font-mono">GraphOne Score</span>
                          <span className="text-xs font-mono font-black text-[#ff3b4e]">{node.stats.score}</span>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Quick interactive legendary guide */}
          <div className="border-t border-gray-150 pt-3 flex flex-wrap items-center justify-between text-[11px] text-gray-400 font-medium relative z-10 gap-2">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-gray-150 bg-white inline-block shadow-xs" /> Large Funds (Institutional)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-gray-100 bg-white inline-block shadow-xs flex items-center justify-center text-[7px]" /> Angel Investors
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-950 inline-block" /> Portfolio Moons
              </span>
            </div>
            <div>
              <span className="italic">Pro Tip: Click or hover nodes to map connections.</span>
            </div>
          </div>
        </div>

        {/* Right Hand Side Panel: Expanded Cosmos Core Intelligence Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#fafafa]/40 rounded-3xl border border-gray-150 p-5 md:p-6 shadow-xs relative overflow-hidden">
          
          {/* Subtle glowing red orbital backing layout */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-radial-gradient from-[#ff3b4e]/5 to-transparent rounded-full blur-2xl" />

          {activeNode ? (
            <div className="space-y-6 relative z-10 flex flex-col h-full justify-between">
              
              {/* Header profile of selected cosmic target */}
              <div className="space-y-3 pb-4 border-b border-gray-150">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 bg-white border border-gray-150 rounded-2xl flex items-center justify-center text-xl shadow-xs">
                    {activeNode.logo}
                  </div>
                  {/* Performance state ranking badge */}
                  <div className="text-right">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest block font-bold font-mono">Platform Rank</span>
                    <span className="text-base font-display font-black text-gray-900">
                      #{activeNode.type === 'fund' ? "Tier 1" : "Super Angel"}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-display font-bold text-gray-950 leading-tight flex items-center gap-1.5">
                    {activeNode.name}
                    {activeNode.type === 'angel' && (
                      <span className="bg-[#ff3b4e]/5 text-[#ff3b4e] border border-red-100 rounded text-[9px] px-1.5 py-0.5 font-bold uppercase tracking-wide">
                        Angel
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-gray-400 font-semibold">{activeNode.website}</p>
                </div>
              </div>

              {/* CORE METRICS: Sourced perfectly from User requirement spec */}
              <div className="space-y-4">
                
                {/* Score rating block */}
                <div className="p-4 bg-white rounded-2xl border border-red-100 shadow-xs relative overflow-hidden flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono">Investor Score</span>
                    <span className="text-2xl font-mono font-black text-[#ff3b4e]">{activeNode.stats.score}</span>
                    <span className="text-[10px] text-gray-400 ml-1 font-semibold">/100 Index</span>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#ff3b4e]/5 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[#ff3b4e]" />
                  </div>
                </div>

                {/* Sub-grid specifications */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3 bg-white rounded-2xl border border-gray-150 shadow-2xs">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono leading-none">Total AI Deals</span>
                    <span className="text-lg font-mono font-black text-gray-900 mt-1 inline-block">{activeNode.stats.totalInvestments}</span>
                  </div>
                  
                  <div className="p-3 bg-white rounded-2xl border border-gray-150 shadow-2xs">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono leading-none">Portfolio Value</span>
                    <span className="text-lg font-mono font-black text-gray-900 mt-1 inline-block text-emerald-600">{activeNode.stats.portfolioValue}</span>
                  </div>

                  <div className="p-3 bg-white rounded-2xl border border-gray-150 shadow-2xs">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono leading-none">Recent Deals</span>
                    <span className="text-lg font-mono font-black text-gray-900 mt-1 inline-block">{activeNode.stats.recentDealsCount}</span>
                  </div>

                  <div className="p-3 bg-white rounded-2xl border border-gray-150 shadow-2xs">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block font-mono leading-none">Capital Deployed</span>
                    <span className="text-lg font-mono font-black text-gray-900 mt-1 inline-block">{activeNode.stats.totalCapitalDeployed}</span>
                  </div>
                </div>

                {/* Most Active Sector */}
                <div className="p-3 px-4 bg-gray-50 border border-gray-150 rounded-2xl">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block font-mono text-left">Most Active Sector</span>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="w-2 h-2 rounded-full bg-[#ff3b4e]" />
                    <span className="text-xs font-bold text-gray-900">{activeNode.stats.mostActiveSector}</span>
                  </div>
                </div>

              </div>

              {/* Dynamic Focus Area Tag clouds and High-Growth portfolio items */}
              <div className="space-y-4 pt-4 border-t border-gray-150">
                <div>
                  <h4 className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono">Investment Focus Areas</h4>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {activeNode.focus.map((tag, i) => (
                      <span key={i} className="bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded-md text-[10px] font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono">Recent High-Growth Projects Backing</h4>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {activeNode.portfolio.map((port, i) => (
                      <span key={i} className="bg-[#ff3b4e]/5 border border-[#ff3b4e]/10 text-[#ff3b4e] px-2 py-0.5 rounded-md text-[10px] font-bold">
                        ⚡ {port}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Portal outbound linkages */}
              <div className="pt-5 border-t border-gray-150 flex items-center justify-between">
                <a 
                  href={activeNode.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-950 hover:bg-gray-900 text-white font-display font-bold text-xs rounded-xl flex items-center justify-center gap-2.5 transition-colors w-full cursor-pointer "
                >
                  Visit Capital Index <ArrowRight className="w-3.5 h-3.5 text-red-500" />
                </a>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400 space-y-2">
              <Compass className="w-10 h-10 text-gray-300 animate-[spin_20s_linear_infinite]" />
              <p className="text-xs font-bold">No Investor Selected</p>
              <p className="text-[11px]">Select any glowing stellar entity in the galaxy simulation to expand details.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
