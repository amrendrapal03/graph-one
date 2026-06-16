import { useState } from 'react';
import { Network, Sparkles, Share2, HelpCircle, ArrowRight, ArrowUpRight, TrendingUp } from 'lucide-react';

interface InvestorNode {
  name: string;
  type: string;
  amount: string;
  date: string;
  impact: string;
}

interface HierarchyRoot {
  startupName: string;
  logo: string;
  category: string;
  fundingRaised: string;
  valuation: string;
  founders: string[];
  investors: InvestorNode[];
}

const ECOSYSTEM_NETWORKS: HierarchyRoot[] = [
  {
    startupName: "OpenAI",
    logo: "🤖",
    category: "Generative AI Hub",
    fundingRaised: "$18.0B",
    valuation: "$157.0B",
    founders: ["Sam Altman", "Greg Brockman", "Ilya Sutskever"],
    investors: [
      { name: "Microsoft", type: "Corporate / Strategic Cloud Partner", amount: "$13.0B Check", date: "Jan 2023", impact: "First-tier sovereign compute access and exclusive licensing" },
      { name: "Thrive Capital", type: "Lead Institutional Series F", amount: "$6.6B check", date: "Oct 2024", impact: "Capital governance and global liquidity operations" },
      { name: "Khosla Ventures", type: "First Seed Investor", amount: "$50M check", date: "Apr 2019", impact: "Early alignment guidance and infrastructure check" },
      { name: "Sequoia Capital", type: "Syndicate / Secondary", amount: "$300M check", date: "Jan 2024", impact: "Venture liquidity block-procurement and network assets" }
    ]
  },
  {
    startupName: "Anthropic",
    logo: "🌸",
    category: "Safety-aligned AGI",
    fundingRaised: "$7.3B",
    valuation: "$40.0B",
    founders: ["Dario Amodei", "Daniela Amodei"],
    investors: [
      { name: "Amazon", type: "Strategic Compute Partner", amount: "$4.0B check", date: "Mar 2026", impact: "AWS Trainium hardware allocation and primary cloud alignment" },
      { name: "Google", type: "Strategic Cloud Investor", amount: "$2.0B check", date: "Sep 2024", impact: "TPU accelerator provisioning and strategic equity partner" },
      { name: "Menlo Ventures", type: "Special Purpose Syndicate", amount: "$500M check", date: "Dec 2023", impact: "Venture syndicate proxy check and board participation" },
      { name: "Spark Capital", type: "Lead Series B check", amount: "$450M check", date: "May 2023", impact: "Series B growth capital backing and corporate alignment" }
    ]
  },
  {
    startupName: "Perplexity",
    logo: "🔍",
    category: "Conversational Search Engine",
    fundingRaised: "$1.0B",
    valuation: "$8.0B",
    founders: ["Aravind Srinivas", "Denis Yarats"],
    investors: [
      { name: "NEA", type: "Lead Series D", amount: "$500M check", date: "Apr 2026", impact: "Sovereign index distribution and market expansion check" },
      { name: "Bessemer Venture Partners", type: "Lead Series C check", amount: "$250M check", date: "Jan 2025", impact: "Institutional consensus operations and growth support" },
      { name: "NVIDIA", type: "Strategic Hardware Investor", amount: "$100M check", date: "Aug 2024", impact: "H100/B200 priority tensor GPU allocations" },
      { name: "Jeff Bezos", type: "Prominent Angel Check", amount: "$15M check", date: "Jan 2024", impact: "Strategic consumer search advisory and market alignment" }
    ]
  },
  {
    startupName: "Cursor",
    logo: "💻",
    category: "AI Code Synthesis",
    fundingRaised: "$105.0M",
    valuation: "$1.2B",
    founders: ["Michael Truell", "Arvid Lunnemark"],
    investors: [
      { name: "a16z", type: "Lead Series B check", amount: "$100M check", date: "Sep 2024", impact: "SaaS growth strategies and high value advisory check" },
      { name: "Stripe", type: "Strategic Billing Partner", amount: "$3M check", date: "Aug 2023", impact: "Developer subscription engine scaling partnership" },
      { name: "OpenAI Startup Fund", type: "Venture Incubator check", amount: "$2M check", date: "Jan 2023", impact: "AI APIs priority rates and frontier technology alignment" }
    ]
  }
];

