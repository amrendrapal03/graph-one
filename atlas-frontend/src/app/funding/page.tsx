'use client';

import React, { useState, useMemo } from 'react';
import { 
  DollarSign, 
  Search, 
  TrendingUp, 
  Award, 
  Building2, 
  Activity, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  CornerDownRight, 
  Info,
  SlidersHorizontal,
  Coins,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Brain,
  Cpu,
  HelpCircle,
  RefreshCw
} from 'lucide-react';

// ============================================================================
// 1. CORE TYPES & INTERFACES
// ============================================================================

export interface Startup {
  id: string;
  name: string;
  logo: string;
  website: string;
  description: string;
  headquarters: string;
  foundingYear: number;
  employeeCount: number;
  fundingRaised: number; // in Millions USD
  valuation: number;     // in Millions USD
  category: string;
  subcategory: string;
  fundingScore: number;
  growthScore: number;
  investorConfidence: 'High' | 'Medium' | 'Low';
  founders: string[];
  investors: string[];
  fundingHistory: FundingRound[];
  monitoredEndpoints?: number;
  coreTechStack?: string[];
  monthlyActiveUsers?: string;
  talentMigrationIndex?: string;
  revenueGrowthMetric?: string;
}

export interface Investor {
  id: string;
  name: string;
  fund: string;
  focus: string[];
  portfolioSize: number;
  totalInvestments: string; // e.g., "$18.5B"
  activeDeals: number;
  recentInvestments: string[];
  website: string;
  logo: string;
}

export interface FundingRound {
  stage: string;
  amount: number; // in Millions USD
  date: string;
  leadInvestors: string[];
}

export interface LiveFundingFeedItem {
  id: string;
  company: string;
  category: string;
  amount: number;
  stage: string;
  date: string;
  leadInvestor: string;
  timestamp: string;
}

export interface MarketMetrics {
  fundedThisWeek: string;
  newFundingRounds: number;
  newInvestors: number;
  newStartupsAdded: number;
  totalFundingTracked: string;
}

// ============================================================================
// 2. EMBEDDED HIGH-VELOCITY SEED DATA
// ============================================================================

const MARKET_METRICS: MarketMetrics = {
  fundedThisWeek: "$2.1B",
  newFundingRounds: 125,
  newInvestors: 34,
  newStartupsAdded: 500,
  totalFundingTracked: "$500B+"
};