export default function NetworkGraph() {
  const [activeNode, setActiveNode] = useState<string>("OpenAI");
  const [selectedInvestor, setSelectedInvestor] = useState<number>(0);

  const selectedData = ECOSYSTEM_NETWORKS.find(
    e => e.startupName.toLowerCase() === activeNode.toLowerCase()
  ) || ECOSYSTEM_NETWORKS[0];

  // Safely clamp selected investor index when switching companies
  const currentInv = selectedData.investors[selectedInvestor] || selectedData.investors[0] || selectedData.investors[0];

  return (
    <div id="capital-relationship-canvas" className="bg-white rounded-3xl p-6 md:p-8 shadow-sm text-left relative overflow-hidden">
      {/* Absolute ambient light decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50/40 rounded-full blur-3xl pointer-events-none" />
      
      {/* Section Indicator */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-rose-50 text-[#ff3b4e] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full mb-2">
            <Network className="w-3 h-3 animate-[pulse_2s_infinite]" /> Capital Linkage Grapher
          </span>
          <h2 className="text-xl md:text-2xl font-display font-medium text-gray-950">Startup ↔ Investor Network Graph</h2>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">Interrogating direct strategic linkages, investment sizes, and technological compute agreements.</p>
        </div>

        {/* Dynamic Selector Pills with Bloomberg details */}
        <div className="flex flex-wrap gap-1.5 bg-gray-50 p-1.5 rounded-xl shadow-2xs">
          {ECOSYSTEM_NETWORKS.map((plat) => (
            <button
              id={`nav-linkage-${plat.startupName.toLowerCase()}`}
              key={plat.startupName}
              onClick={() => {
                setActiveNode(plat.startupName);
                setSelectedInvestor(0); // reset index to keep bound safety
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeNode === plat.startupName
                  ? 'bg-white text-gray-950 shadow-sm'
                  : 'text-gray-400 hover:text-gray-950'
              }`}
            >
              {plat.logo} {plat.startupName}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Split Node tree diagram versus Metadata metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* SVG Node linking field (7 columns) */}
        <div className="lg:col-span-7 bg-[#fafafa] rounded-2xl p-6 flex flex-col justify-between relative min-h-[400px] shadow-sm">
          {/* Engineering grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] opacity-25 pointer-events-none" />

          {/* SVG Dynamic connection lines */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 600 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id="glowing-red-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff3b4e" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#fda4af" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Draw connected lines from Center Node to Investor Blocks */}
              {selectedData.investors.map((_, index) => {
                const total = selectedData.investors.length;
                const targetY = 60 + index * (280 / (total - 1 || 1));
                const isSelected = selectedInvestor === index;

                return (
                  <g key={index}>
                    <path
                      d={`M 150 200 C 270 200, 280 ${targetY}, 440 ${targetY}`}
                      fill="none"
                      stroke={isSelected ? "url(#glowing-red-gradient)" : "#e5e7eb"}
                      strokeWidth={isSelected ? "3" : "1.5"}
                      strokeDasharray={!isSelected ? "4 4" : undefined}
                      className="transition-all duration-300"
                      filter={isSelected ? "url(#glow)" : undefined}
                    />
                    {/* Glowing moving particles on selection */}
                    {isSelected && (
                      <circle r="4" fill="#ff3b4e">
                        <animateMotion
                          dur="2.5s"
                          repeatCount="indefinite"
                          path={`M 150 200 C 270 200, 280 ${targetY}, 440 ${targetY}`}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Hierarchical Tree Map Layout overlay */}
          <div className="relative z-10 flex h-full items-center justify-between py-4 pr-2">
            
            {/* 1. Parent Startup Card (Left check node) */}
            <div className="flex flex-col items-center">
              <div className="bg-white p-5 rounded-3xl shadow-lg flex flex-col items-center justify-center w-32 h-32 text-center group transition-transform relative hover:scale-105">
                <span className="text-4xl filter drop-shadow-sm mb-2">{selectedData.logo}</span>
                <span className="text-xs font-bold text-gray-950 block leading-tight">{selectedData.startupName}</span>
                <span className="text-[9px] text-[#ff3b4e] font-mono mt-1 font-bold tracking-wider">{selectedData.category}</span>
                
                {/* Floating metrics tags */}
                <div className="absolute -top-3.5 bg-gray-950 text-white font-mono text-[9px] px-2.5 py-0.5 rounded font-medium shadow-sm">
                  {selectedData.valuation} Val
                </div>
              </div>
            </div>

            {/* 2. Symmetrical Sub branches list (Right side aligned) */}
            <div className="flex flex-col gap-4 text-left justify-around h-full pl-6 max-w-sm">
              {selectedData.investors.map((inv, index) => {
                const isSelected = selectedInvestor === index;
                return (
                  <div
                    key={index}
                    onClick={() => setSelectedInvestor(index)}
                    className={`p-3 rounded-2xl transition-all cursor-pointer flex items-center justify-between gap-4 w-60 group relative ${
                      isSelected
                        ? 'bg-white shadow-md -translate-x-1.5'
                        : 'bg-white/85 hover:bg-white shadow-xs'
                    }`}
                  >
                    {/* Left Connector Tick */}
                    <div className={`absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
                      isSelected
                        ? 'bg-[#ff3b4e] text-white'
                        : 'bg-white text-gray-400 group-hover:bg-gray-100 shadow-2xs'
                    }`}>
                      ├
                    </div>

                    <div className="pl-2">
                      <h4 className="text-xs font-bold text-gray-950 leading-tight group-hover:text-[#ff3b4e] transition-colors">{inv.name}</h4>
                      <p className="text-[10px] text-gray-400 font-medium truncate mt-0.5">{inv.type}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] font-mono font-bold text-gray-900 block">{inv.amount}</span>
                      <span className="text-[9px] text-gray-400 block font-semibold">{inv.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          <div className="relative z-10 text-[10px] text-gray-400 font-mono flex items-center justify-between pt-3">
            <span>🔴 Dynamic Traversal: Clicking branches overlays check metrics data.</span>
            <span className="text-[#ff3b4e] font-bold uppercase tracking-widest text-[9px]">ACTIVE SEED ENGINE SYNC</span>
          </div>
        </div>

        {/* Selected Node Details side column reports panel (5 columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-2xl p-6 shadow-sm">
          <div className="space-y-5">
            <div className="pb-3">
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest font-mono">Platform Audit Report</span>
              <h3 className="text-sm font-bold text-gray-950 mt-1 flex items-center gap-1.5">
                <span>Venture Deal Detail:</span>
                <span className="text-[#ff3b4e] font-sans font-extrabold">{currentInv.name}</span>
              </h3>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <div className="p-3 bg-gray-50 rounded-xl shadow-2xs">
                <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider font-mono">Allocated Check</span>
                <strong className="text-base font-bold text-[#ff3b4e] block mt-1 shrink-0 font-mono">{currentInv.amount}</strong>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl shadow-2xs">
                <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider font-mono">Agreement Date</span>
                <strong className="text-xs font-bold text-gray-900 block mt-2 font-sans font-semibold">{currentInv.date}</strong>
              </div>
            </div>

            {/* Strategic Details panel */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block mb-1">Functional Class Role</span>
                <span className="text-xs font-bold text-gray-950 font-sans block bg-[#ff3b4e]/5 text-[#ff3b4e] py-1.5 px-3 rounded-lg shadow-2xs">
                  {currentInv.type}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block mb-1.5">Strategic Impact & Synergy</span>
                <p className="text-xs text-gray-650 leading-relaxed bg-gray-50/50 p-3.5 rounded-xl font-medium shadow-2xs">
                  {currentInv.impact}
                </p>
              </div>

              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block mb-1.5">Co-Founders of Record</span>
                <div className="flex flex-wrap gap-1">
                  {selectedData.founders.map((name, i) => (
                    <span key={i} className="bg-white px-2.5 py-1 rounded text-[11px] text-gray-800 font-medium shadow-3xs">
                      👤 {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between text-xs mt-6 select-none">
            <span className="text-gray-400 font-medium">Enterprise Traversal Tools</span>
            <button 
              onClick={() => alert(`Raw CSV Capital Linkage data for "${selectedData.startupName}" downloaded to local buffer.`)}
              className="px-3.5 py-1.5 bg-gray-950 hover:bg-gray-800 text-white font-bold text-[10px] uppercase rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              Export CSV Node →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