const STARTUPS: Startup[] = [
  {
    id: "openai",
    name: "OpenAI",
    logo: "🤖",
    website: "https://openai.com",
    description: "Building safe and beneficial AGI for everyone. Creators of ChatGPT, GPT-4o, and Sora.",
    headquarters: "San Francisco, CA",
    foundingYear: 2015,
    employeeCount: 4500,
    fundingRaised: 18000.0,
    valuation: 157000.0,
    category: "Generative AI",
    subcategory: "AI Research",
    fundingScore: 98,
    growthScore: 96,
    investorConfidence: "High",
    founders: ["sam-altman"],
    investors: ["Microsoft", "Thrive Capital", "Khosla Ventures", "Sequoia Capital"],
    fundingHistory: [
      { stage: "Venture Round", amount: 6600, date: "Oct 2024", leadInvestors: ["Thrive Capital"] },
      { stage: "Secondary Market", amount: 300, date: "Jan 2024", leadInvestors: ["VC Syndicate"] },
      { stage: "Debt Financing", amount: 10000, date: "Jan 2023", leadInvestors: ["Microsoft"] }
    ],
    monitoredEndpoints: 14205,
    coreTechStack: ["PyTorch", "Kubernetes", "Redis Cluster", "Triton Engine"],
    monthlyActiveUsers: "180M active users",
    talentMigrationIndex: "+14.3% net inflow (SFO)",
    revenueGrowthMetric: "ARR $3.2B (+110% YoY)"
  },
  {
    id: "anthropic",
    name: "Anthropic",
    logo: "🌸",
    website: "https://www.anthropic.com",
    description: "AI systems that are helpful, honest, and harmless. Core developers of the Claude family of LLMs.",
    headquarters: "San Francisco, CA",
    foundingYear: 2021,
    employeeCount: 1300,
    fundingRaised: 7300.0,
    valuation: 40000.0,
    category: "Generative AI",
    subcategory: "AI Assistant",
    fundingScore: 96,
    growthScore: 94,
    investorConfidence: "High",
    founders: ["dario-amodei"],
    investors: ["Google", "Amazon", "Spark Capital", "Menlo Ventures"],
    fundingHistory: [
      { stage: "Series E", amount: 3500, date: "Mar 2026", leadInvestors: ["Amazon"] },
      { stage: "Series D", amount: 2000, date: "Sep 2024", leadInvestors: ["Google"] }
    ],
    monitoredEndpoints: 8940,
    coreTechStack: ["JAX Framework", "TPU Host", "Rust core"],
    monthlyActiveUsers: "25M active users",
    talentMigrationIndex: "+11.8% premium inflow",
    revenueGrowthMetric: "ARR $1.4B (+150% YoY)"
  },
  {
    id: "perplexity",
    name: "Perplexity",
    logo: "🔍",
    website: "https://www.perplexity.ai",
    description: "Answering anything with real-time information. A conversational search engine offering direct answers.",
    headquarters: "San Francisco, CA",
    foundingYear: 2022,
    employeeCount: 250,
    fundingRaised: 1000.0,
    valuation: 8000.0,
    category: "AI Search",
    subcategory: "Search Engine",
    fundingScore: 94,
    growthScore: 92,
    investorConfidence: "High",
    founders: ["aravind-srinivas"],
    investors: ["Jeff Bezos", "NVIDIA", "NEA", "Bessemer Venture Partners"],
    fundingHistory: [
      { stage: "Series D", amount: 500, date: "Apr 2026", leadInvestors: ["NEA"] },
      { stage: "Series C", amount: 250, date: "Jan 2025", leadInvestors: ["Bessemer"] }
    ],
    monitoredEndpoints: 4120,
    coreTechStack: ["PostgreSQL", "FastAPI", "React TS"],
    monthlyActiveUsers: "15M searchers",
    talentMigrationIndex: "+18.2% from Google search",
    revenueGrowthMetric: "ARR $45M (+210% YoY)"
  },
  {
    id: "cursor",
    name: "Cursor",
    logo: "💻",
    website: "https://cursor.com",
    description: "The AI code editor built to make write and debug code seamlessly.",
    headquarters: "San Francisco, CA",
    foundingYear: 2022,
    employeeCount: 100,
    fundingRaised: 105.0,
    valuation: 1200.0,
    category: "AI Coding",
    subcategory: "Code Editor",
    fundingScore: 92,
    growthScore: 95,
    investorConfidence: "High",
    founders: ["michael-truell"],
    investors: ["a16z", "Stripe", "OpenAI Startup Fund"],
    fundingHistory: [
      { stage: "Series B", amount: 100, date: "Sep 2024", leadInvestors: ["a16z"] }
    ],
    monitoredEndpoints: 1050,
    coreTechStack: ["TypeScript", "Electron SDK", "Rust compiler", "Postgres"],
    monthlyActiveUsers: "1.2M developers",
    talentMigrationIndex: "+32.1% IDE market share",
    revenueGrowthMetric: "ARR $15M (+400% YoY)"
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    logo: "🔊",
    website: "https://elevenlabs.io",
    description: "AI voice technology offering advanced text-to-speech and voice cloning.",
    headquarters: "New York, NY",
    foundingYear: 2022,
    employeeCount: 180,
    fundingRaised: 180.0,
    valuation: 1100.0,
    category: "Voice AI",
    subcategory: "Speech Synthesis",
    fundingScore: 91,
    growthScore: 89,
    investorConfidence: "High",
    founders: ["piotr-dabkowski", "mati-staniszewski"],
    investors: ["Andreessen Horowitz", "Sequoia Capital", "SV Angel"],
    fundingHistory: [
      { stage: "Series B", amount: 80, date: "Jan 2024", leadInvestors: ["Andreessen Horowitz"] }
    ],
    monitoredEndpoints: 2300,
    coreTechStack: ["PyTorch Core", "FastAPI web", "WebSockets"],
    monthlyActiveUsers: "8M active voices",
    talentMigrationIndex: "+8.9% voice market cap",
    revenueGrowthMetric: "ARR $32M (+180% YoY)"
  }
];

const INVESTORS: Investor[] = [
  {
    id: "sequoia",
    name: "Sequoia Capital",
    fund: "Sequoia Core Fund",
    focus: ["Generative AI", "AI Infrastructure", "SaaS", "Enterprise Tech"],
    portfolioSize: 320,
    totalInvestments: "$18.5B",
    activeDeals: 42,
    recentInvestments: ["OpenAI", "xAI", "ElevenLabs", "Harvey", "Stripe"],
    website: "https://www.sequoiacap.com",
    logo: "🌲"
  },
  {
    id: "a16z",
    name: "a16z",
    fund: "Andreessen Horowitz AI Fund",
    focus: ["Generative AI", "AI Agents", "Bio AI", "Crypto"],
    portfolioSize: 450,
    totalInvestments: "$24.2B",
    activeDeals: 58,
    recentInvestments: ["Perplexity", "Cursor", "ElevenLabs", "Mistral AI"],
    website: "https://a16z.com",
    logo: "🍊"
  },
  {
    id: "lightspeed",
    name: "Lightspeed",
    fund: "Lightspeed Venture Partners",
    focus: ["AI DevTools", "Enterprise SaaS", "Foundation Models"],
    portfolioSize: 280,
    totalInvestments: "$14.1B",
    activeDeals: 31,
    recentInvestments: ["Mistral AI", "Anthropic", "Poolside AI"],
    website: "https://lsvp.com",
    logo: "⚡"
  },
  {
    id: "ycombinator",
    name: "Y Combinator",
    fund: "YC W26",
    focus: ["Early Stage AI", "AI Agents", "Automated Workflows"],
    portfolioSize: 4000,
    totalInvestments: "$8.9B",
    activeDeals: 215,
    recentInvestments: ["Glean", "Klu", "PromptLayer"],
    website: "https://www.ycombinator.com",
    logo: "🍊"
  },
  {
    id: "accel",
    name: "Accel",
    fund: "Accel Growth Fund VI",
    focus: ["Enterprise SaaS", "Cybersecurity", "AI Workflows"],
    portfolioSize: 290,
    totalInvestments: "$12.8B",
    activeDeals: 28,
    recentInvestments: ["Scale AI", "Synthesia"],
    website: "https://www.accel.com",
    logo: "🟢"
  },
  {
    id: "founders-fund",
    name: "Founders Fund",
    fund: "Founders Fund VIII",
    focus: ["Defense Tech", "Aerospace", "Frontier Science"],
    portfolioSize: 180,
    totalInvestments: "$11.2B",
    activeDeals: 22,
    recentInvestments: ["SpaceX", "Palantir", "Cognition Labs"],
    website: "https://www.foundersfund.com",
    logo: "🛡️"
  }
];

const LIVE_FUNDING_FEED: LiveFundingFeedItem[] = [
  {
    id: "feed-coreweave",
    company: "CoreWeave",
    category: "AI Infrastructure",
    amount: 1100.0,
    stage: "Series C",
    date: "Jun 2026",
    leadInvestor: "Coatue Management",
    timestamp: "Just Now"
  },
  {
    id: "feed-scaleai",
    company: "Scale AI",
    category: "AI Infrastructure",
    amount: 1000.0,
    stage: "Series F",
    date: "Jun 2026",
    leadInvestor: "Accel",
    timestamp: "45 mins ago"
  },
  {
    id: "feed-ssi",
    company: "Safe Superintelligence",
    category: "Generative AI",
    amount: 1000.0,
    stage: "Series A",
    date: "Jun 2026",
    leadInvestor: "Sequoia Capital",
    timestamp: "Just Now"
  },
  {
    id: "feed-poolside",
    company: "Poolside AI",
    category: "AI Coding",
    amount: 500.0,
    stage: "Series B",
    date: "Jun 2026",
    leadInvestor: "BC Partners",
    timestamp: "2 hours ago"
  }
];

// ============================================================================
// 3. PRIVATE HELPER COMPONENT: BRAND LOGOS
// ============================================================================

interface CompanyLogoProps {
  companyId?: string;
  companyName?: string;
  fallbackEmoji?: string;
}

function CompanyLogo({ companyId, companyName, fallbackEmoji }: CompanyLogoProps) {
  const key = (companyId || companyName || "").toLowerCase().trim().replace(/[\s\-_()]+/g, "");

  switch (key) {
    case "openai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
          <path d="M12 21.5C10.12 21.5 8.35 20.75 7.02 19.43L7.73 18.72C8.87 19.86 10.38 20.5 12 20.5C16.69 20.5 20.5 16.69 20.5 12C20.5 10.38 19.86 8.87 18.72 7.73L19.43 7.02C20.75 8.35 21.5 10.12 21.5 12C21.5 17.25 17.25 21.5 12 21.5Z" fill="currentColor" opacity="0.1" />
          <path d="M16.2 13.9c-.3-.2-.5-.1-.7.1-.6.7-1.5 1.2-2.5 1.2-1.3 0-2.4-.8-2.8-2l-.1-.3h4.6c.3 0 .6-.2.6-.5 0-.4-.3-.7-.6-.7h-4.7l.1-.3c.4-1.2 1.5-2 2.8-2 1 0 1.9.5 2.5 1.2.2.2.4.3.7.1.3-.2.3-.5.1-.7-.8-1-2.1-1.6-3.4-1.6-1.9 0-3.5 1.2-4.1 2.9l-.1.4H7.2c-.3 0-.5.2-.5.5s.2.5.5.5h4.4l.1.4c.6 1.7 2.2 2.9 4.1 2.9 1.3 0 2.6-.6 3.4-1.6.2-.2.2-.5-.1-.7z" fill="currentColor" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case "anthropic":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.68 15h-3.36l-.92 2.5H7.54l3.96-10.5h1l3.96 10.5h-1.86l-.92-2.5zm-1.68-4.57L10.87 15h2.26L12 12.43z" />
        </svg>
      );
    case "perplexity":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-full h-full">
          <circle cx="12" cy="12" r="10" strokeWidth="1.5" stroke="currentColor" strokeDasharray="3 3" className="text-gray-200" />
          <path d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M6.34 18.36L17.66 7.04" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case "cursor":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M4 2v14.5l4-4 3 6 2.5-1.25-3-6 5.5-.25L4 2z" />
        </svg>
      );
    case "elevenlabs":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <rect x="6.5" y="4" width="3.5" height="16" rx="1.75" transform="rotate(-15 8.25 12)" />
          <rect x="14" y="4" width="3.5" height="16" rx="1.75" transform="rotate(-15 15.75 12)" />
        </svg>
      );
    default:
      const letter = companyName ? companyName.charAt(0).toUpperCase() : (companyId ? companyId.charAt(0).toUpperCase() : "?");
      return (
        <div className="flex items-center justify-center w-full h-full rounded-xl bg-gradient-to-tr from-rose-500/10 to-amber-500/5 border border-rose-500/10 text-rose-500 text-xs font-black select-none">
          {letter || fallbackEmoji}
        </div>
      );
  }
}

// ============================================================================
// 4. MAIN LAYOUT AND COMPONENT CORE
// ============================================================================

export default function FundingPage() {
  const [investorsState] = useState<Investor[]>(INVESTORS);
  const [startupsState] = useState<Startup[]>(STARTUPS);
  const [marketMetricsState] = useState(MARKET_METRICS);

  // Search, filtration states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFocus, setSelectedFocus] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All');
  const [selectedInvestorId, setSelectedInvestorId] = useState<string | null>('sequoia');

  // Specs Calculator State
  const [simValuation, setSimValuation] = useState<number>(500);
  const [simPctRound, setSimPctRound] = useState<number>(15);
  const [simLeadShare, setSimLeadShare] = useState<number>(40);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  // AI Allocator Engine States
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiSimulationVer, setAiSimulationVer] = useState(0);
  const [showAiReasoning, setShowAiReasoning] = useState(false);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);

  // GraphOne Pipeline Engine States
  const [isGraphOneSimulating, setIsGraphOneSimulating] = useState(false);
  const [graphOneSimCycle, setGraphOneSimCycle] = useState(0);
  const [showGraphOneThesis, setShowGraphOneThesis] = useState(false);

  // Trigger Handlers
  const handleAiSimulation = () => {
    setIsAiAnalyzing(true);
    setTimeout(() => {
      setIsAiAnalyzing(false);
      setAiSimulationVer((prev) => (prev + 1) % 3);
    }, 1300);
  };

  const handleGraphOneSimulation = () => {
    setIsGraphOneSimulating(true);
    setTimeout(() => {
      setIsGraphOneSimulating(false);
      setGraphOneSimCycle((prev) => (prev + 1) % 3);
    }, 1200);
  };

  // Static constant structures for simulation mapping
  const aiSectorsData = [
    { id: 'infra', name: 'AI Infrastructure', scores: [94, 97, 95], reasoning: 'Surging demand for multi-cluster configuration files and high-density computing rails.' },
    { id: 'agents', name: 'Enterprise Agents', scores: [89, 93, 91], reasoning: 'Autonomous strategic workflows, dev tools, and enterprise automation hubs.' },
    { id: 'cyber', name: 'Cybersecurity', scores: [86, 84, 88], reasoning: 'AI threat monitoring systems and real-time ledger access verification networks.' },
    { id: 'fintech', name: 'FinTech Automation', scores: [81, 85, 83], reasoning: 'Autonomous accounting channels, reconciliation protocols, and high ARR assets.' }
  ];

  const aiInsightsData = [
    "Funding speed for modern AI Agent startups increased 37% from last week's recorded transactions.",
    "Hardware deployment and specialized cloud nodes currently capture up to 48% of active pools.",
    "Early Series capital shifts heavily towards vertically focused software executors with strong retention indexes."
  ];

  const aiEngineMetrics = [
    { label: "Startups Analyzed", values: ["4,184", "4,302", "4,245"] },
    { label: "Capital Signals Tracked", values: ["12,490", "13,105", "12,850"] },
    { label: "Market Momentum Score", values: ["92.4", "94.8", "93.1"] },
    { label: "Risk Exposure Index", values: ["18%", "14%", "16%"] }
  ];

  // Filters computed lists
  const allFocusAreas = useMemo(() => {
    const set = new Set<string>();
    investorsState.forEach(inv => inv.focus?.forEach(f => set.add(f)));
    return ['All', ...Array.from(set)];
  }, [investorsState]);

  const filteredInvestors = useMemo(() => {
    return investorsState.filter(inv => {
      const matchesSearch = inv.name.toLowerCase().includes(searchQuery.toLowerCase()) || inv.fund.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFocus = selectedFocus === 'All' || inv.focus.includes(selectedFocus);
      const numericVal = parseFloat(inv.totalInvestments.replace(/[^0-9.]/g, ''));
      const matchesTier = selectedTier === 'All' ||
        (selectedTier === 'tier-1' && numericVal >= 10) ||
        (selectedTier === 'tier-2' && numericVal >= 5 && numericVal < 10) ||
        (selectedTier === 'tier-3' && numericVal < 5);
      return matchesSearch && matchesFocus && matchesTier;
    });
  }, [investorsState, searchQuery, selectedFocus, selectedTier]);

  const activeInvestor = useMemo(() => {
    return investorsState.find(inv => inv.id === selectedInvestorId) || investorsState[0];
  }, [investorsState, selectedInvestorId]);

  const backedStartups = useMemo(() => {
    if (!activeInvestor) return [];
    return startupsState.filter(start => 
      start.investors.some(invName => 
        invName.toLowerCase().indexOf(activeInvestor.name.toLowerCase()) !== -1 ||
        activeInvestor.name.toLowerCase().indexOf(invName.toLowerCase()) !== -1
      )
    );
  }, [startupsState, activeInvestor]);

  // Execute Speculating Formula
  const runSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInvestor) return;

    const roundTotal = (simValuation * (simPctRound / 100));
    const proposedLeadCheck = (roundTotal * (simLeadShare / 100));
    const proposedEquityRetained = (simPctRound * (simLeadShare / 100));
    const fundCapitalMaxStr = activeInvestor.totalInvestments.replace(/[^0-9.]/g, '');
    const fundCapitalMax = parseFloat(fundCapitalMaxStr) * 1000; 
    const ratioDepleted = (proposedLeadCheck / fundCapitalMax) * 100;

    let commentary = '';
    if (activeInvestor.totalInvestments.includes('B') && parseFloat(fundCapitalMaxStr) > 15) {
      commentary = `${activeInvestor.name} holds major capital reserves. A check size of $${proposedLeadCheck.toFixed(1)}M fits comfortably within single deal threshold parameters with low dilution risks.`;
    } else if (proposedLeadCheck > 150) {
      commentary = `Notice: A $${proposedLeadCheck.toFixed(1)}M check represents high resource load for ${activeInvestor.name}. Co-syndications are highly recommended to balance liquidity structures.`;
    } else {
      commentary = `${activeInvestor.name} typically backs strategic digital sprinters. This $${proposedLeadCheck.toFixed(1)}M commitment lines up beautifully with their early cycle deployment velocities.`;
    }

    setSimulationResult({
      roundTotal: roundTotal.toFixed(1),
      leadCheck: proposedLeadCheck.toFixed(1),
      equityOwnership: proposedEquityRetained.toFixed(2),
      depletionIndex: ratioDepleted.toFixed(3),
      commentary
    });
  };

  React.useEffect(() => {
    if (activeInvestor) {
      runSimulation({ preventDefault: () => {} } as React.FormEvent);
    }
  }, [activeInvestor, simValuation, simPctRound, simLeadShare]);

  return (
    <div id="funding-platform-page-container" className="w-full space-y-8 animate-[fadeIn_0.2s_ease-out] p-4 md:p-6 lg:p-8 text-left bg-[#fafafa]">
      
      {/* SECTION 1: Page Header */}
      <div className="border-b border-gray-150 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-950 tracking-tight leading-none font-sans">Investors Deployed Funding & Allocation</h1>
            <p className="text-xs text-gray-500 mt-1.5">Sovereign commitment logs, target check simulations, and detailed dealflow portfolios across high-intelligence hubs.</p>
          </div>
          <div className="flex items-center gap-2 self-start py-1 px-3.5 bg-[#ff3b4e]/5 text-[#ff3b4e] rounded-full border border-[#ff3b4e]/10 text-xs font-semibold">
            <Activity className="w-4.5 h-4.5 animate-pulse" />
            <span>Tracked: {marketMetricsState.totalFundingTracked} Total Deployed</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: Key Capital Deployed Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ff3b4e]/5 text-[#ff3b4e] flex items-center justify-center font-bold">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Capital Logged</span>
            <strong className="text-lg text-gray-950 block">{marketMetricsState.totalFundingTracked}</strong>
            <span className="text-[10px] text-emerald-600 font-medium">Sovereign & Syndicates</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/5 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Deployed This Week</span>
            <strong className="text-lg text-gray-950 block">{marketMetricsState.fundedThisWeek}</strong>
            <span className="text-[10px] text-emerald-600 font-medium">+15.3% Volume Speed</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/5 text-indigo-600 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Active Capital Pools</span>
            <strong className="text-lg text-gray-950 block">{investorsState.length} Venture Firms</strong>
            <span className="text-[10px] text-gray-500 font-medium font-semibold">Over 4,000+ Startups</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/5 text-amber-600 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Mean Committed Capital</span>
            <strong className="text-lg text-gray-950 block">$11.45 Billion</strong>
            <span className="text-[10px] text-indigo-600 font-medium font-semibold">Super-Seed to Giant</span>
          </div>
        </div>
      </div>

      {/* SECTION 3: Visual Progress Allocations & Search Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column blocks */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* AI ALLOCATOR CARD */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-50">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">AI Capital Allocation Engine</h3>
                  <span className="flex items-center gap-1 bg-[#ff3b4e]/10 text-[#ff3b4e] text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                    <Brain className="w-3 h-3 animate-pulse" /> ENGINE ACTIVE
                  </span>
                </div>
                <p className="text-xs text-gray-500">Real-time neural indexing of active seed sheets, private ledgers, and deployment velocity.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">Recommended Capital Deployment Today</span>
                {isAiAnalyzing && (
                  <span className="text-[11px] text-[#ff3b4e] font-semibold animate-pulse flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Simulating weights...
                  </span>
                )}
              </div>

              <div className="space-y-3.5">
                {aiSectorsData.map((sec) => {
                  const score = sec.scores[aiSimulationVer];
                  const isHovered = hoveredSector === sec.id;
                  return (
                    <div 
                      key={sec.id}
                      onMouseEnter={() => setHoveredSector(sec.id)}
                      onMouseLeave={() => setHoveredSector(null)}
                      className={`p-3 rounded-xl transition-all border ${
                        isHovered 
                          ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/20' 
                          : 'bg-gray-50 border-transparent'
                      }`}
                    >
                      <div className="flex justify-between items-center text-xs mb-1.5 font-semibold">
                        <span className="text-gray-950 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-gray-400" />
                          {sec.name}
                        </span>
                        <span className="text-[#ff3b4e] text-xs font-bold font-mono">
                          {isAiAnalyzing ? '---%' : `${score}%`}
                        </span>
                      </div>

                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#ff3b4e] transition-all duration-750 ease-out"
                          style={{ width: isAiAnalyzing ? '0%' : `${score}%` }}
                        ></div>
                      </div>

                      <div className={`mt-2 text-[11px] text-gray-600 border-t border-gray-100 pt-1.5 transition-all duration-300 ${
                        isHovered ? 'block opacity-100' : 'hidden opacity-0'
                      }`}>
                        <div className="flex items-start gap-1.5 pt-1">
                          <Info className="w-4 h-4 text-[#ff3b4e] shrink-0 mt-0.5" />
                          <p>{sec.reasoning}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-150 rounded-xl">
              <span className="text-[9px] text-[#ff3b4e] font-extrabold uppercase tracking-widest block">Neural Forecast Insight</span>
              <p className="text-xs text-gray-700 font-semibold mt-1">
                {isAiAnalyzing ? "Re-indexing market transaction pipelines..." : `"${aiInsightsData[aiSimulationVer]}"`}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50/50 p-3 rounded-xl border border-gray-100">
              {aiEngineMetrics.map((met, idx) => (
                <div key={idx} className="text-left">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">{met.label}</span>
                  <strong className="text-sm text-gray-950 font-bold block mt-0.5">{isAiAnalyzing ? "..." : met.values[aiSimulationVer]}</strong>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAiSimulation}
                disabled={isAiAnalyzing}
                className="flex-1 py-2 bg-gray-900 hover:bg-gray-950 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isAiAnalyzing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : "🛠️ Run Allocation Speculation"}
              </button>
              <button
                onClick={() => setShowAiReasoning(!showAiReasoning)}
                className="py-2 px-4 rounded-xl text-xs font-bold border border-gray-200 hover:bg-gray-50 text-gray-700 transition"
              >
                {showAiReasoning ? "Hide Matrix" : "View System Matrix"}
              </button>
            </div>

            {showAiReasoning && (
              <div className="p-4 bg-amber-50/20 border border-amber-500/10 rounded-xl text-xs text-gray-700 space-y-2 animate-[fadeIn_0.15s_ease-out]">
                <h4 className="font-bold text-gray-905 flex items-center gap-1">🔍 Intelligence Metric Summary</h4>
                <p className="leading-relaxed">Allocation values reflect automated computation indexes checking private equity syndicate transactions and talent migration outflows.</p>
              </div>
            )}
          </div>

          {/* ACTIVE TRUST POOLS */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-50">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Active Venture Fund Pools</h3>
                <p className="text-xs text-gray-400 mt-0.5">Comparing active assets under management logged inside sovereign pools.</p>
              </div>
              <span className="text-[9px] text-[#ff3b4e] font-bold bg-[#ff3b4e]/5 px-2 py-0.5 rounded-full uppercase tracking-wider">AUM Weights</span>
            </div>

            <div className="space-y-3.5">
              {investorsState.slice(0, 5).map((item) => {
                const valueNum = parseFloat(item.totalInvestments.replace(/[^0-9.]/g, ''));
                const percentShare = (valueNum / 27.0) * 100;
                const isSelected = item.id === selectedInvestorId;

                return (
                  <div 
                    key={item.id}
                    onClick={() => setSelectedInvestorId(item.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/30' : 'bg-gray-50 hover:bg-gray-100/50 border-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 flex items-center justify-center shrink-0">
                          <CompanyLogo companyId={item.id} companyName={item.name} fallbackEmoji={item.logo} />
                        </div>
                        <strong className="text-gray-900 font-bold">{item.name}</strong>
                        <span className="text-[10px] text-gray-400">({item.fund})</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-bold">
                        <span className="text-[#ff3b4e]">{item.totalInvestments}</span>
                        <span className="text-gray-400 text-[10px] font-normal">deployed</span>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${isSelected ? 'bg-[#ff3b4e]' : 'bg-gray-900'}`}
                        style={{ width: `${percentShare}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ALLOCATORS DIRECTORY LIST */}
          <div className="space-y-4 py-3">
            <div>
              <h3 className="text-sm font-bold text-gray-950 uppercase tracking-wider">Capital Allocators Directory</h3>
              <p className="text-xs text-gray-500">Search and audit live check flows for venture pools.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-0 top-3" />
                <input
                  type="text"
                  placeholder="Filter key institutions by name or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-6 pr-4 py-2.5 text-xs bg-transparent border-b border-gray-200 focus:outline-hidden focus:border-[#ff3b4e] transition-all"
                />
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={selectedFocus}
                  onChange={(e) => setSelectedFocus(e.target.value)}
                  className="text-xs font-semibold text-gray-700 bg-transparent border-b border-gray-200 py-2.5 cursor-pointer focus:outline-hidden"
                >
                  <option value="All">All Sectors</option>
                  {allFocusAreas.filter(f => f !== 'All').map(focus => (
                    <option key={focus} value={focus}>{focus}</option>
                  ))}
                </select>

                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="text-xs font-semibold text-gray-700 bg-transparent border-b border-gray-200 py-2.5 cursor-pointer focus:outline-hidden"
                >
                  <option value="All">All Tiers</option>
                  <option value="tier-1">Sovereign (&gt;$10B)</option>
                  <option value="tier-2">Growth ($5B-$10B)</option>
                  <option value="tier-3">Early/Seed (&lt;$5B)</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-gray-100 max-h-[300px] overflow-y-auto pr-1">
              {filteredInvestors.map(inv => {
                const isSelected = inv.id === selectedInvestorId;
                return (
                  <div 
                    key={inv.id}
                    onClick={() => setSelectedInvestorId(inv.id)}
                    className={`py-3 px-2 flex items-center justify-between gap-3 cursor-pointer rounded-lg transition-all ${
                      isSelected ? 'bg-[#ff3b4e]/5' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-white border border-gray-100 rounded flex items-center justify-center shrink-0 overflow-hidden">
                        <CompanyLogo companyId={inv.id} companyName={inv.name} fallbackEmoji={inv.logo} />
                      </div>
                      <div>
                        <strong className={`text-xs font-semibold block ${isSelected ? 'text-[#ff3b4e]' : 'text-gray-900'}`}>{inv.name}</strong>
                        <span className="text-[10px] text-gray-400 font-medium">{inv.fund}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-right">
                      <div>
                        <strong className="text-xs font-mono font-bold text-gray-950 block">{inv.totalInvestments}</strong>
                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Pool Capacity</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-[#ff3b4e]' : 'text-gray-300'}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column blocks */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* GRAPHONE INTEL ENGINE PANEL */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="border-b border-gray-50 pb-3">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">GraphOne Intelligence Engine</h3>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff3b4e] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff3b4e]"></span>
                </span>
              </div>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">Continuous neural forecast mapping pipeline indexes and transaction velocity scales.</p>
            </div>

            <div className="p-4 bg-gray-50/70 border border-gray-100 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-[#ff3b4e] font-extrabold uppercase tracking-widest">★ Heavy Weight Signal</span>
                <span className="text-[9px] text-gray-400 font-mono font-bold">Live Weight</span>
              </div>

              <div className="flex items-center justify-between gap-4 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">Target Domain</span>
                  <strong className="text-md text-gray-900 block leading-none">Compute Fabric / Infrastructure</strong>
                  <span className="text-xs text-emerald-600 block font-bold mt-1">Velocity Score: Strong Momentum</span>
                </div>

                <div className="relative w-16 h-16 flex items-center justify-center bg-[#ff3b4e]/5 rounded-full border border-[#ff3b4e]/10">
                  <div className="text-center">
                    <span className="text-md font-bold text-gray-900 font-display block leading-none">94%</span>
                    <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest leading-none block mt-0.5">Conf</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">AI Sector Capital Target Shifts</span>
              <div className="space-y-2.5">
                {[
                  { name: "AI Infrastructure", shift: 42, color: "bg-[#ff3b4e]" },
                  { name: "Enterprise Agents", shift: 37, color: "bg-[#ff3b4e]/85" },
                  { name: "Cybersecurity", shift: 29, color: "bg-gray-800" },
                  { name: "Computer Robotics", shift: 24, color: "bg-gray-600" }
                ].map((item, idx) => {
                  const dynamicShift = isGraphOneSimulating ? 0 : item.shift + (graphOneSimCycle === 1 ? 4 : graphOneSimCycle === 2 ? -2 : 0);
                  const barWidth = isGraphOneSimulating ? 0 : Math.min(100, item.shift * 2 + 10);
                  return (
                    <div key={idx} className="space-y-1 text-left">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-900 font-bold">{item.name}</span>
                        <strong className="text-[#ff3b4e] font-mono text-xs">↗ +{dynamicShift}%</strong>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} transition-all duration-700`} style={{ width: `${barWidth}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl leading-relaxed text-xs font-semibold text-gray-700">
              {isGraphOneSimulating ? (
                <span className="text-gray-400 animate-pulse block">Analyzing deal structures...</span>
              ) : (
                `Detected heavy weight accumulation inside Infrastructure domains due to sovereign computing scales globally. System confidence peaks at 94%.`
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleGraphOneSimulation}
                disabled={isGraphOneSimulating}
                className="flex-1 py-2 bg-gray-900 hover:bg-gray-950 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-gray-400"
              >
                {isGraphOneSimulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : "⚙️ Run Sector Signal Simulation"}
              </button>
              <button
                onClick={() => setShowGraphOneThesis(!showGraphOneThesis)}
                className="py-2 px-3 rounded-xl text-xs font-semibold border border-gray-200 hover:bg-gray-50 text-gray-700 transition"
              >
                {showGraphOneThesis ? "Hide Thesis" : "Generate Brief"}
              </button>
            </div>

            {showGraphOneThesis && (
              <div className="p-4 bg-red-50/20 border border-[#ff3b4e]/10 rounded-xl text-xs space-y-2 animate-[fadeIn_0.2s_ease-out]">
                <h4 className="font-bold text-gray-900">🛡️ Sovereign Strategy Thesis Brief</h4>
                <p className="text-gray-650 leading-relaxed font-semibold">Continuous compute scaling demands represent heavy primary layer anchor commitments. Early allocation is recommended with low depletion volatility ratings.</p>
              </div>
            )}
          </div>

          {/* ACTIVE INVESTOR LANDING HUB */}
          {activeInvestor && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="pb-3 border-b border-gray-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-150 overflow-hidden shrink-0">
                    <CompanyLogo companyId={activeInvestor.id} companyName={activeInvestor.name} fallbackEmoji={activeInvestor.logo} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-950 leading-tight block">{activeInvestor.name}</h3>
                    <p className="text-[10px] text-gray-400 font-bold mt-0.5">{activeInvestor.fund}</p>
                  </div>
                </div>

                <div className="text-right">
                  <strong className="text-sm text-[#ff3b4e] block">{activeInvestor.totalInvestments}</strong>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Deployed Pool</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Core Strategy Spheres</span>
                <div className="flex flex-wrap gap-1">
                  {activeInvestor.focus.map((f, i) => (
                    <span key={i} className="text-[10px] font-bold text-[#ff3b4e] bg-[#ff3b4e]/5 px-2 py-0.5 rounded-md border border-[#ff3b4e]/10">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pb-1">
                <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Deals Count</span>
                  <strong className="text-xs text-gray-900 block font-bold mt-1">{activeInvestor.portfolioSize} Deals</strong>
                </div>
                <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Active Rounds</span>
                  <strong className="text-xs text-emerald-600 block font-bold mt-1">{activeInvestor.activeDeals} Deals</strong>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">System Verified Holdings ({backedStartups.length})</span>
                <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                  {backedStartups.map(c => (
                    <div key={c.id} className="p-2.5 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-white border border-gray-100 rounded flex items-center justify-center shrink-0 overflow-hidden">
                          <CompanyLogo companyId={c.id} companyName={c.name} fallbackEmoji={c.logo} />
                        </div>
                        <div>
                          <strong className="text-gray-900 font-bold block">{c.name}</strong>
                          <span className="text-[10px] text-[#ff3b4e] block">{c.category}</span>
                        </div>
                      </div>
                      <div className="text-right font-bold">
                        <span className="text-gray-900 block">${c.valuation >= 1000 ? `${(c.valuation/1000).toFixed(1)}B` : `${c.valuation}M`}</span>
                        <span className="text-[10px] text-gray-400 block">${c.fundingRaised}M raised</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <a 
                href={activeInvestor.website}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center py-2 bg-gray-900 hover:bg-gray-950 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
              >
                Launch Venture Relations Desk <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* CHECK SIZE SPECULATOR FORM */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
              <span className="text-xl">🔮</span>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Capital Check Speculator</h3>
                <p className="text-[11px] text-gray-400 leading-none">Simulate target round depletion metrics.</p>
              </div>
            </div>

            <form onSubmit={runSimulation} className="space-y-3.5 text-xs text-left">
              <div className="space-y-1">
                <label className="font-bold text-gray-700">Target Entity Valuation: <span className="text-[#ff3b4e]">${simValuation}M USD</span></label>
                <input 
                  type="range" 
                  min="5" 
                  max="10000" 
                  step="5"
                  value={simValuation}
                  onChange={(e) => setSimValuation(Number(e.target.value))}
                  className="w-full accent-[#ff3b4e] bg-gray-250 h-1 rounded-lg outline-hidden cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700">Round Allocation Dilution: <span className="text-[#ff3b4e]">{simPctRound}% sold</span></label>
                <input 
                  type="range" 
                  min="5" 
                  max="40" 
                  step="1"
                  value={simPctRound}
                  onChange={(e) => setSimPctRound(Number(e.target.value))}
                  className="w-full accent-[#ff3b4e] bg-gray-250 h-1 rounded-lg outline-hidden cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700">Lead Syndicate Share: <span className="text-[#ff3b4e]">{simLeadShare}% check</span></label>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  step="5"
                  value={simLeadShare}
                  onChange={(e) => setSimLeadShare(Number(e.target.value))}
                  className="w-full accent-[#ff3b4e] bg-gray-250 h-1 rounded-lg outline-hidden cursor-pointer"
                />
              </div>
            </form>

            {simulationResult && (
              <div className="p-4 bg-gray-50 border border-gray-150 rounded-xl space-y-3">
                <div className="grid grid-cols-2 gap-3 pb-2.5 border-b border-gray-100 text-left">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block">Estimated Check Size</span>
                    <strong className="text-base text-gray-900 font-extrabold block mt-0.5">${simulationResult.leadCheck}M</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block font-bold">Target Equity Stake</span>
                    <strong className="text-base text-[#ff3b4e] font-extrabold block mt-0.5">{simulationResult.equityOwnership}%</strong>
                  </div>
                </div>

                <p className="text-[11px] text-gray-600 leading-relaxed font-semibold bg-white p-2.5 border border-gray-100 rounded-lg text-left flex items-start gap-1.5">
                  <Info className="w-5 h-5 text-[#ff3b4e] shrink-0 mt-0.5" />
                  <span>{simulationResult.commentary}</span>
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* SECTION 4: Live Funding LEDGER */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-gray-950 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-ping"></span>
            Live Funding & Rounds Commitments Feed
          </h3>
          <p className="text-xs text-gray-500 mt-1">Real-time ledger entries detailing microchecks, Series validations, and absolute lead checks.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-gray-500">
            <thead className="text-[10px] text-gray-400 uppercase tracking-widest font-bold bg-gray-50/50">
              <tr>
                <th className="px-4 py-3 rounded-l-lg border-b border-gray-100">Deal Target</th>
                <th className="px-4 py-3 border-b border-gray-100">Category</th>
                <th className="px-4 py-3 border-b border-gray-100">Round Stage</th>
                <th className="px-4 py-3 border-b border-gray-100">Check Size</th>
                <th className="px-4 py-3 border-b border-gray-100">Lead Venture Hub</th>
                <th className="px-4 py-3 rounded-r-lg border-b border-gray-100">Time-log</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {LIVE_FUNDING_FEED.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                    <span className="p-1 bg-gray-50 rounded-md">🏢</span>
                    {item.company}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-0.5 text-[10px] font-semibold text-gray-600 bg-gray-100 rounded-md">{item.category}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-indigo-600">{item.stage}</td>
                  <td className="px-4 py-3.5 font-bold text-gray-950">${item.amount >= 1000 ? `${(item.amount/1000).toFixed(2)}B` : `${item.amount}M`}</td>
                  <td className="px-4 py-3.5 font-medium text-gray-800">{item.leadInvestor}</td>
                  <td className="px-4 py-3.5 font-mono text-[10px] text-gray-400">{item.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3 bg-gray-50 rounded-xl border border-gray-150 flex items-center justify-between text-[11px] text-gray-500 font-mono">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 inline" /> SEC Audit Status: 200 OK / VERIFIED
          </span>
          <span>Ledger Node: DEPLOYED-INTELLIGENCE_POOL</span>
        </div>
      </div>

    </div>
  );
}
