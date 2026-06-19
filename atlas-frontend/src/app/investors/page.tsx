"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, Sliders, Play, Award, TrendingUp, AlertTriangle, ShieldCheck, 
  HelpCircle, Zap, Users, Compass, ChevronRight, FileText, BarChart4, 
  CheckCircle2, AlertOctagon, Activity, ZoomIn, ZoomOut, Maximize2, 
  Share2, Layers, User, DollarSign, ArrowUpRight, Percent, ArrowRightLeft, 
  PlusCircle, BarChart2, Upload, CheckCircle, RefreshCw, X 
} from 'lucide-react';

import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import Footer from '@/components/layout/Footer';
import { STARTUP_PRESETS, type StartupPreset } from './data';

// ==========================================
// INTERFACES
// ==========================================
interface CommandCenterProps {
  activeStartup: StartupPreset;
  onSelectStartup: (id: string) => void;
  allStartups: StartupPreset[];
}

interface IntelligenceEngineProps {
  activeStartup: StartupPreset;
  calculatedMetrics: {
    estimatedValuation: number;
    aiInvestmentScore: number;
    confidenceScore: number;
    riskLevel: string;
    expectedROI: string;
    successProbability: number;
  };
}

interface ThesisGeneratorProps {
  activeStartup: StartupPreset;
}

interface EcosystemMapProps {
  activeStartup: StartupPreset;
  allStartups: StartupPreset[];
}

interface CompsAnalysisProps {
  activeStartup: StartupPreset;
  allStartups: StartupPreset[];
}

interface SimulationLabProps {
  activeStartup: StartupPreset;
}

interface PredictiveAnalyticsProps {
  activeStartup: StartupPreset;
  calculatedMetrics: {
    estimatedValuation: number;
    aiInvestmentScore: number;
    confidenceScore: number;
    riskLevel: string;
    expectedROI: string;
    successProbability: number;
  };
}

interface DueDiligenceWorkspaceProps {
  activeStartup: StartupPreset;
}

interface DecisionCenterProps {
  activeStartup: StartupPreset;
  calculatedMetrics: {
    estimatedValuation: number;
    aiInvestmentScore: number;
    confidenceScore: number;
    riskLevel: string;
    expectedROI: string;
    successProbability: number;
  };
}

// ==========================================
// SUBCOMPONENTS (CONSOLIDATED & OPTIMIZED)
// ==========================================

function CommandCenter({ activeStartup, onSelectStartup, allStartups }: CommandCenterProps) {
  const [sentimentScore, setSentimentScore] = useState(82);
  const [tickerOffset, setTickerOffset] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerOffset((prev) => (prev + 1) % 100);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const marketAlerts = [
    { id: "a1", text: "Liquidity constraints easing in series-A ClimateTech; pre-money discount average below 15x ARR." },
    { id: "a2", text: "Talent inflow migration rate for deep LLM compilers reaches record high +45% wage escalation in SFO." },
    { id: "a3", text: "Secondary transaction pricing for top-tier defense robotics trades at 28x multiple premium." }
  ];

  const trendingSectors = [
    { name: "AI Systems", growth: "+42.4%", flow: "$4.1B", status: "Superheated" },
    { name: "ClimateTech", growth: "+18.8%", flow: "$2.3B", status: "Steady" },
    { name: "SpaceTech", growth: "+31.2%", flow: "$1.4B", status: "High Conviction" },
    { name: "FinTech SaaS", growth: "-5.2%", flow: "$980M", status: "Consolidating" },
    { name: "Bio-Computing", growth: "+29.4%", flow: "$1.2B", status: "Emerging" }
  ];

  return (
    <div id="ai-investment-command-center" className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sentiment Index */}
        <div className="bg-white p-6 rounded-3xl shadow-sm text-left lg:col-span-1 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg font-bold tracking-widest uppercase">
                VC Ledger Index
              </span>
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Overall Market Sentiment
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900 leading-none">{sentimentScore}</span>
                <span className="text-xs font-bold text-emerald-600">BULLISH / GREED</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mt-2 relative">
              <div 
                className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${sentimentScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              Sentiment index aggregated across 1,200 public & secondary sovereign ledger contracts. Enterprise multi-modal automation demand drives a sustained 80+ score.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-50 space-y-2 mt-4 lg:mt-0">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Market Intelligence Hub</span>
            <div className="flex flex-wrap gap-1.55">
              <button onClick={() => setSentimentScore(88)} className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-650 rounded-xl text-[10px] font-bold transition-all cursor-pointer">
                + Aggressive Buy
              </button>
              <button onClick={() => setSentimentScore(64)} className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-650 rounded-xl text-[10px] font-bold transition-all cursor-pointer">
                - Cool Off
              </button>
            </div>
          </div>
        </div>

        {/* Live Market Macro */}
        <div className="bg-white p-6 rounded-3xl shadow-sm lg:col-span-2 text-left relative overflow-hidden flex flex-col justify-between">
          <div className="absolute right-0 top-0 -mt-16 -mr-16 w-60 h-60 bg-blue-50/40 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Autonomous VC Engine Core</span>
            </div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug">
              Commercial AI Agent ecosystems and High-Coherence Protein Simulation drive record primary dry-powder deployment allocations.
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Investment capital flows show massive concentration in <strong className="text-slate-800">Sovereign Physical Interfaces</strong>. Top VC institutions have deployed over $14.2B into Series-A pipelines this quarter alone, focusing heavily on proprietary multi-modal coordination models. Secondary markets indicate that pre-money multiples have stabilized around 12.5x to 15.0x ARR for enterprise workspaces.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 mt-4 lg:mt-0 bg-slate-50/50 rounded-2xl p-4">
            <div>
              <span className="text-[9px] text-[#2563EB] font-bold uppercase block">Dry Powder Volume</span>
              <strong className="text-base font-black text-slate-800">$18.45B</strong>
              <span className="text-[9px] text-emerald-600 font-semibold block mt-0.5">Ready deployment</span>
            </div>
            <div>
              <span className="text-[9px] text-purple-600 font-bold uppercase block">Deals Signed (7d)</span>
              <strong className="text-base font-black text-slate-800">42 Deals</strong>
              <span className="text-[9px] text-slate-400 block mt-0.5">Average checkout $32M</span>
            </div>
            <div>
              <span className="text-[9px] text-emerald-700 font-bold uppercase block">Primary Multiple</span>
              <strong className="text-base font-black text-slate-800">13.8x ARR</strong>
              <span className="text-[9px] text-rose-500 font-semibold block mt-0.5">Holding steady</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time scanner */}
        <div className="bg-white p-6 rounded-3xl shadow-sm text-left lg:col-span-2 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Live Opportunity Realtime Scanner
              </span>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-ping" />
                Live Feed Active
              </span>
            </div>
            <div className="overflow-hidden relative bg-slate-50/50 rounded-2xl p-3 h-48 overflow-y-auto">
              <div className="space-y-2.5">
                {allStartups.map((st) => (
                  <div 
                    key={st.id} 
                    onClick={() => onSelectStartup(st.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl transition-all cursor-pointer ${
                      activeStartup.id === st.id ? 'bg-[#2563EB]/10' : 'hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-base shrink-0">{st.logo}</span>
                      <div className="truncate text-left">
                        <h4 className="text-xs font-bold text-slate-900 leading-none">{st.name}</h4>
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wide">{st.subcategory}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-right shrink-0">
                      <div>
                        <span className="text-xs font-mono font-black text-slate-800">${st.annualRevenue}M ARR</span>
                        <div className="text-[9px] text-emerald-600 font-bold font-sans">+{st.monthlyGrowthRate}% Growth</div>
                      </div>
                      <button className="p-1 rounded-lg bg-white shadow-3xs shrink-0 text-slate-400 hover:text-blue-600">
                        <Play className="w-3 h-3 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-3 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
            <span>Select a sector card or startup block above to focus evaluation targets.</span>
          </div>
        </div>

        {/* Trending Sectors */}
        <div className="bg-white p-6 rounded-3xl shadow-sm text-left lg:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              Trending Sector Indices
            </span>
            <div className="space-y-2">
              {trendingSectors.map((sector, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-slate-50/50 hover:bg-slate-50 rounded-2xl transition-all">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-800 block">{sector.name}</span>
                    <span className="text-[9px] text-slate-400 font-bold block">{sector.flow} Inflow</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-black text-emerald-600 block">{sector.growth}</span>
                    <span className={`text-[9px] font-bold block ${
                      sector.status === 'Superheated' ? 'text-rose-500' :
                      sector.status === 'High Conviction' ? 'text-blue-600' : 'text-slate-450'
                    }`}>{sector.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-3 mt-4 lg:mt-0 border-t border-slate-50 flex items-center justify-between gap-1">
            <div className="flex items-center gap-1 text-[10px] text-amber-600 font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Venture multiple alerts: 1 sector cooling</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#EFF6FF] p-4 rounded-3xl flex items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2 py-0.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-wider rounded-lg shrink-0">
            Sovereign Alert
          </span>
          <p className="text-xs text-blue-800 font-bold truncate">
            {marketAlerts[tickerOffset % marketAlerts.length].text}
          </p>
        </div>
      </div>
    </div>
  );
}

function IntelligenceEngine({ activeStartup, calculatedMetrics }: IntelligenceEngineProps) {
  const intelligentScores = useMemo(() => {
    const seed = activeStartup.name.length;
    const aiValuation = Math.min(99, Math.max(65, Math.round(calculatedMetrics.aiInvestmentScore + (seed % 6) - 2)));
    const attractiveness = Math.min(99, Math.max(70, Math.round((calculatedMetrics.aiInvestmentScore * 0.95) + (activeStartup.monthlyGrowthRate * 0.4))));
    const founderStrength = Math.min(99, Math.max(60, Math.round(calculatedMetrics.confidenceScore + (seed % 9))));
    const pmf = Math.min(99, Math.max(65, Math.round((activeStartup.activeCustomers > 1000 ? 92 : activeStartup.activeCustomers > 100 ? 84 : 76) + (seed % 5))));
    const revenueQuality = Math.min(99, Math.max(72, Math.round(85 + (activeStartup.annualRevenue > 20 ? 8 : activeStartup.annualRevenue > 5 ? 4 : -5) + (seed % 4))));
    const competitiveMoat = Math.min(99, Math.max(58, Math.round(75 + (activeStartup.tam > 100 ? 12 : activeStartup.tam > 40 ? 5 : -4) + (seed % 7))));
    const exitPotential = Math.min(99, Math.max(62, Math.round(70 + (calculatedMetrics.expectedROI.includes('2') || calculatedMetrics.expectedROI.includes('3') ? 16 : 8) + (seed % 7))));

    return [
      { id: 'aiVal', label: 'AI Valuation Score', value: aiValuation, color: '#3282f6', desc: 'Valuation multiple alignment relative to enterprise peers' },
      { id: 'attract', label: 'Investment Attractiveness', value: attractiveness, color: '#10b981', desc: 'Compounded ARR, growth vectors, and dry powder appeal' },
      { id: 'founder', label: 'Founder Strength Score', value: founderStrength, color: '#6366f1', desc: 'Exits record, technical depth, and research pedigree' },
      { id: 'pmf', label: 'Product-Market Fit Score', value: pmf, color: '#ef4444', desc: 'Customer retention profile and contract expansion cycles' },
      { id: 'revQual', label: 'Revenue Quality Score', value: revenueQuality, color: '#f59e0b', desc: 'Gross margins and enterprise contract duration metrics' },
      { id: 'moat', label: 'Competitive Moat Score', value: competitiveMoat, color: '#a855f7', desc: 'Sovereign pattern metrics and exclusive secure database covenants' },
      { id: 'exit', label: 'Exit Potential Score', value: exitPotential, color: '#ec4899', desc: 'Strategic capital buyout alignment & exchange listing chance' },
    ];
  }, [activeStartup, calculatedMetrics]);

  return (
    <div id="startup-intelligence-engine" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase">
            Section 2 // Diagnostic Analytics
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" /> Startup Intelligence Engine
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            AI-penciled radial indicators calculating venture trajectory vectors. Compiled through 12 telemetry matrices.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-slate-400">Ledger Compliance Index:</span>
          <span className="px-2.5 py-1 bg-slate-50 text-slate-700 text-[10px] font-bold rounded-lg uppercase">
            98.5% Audited
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5">
        {intelligentScores.map((score) => {
          const radius = 24;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (score.value / 100) * circumference;

          return (
            <div 
              key={score.id}
              className="bg-slate-50/50 hover:bg-slate-50/80 p-4 rounded-3xl flex flex-col items-center justify-between text-center transition-all min-h-[168px] relative group"
            >
              <div className="space-y-2 flex-1 flex flex-col items-center justify-center">
                <span className="text-[10px] font-black text-slate-700 tracking-tight leading-tight block h-7 px-1 flex items-center justify-center">
                  {score.label}
                </span>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg viewBox="0 0 56 56" className="w-full h-full transform -rotate-90">
                    <circle cx="28" cy="28" r={radius} fill="transparent" stroke="#f1f5f9" strokeWidth="4" />
                    <circle 
                      cx="28" cy="28" r={radius} fill="transparent" stroke={score.color} strokeWidth="4" 
                      strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-sm font-black text-slate-800 font-mono">{score.value}%</span>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <span className="text-[8px] font-bold text-slate-400 block uppercase">
                  {score.value > 85 ? 'Premium Level' : score.value > 75 ? 'Optimal Value' : 'Venture Risk'}
                </span>
              </div>
              <div className="absolute bottom-full mb-2 bg-slate-900 text-white rounded-xl p-2.5 text-[10px] leading-relaxed w-48 text-left opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-20 shadow-lg font-medium">
                <p className="font-bold text-[11px] mb-0.5">{score.label}</p>
                <p className="text-slate-300 leading-normal">{score.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-indigo-50/35 p-4 rounded-2xl">
        <div className="flex items-start gap-2.5">
          <Zap className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Dynamic Diagnostic Metric</h5>
            <p className="text-[10px] text-slate-500">Founder metrics evaluated automatically using education benchmarks & current technology barriers.</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Compass className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Moat Telemetry</h5>
            <p className="text-[10px] text-slate-500">Moat strength evaluated dynamically using active customer node density networks and IP covenants.</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <BarChart4 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Attractiveness Alignment</h5>
            <p className="text-[10px] text-slate-500">Continuous score modeling allows syndicates to target extreme high-growth niches pre-capitalization.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThesisGenerator({ activeStartup }: ThesisGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [reasoningSecs, setReasoningSecs] = useState<number>(0.42);

  useEffect(() => {
    setIsGenerating(true);
    const delay = Math.random() * 400 + 300;
    const timer = setTimeout(() => {
      setIsGenerating(false);
      setReasoningSecs(parseFloat((delay / 1000).toFixed(2)));
    }, delay);
    return () => clearTimeout(timer);
  }, [activeStartup]);

  return (
    <div id="ai-investment-thesis-panel" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-[#ECFDF5] text-[#047857] px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 3 // Strategic Memoranda
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-indigo-500 animate-pulse" /> AI Investment Thesis Generator
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Automatically synthesize proprietary VC research, risk matrices and competitive advantages in real-time.
          </p>
        </div>
        <button 
          onClick={() => {
            setIsGenerating(true);
            setTimeout(() => setIsGenerating(false), 800);
          }}
          className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer outline-none shrink-0"
        >
          <Activity className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
          <span>Re-Run AI Engine</span>
        </button>
      </div>

      <div className="relative overflow-hidden bg-slate-50/50 p-6 rounded-2xl">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-48 h-48 bg-emerald-50/40 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center justify-between pb-4 border-b border-dashed border-slate-200">
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${isGenerating ? 'bg-indigo-600 animate-ping' : 'bg-[#059669]'}`} />
            <span className="text-[11px] font-mono font-bold text-slate-650 uppercase">
              {isGenerating ? 'AI Model compiling logic parameters...' : `AI REASONING BLOCK COMPLETED IN ${reasoningSecs}S`}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-bold uppercase">Model Parameters: GPT-4o-VC</span>
        </div>

        {isGenerating ? (
          <div className="py-24 text-center space-y-3 font-medium">
            <div className="inline-block p-3 rounded-full bg-slate-100/80 animate-bounce">🧠</div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider animate-pulse">Extracting competitive vectors & exit probabilities...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-xs font-black text-[#059669] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> WHY WE SHOULD INVEST
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  {activeStartup.name} demonstrates a superior path toward dominating the {activeStartup.category} sector. 
                  By leveraging an active growth rate of <strong className="text-slate-800">+{activeStartup.monthlyGrowthRate}%</strong>, 
                  and having processed key validation across <strong className="text-slate-800">{activeStartup.activeCustomers} validated slots</strong>, the team satisfies Series A milestones.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-black text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4" /> WHY WE SHOULD PASS / RISKS
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Key risk indicators point toward a cash burn factor of <strong className="text-slate-800">${activeStartup.burnRate}M/yr</strong>. Defer if runway is shorter than 12 months.
                </p>
                <div className="space-y-1.5 pt-1">
                  {activeStartup.risks.map((risk, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600 leading-tight">
                      <span className="text-rose-500 font-bold shrink-0">•</span>
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-xs font-black text-[#2563EB] uppercase tracking-wider">🛡️ MONOPOLY ADVANTAGES & OPPORTUNITIES</h4>
                <div className="space-y-2">
                  <div className="space-y-1.5">
                    {activeStartup.advantages.map((adv, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                        <span className="text-emerald-500 font-bold shrink-0">✔</span>
                        <span>{adv}</span>
                      </div>
                    ))}
                    {activeStartup.opportunities.map((opp, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                        <span className="text-blue-500 font-bold shrink-0">➕</span>
                        <span>{opp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2 bg-[#F1F5F9]/60 p-4 rounded-2xl">
                <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider">📈 EXPECTED RETURN ANALYSIS (MEMO)</h4>
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Target ROI Multiple:</span>
                    <strong className="font-bold text-slate-800">{activeStartup.expectedROI}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Exit Pathway:</span>
                    <strong className="font-bold text-slate-800">Strategic M&A / Dual IPO</strong>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal pt-1 pr-1 font-semibold">
                    <strong className="text-slate-700 font-bold">Exit Summary:</strong> {activeStartup.exitStrategy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EcosystemMap({ activeStartup, allStartups }: EcosystemMapProps) {
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const nodes = useMemo(() => {
    const startupId = activeStartup.id;
    const startupName = activeStartup.name;
    const categoryName = activeStartup.category;
    const competitorList = activeStartup.competitors || [];
    
    const centerNode = { id: startupId, label: startupName, type: 'startup', x: 250, y: 150, emoji: activeStartup.logo, desc: 'Selected Investment Target' };
    const sectorNode = { id: 'sector-node', label: categoryName, type: 'sector', x: 250, y: 50, emoji: '📁', desc: 'Core Sector Segment' };
    const roundNode = { id: 'round-node', label: 'Series A Round', type: 'round', x: 100, y: 150, emoji: '💰', desc: `Target Round $${activeStartup.fundingRaised}M` };
    const founderNode = { id: 'founder-node', label: 'Executive Team', type: 'founder', x: 400, y: 150, emoji: '👥', desc: 'Founding General Partners' };
    
    const childNodes = [centerNode, sectorNode, roundNode, founderNode];

    competitorList.forEach((comp, idx) => {
      const angle = (idx / competitorList.length) * Math.PI + Math.PI;
      const radius = 100;
      const x = 250 + Math.cos(angle) * radius;
      const y = 150 + Math.sin(angle) * (radius * 0.75) + 30;
      
      childNodes.push({
        id: `comp-${idx}`,
        label: comp.name,
        type: 'competitor',
        x: Math.round(x),
        y: Math.round(y),
        emoji: '🏢',
        desc: `${comp.position} • Valuation $${comp.valuation}M`
      });
    });

    return childNodes;
  }, [activeStartup]);

  const edges = useMemo(() => {
    const lines: { from: string; to: string; type: string }[] = [];
    const startupId = activeStartup.id;

    lines.push({ from: startupId, to: 'sector-node', type: 'categorization' });
    lines.push({ from: startupId, to: 'round-node', type: 'funding' });
    lines.push({ from: startupId, to: 'founder-node', type: 'governance' });

    nodes.forEach((node) => {
      if (node.type === 'competitor') {
        lines.push({ from: node.id, to: 'sector-node', type: 'competition' });
        lines.push({ from: startupId, to: node.id, type: 'direct-threat' });
      }
    });

    return lines;
  }, [activeStartup, nodes]);

  const selectedNodeDetails = useMemo(() => {
    if (!selectedNodeId) {
      return { label: activeStartup.name, type: 'Target Startup', desc: 'Main diagnostic vector selected.', emoji: activeStartup.logo };
    }
    const match = nodes.find((n) => n.id === selectedNodeId);
    return match || { label: 'Unknown', type: 'N/A', desc: 'No active telemetry coordinates.', emoji: '❓' };
  }, [selectedNodeId, nodes, activeStartup]);

  return (
    <div id="interactive-ecosystem-map" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 4 // Telemetry Connections
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Layers className="w-5 h-5 text-blue-600" /> Interactive Startup Ecosystem Map
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Zoomable spatial representation modeling venture threats, syndicate partners and competitive clusters.
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 p-1.5 rounded-2xl">
          <button onClick={() => setZoom((prev) => Math.min(2.0, prev + 0.15))} className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none">
            <ZoomIn className="w-4 h-4" />
          </button>
          <button onClick={() => setZoom((prev) => Math.max(0.6, prev - 0.15))} className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none">
            <ZoomOut className="w-4 h-4" />
          </button>
          <button onClick={() => { setZoom(1); setPanX(0); setPanY(0); }} className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none text-xs font-bold">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-slate-50/50 rounded-2xl relative overflow-hidden h-96 flex items-center justify-center">
          <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-3xs p-3 rounded-2xl shadow-3xs">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Canvas Coordinates</span>
            <span className="text-xs font-bold text-slate-800 font-mono">Zoom: {(zoom * 100).toFixed(0)}% • Pan: {panX}x,{panY}y</span>
          </div>

          <svg viewBox="0 0 500 300" className="w-full h-full select-none cursor-grab active:cursor-grabbing overflow-visible">
            <g transform={`translate(${panX}, ${panY}) scale(${zoom})`} className="transition-transform duration-200">
              {edges.map((edge, i) => {
                const source = nodes.find((n) => n.id === edge.from);
                const target = nodes.find((n) => n.id === edge.to);
                if (!source || !target) return null;
                const isHighlighted = selectedNodeId === source.id || selectedNodeId === target.id;
                return (
                  <line 
                    key={i} x1={source.x} y1={source.y} x2={target.x} y2={target.y} 
                    stroke={isHighlighted ? '#2563EB' : '#cbd5e1'} strokeWidth={isHighlighted ? '1.8' : '0.8'}
                    strokeDasharray={edge.type === 'direct-threat' ? '3 3' : 'none'}
                  />
                );
              })}

              {nodes.map((node) => {
                const isSelected = selectedNodeId === node.id || (node.id === activeStartup.id && !selectedNodeId);
                let ringColor = 'stroke-slate-200';
                let bgColor = 'fill-white';
                
                if (node.id === activeStartup.id) {
                  ringColor = 'stroke-blue-600';
                  bgColor = 'fill-blue-50';
                } else if (node.type === 'competitor') {
                  ringColor = 'stroke-[#10b981]';
                  bgColor = 'fill-emerald-50';
                } else if (node.type === 'founder') {
                  ringColor = 'stroke-indigo-500';
                  bgColor = 'fill-indigo-50';
                }

                return (
                  <g 
                    key={node.id} transform={`translate(${node.x}, ${node.y})`} className="cursor-pointer"
                    onClick={() => setSelectedNodeId(node.id)}
                  >
                    {isSelected && (
                      <circle cx="0" cy="0" r="18" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 2" className="animate-spin" style={{ animationDuration: '8s' }} />
                    )}
                    <circle cx="0" cy="0" r="14" className={`${bgColor} ${ringColor} transition-all duration-300`} strokeWidth={isSelected ? '2.5' : '1.5'} />
                    <text x="0" y="4" textAnchor="middle" className="text-xs pointer-events-none">{node.emoji}</text>
                    <rect x="-35" y="18" width="70" height="12" rx="3" fill="#1e293b" fillOpacity={isSelected ? '0.9' : '0.75'} className="pointer-events-none" />
                    <text x="0" y="26" textAnchor="middle" fill="#ffffff" fontSize="6" fontWeight="bold" className="font-sans pointer-events-none truncate">
                      {node.label.length > 14 ? node.label.substring(0, 12) + '..' : node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          <div className="absolute right-4 bottom-4 flex flex-col gap-1 z-20">
            <button onClick={() => setPanY((prev) => prev - 25)} className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100">▲</button>
            <div className="flex gap-1">
              <button onClick={() => setPanX((prev) => prev - 25)} className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100">◀</button>
              <button onClick={() => setPanX((prev) => prev + 25)} className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100">▶</button>
            </div>
            <button onClick={() => setPanY((prev) => prev + 25)} className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100">▼</button>
          </div>
        </div>

        <div className="bg-slate-50/50 p-5 rounded-2xl text-left border-none flex flex-col justify-between h-96">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl shrink-0">{selectedNodeDetails.emoji}</span>
              <div>
                <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">{selectedNodeDetails.type}</span>
                <h4 className="text-sm font-black text-slate-900 leading-none truncate max-w-[150px]">{selectedNodeDetails.label}</h4>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-450 block uppercase">Diagnostic Memo</span>
              <p className="text-xs text-slate-600 leading-normal font-medium">{selectedNodeDetails.desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-200/50 space-y-2">
              <span className="text-[9px] uppercase font-bold text-slate-400 block font-sans">Sovereign Interlock Logs</span>
              <div className="space-y-1 font-mono text-[9px] text-slate-500">
                <div className="flex justify-between">
                  <span>EDGE_RATIO:</span>
                  <span className="font-bold text-slate-705">1.45 Index</span>
                </div>
                <div className="flex justify-between">
                  <span>LATENCY:</span>
                  <span className="font-bold text-slate-705">45ms</span>
                </div>
                <div className="flex justify-between">
                  <span>INTEGRITY_SIGN:</span>
                  <span className="font-bold text-[#2563EB]">PASS_A1</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-200/50">
            <button onClick={() => setSelectedNodeId(null)} className="w-full py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-[10px] font-bold transition shadow-3xs cursor-pointer">
              Reset View to Core
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompsAnalysis({ activeStartup, allStartups }: CompsAnalysisProps) {
  const compeers = useMemo(() => {
    const list = [];
    list.push({
      name: activeStartup.name + ' (Target)',
      valuation: activeStartup.annualRevenue * activeStartup.valuationMultiple,
      growth: activeStartup.monthlyGrowthRate,
      funding: activeStartup.fundingRaised,
      revenue: activeStartup.annualRevenue,
      marketShare: 35,
      position: 'Target Leader'
    });

    const competitorsList = activeStartup.competitors || [];
    competitorsList.forEach((comp, idx) => {
      list.push({
        name: comp.name,
        valuation: comp.valuation,
        growth: comp.growth,
        funding: Math.round(comp.valuation * 0.15 + (idx * 5)),
        revenue: Math.round(comp.valuation / (activeStartup.valuationMultiple * (1 + (idx * 0.1)))),
        marketShare: idx === 0 ? 32 : idx === 1 ? 18 : 15 - idx,
        position: comp.position
      });
    });

    return list.sort((a, b) => b.valuation - a.valuation);
  }, [activeStartup]);

  const positioningAnalysis = useMemo(() => {
    const mainComp = activeStartup.competitors?.[0]?.name || 'the industry standard';
    const mainVal = activeStartup.competitors?.[0]?.valuation || 1000;
    
    if (activeStartup.category.includes('Enterprise')) {
      return `${activeStartup.name} operates at a 40% margin cost-efficiency premium compared to ${mainComp} ($${mainVal}M). Bypassing heavy host APIs avoids recurring tokens.`;
    } else if (activeStartup.category.includes('Bio')) {
      return `${activeStartup.name} leverages private verified peptide archives that allow ML arrays to synthesize enzymes 3x faster than ${mainComp}.`;
    } else if (activeStartup.category.includes('Climate')) {
      return `${activeStartup.name} cuts materials volume requirements by 90% in heavy power curves, gaining clean efficiency leads over ${mainComp}.`;
    }
    return `${activeStartup.name} demonstrates a superior net expansion runrate of ${activeStartup.monthlyGrowthRate}% relative to peer group incumbents.`;
  }, [activeStartup]);

  return (
    <div id="comps-analysis-workspace" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 5 // Peer Arbitrage
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Layers className="w-5 h-5 text-emerald-600" /> AI Comparable Companies Analysis
          </h3>
          <p className="text-xs text-slate-500 font-medium font-sans">
            Dynamic competitive analysis ranking Similar startups relative to {activeStartup.name} across 5 core VC indices.
          </p>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-blue-500 block animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-slate-400">MULTIPLES UPDATED: REAL-TIME</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 overflow-x-auto select-none">
          <table className="w-full text-left font-sans text-xs border-none">
            <thead>
              <tr className="bg-slate-50 text-slate-450 font-black uppercase text-[9px] tracking-wider">
                <th className="py-3 px-4 rounded-l-2xl">Company</th>
                <th className="py-3 px-3">Valuation</th>
                <th className="py-3 px-3 text-center">ARR (Est)</th>
                <th className="py-3 px-3 text-center">Mo. Growth</th>
                <th className="py-3 px-3 text-center">Funding</th>
                <th className="py-3 px-3 text-center font-sans">Market Share</th>
                <th className="py-3 px-4 rounded-r-2xl">Moat Guard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {compeers.map((peer, idx) => {
                const isTarget = peer.name.includes('Target');
                return (
                  <tr key={idx} className={`transition-colors ${isTarget ? 'bg-blue-50/40 text-blue-900 font-bold' : 'text-slate-600 hover:bg-slate-50/40'}`}>
                    <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                       <span>{isTarget ? '🎯' : '🏢'}</span>
                       <span className="truncate max-w-[120px]">{peer.name.replace(' (Target)', '')}</span>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold">${peer.valuation.toFixed(1)}M</td>
                    <td className="py-3.5 px-3 text-center font-mono">${peer.revenue.toFixed(1)}M</td>
                    <td className="py-3.5 px-3 text-center text-emerald-600 font-mono font-bold">+{peer.growth.toFixed(1)}%</td>
                    <td className="py-3.5 px-3 text-center font-mono">${peer.funding.toFixed(1)}M</td>
                    <td className="py-3.5 px-3 text-center">
                      <span className="font-mono text-[10px] bg-slate-100/85 px-1.5 py-0.5 rounded-lg">{peer.marketShare}%</span>
                    </td>
                    <td className="py-3.5 px-4 font-bold">
                      <span className={`text-[9px] uppercase px-2 py-0.5 rounded ${
                        isTarget ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                      }`}>{peer.position}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-50/50 p-6 rounded-2xl text-left border-none flex flex-col justify-between">
          <div className="space-y-4">
            <span className="p-1 px-2 bg-blue-100 text-blue-700 text-[9px] font-black uppercase rounded">AI Agent Output</span>
            <p className="text-xs text-slate-605 leading-relaxed font-semibold">{positioningAnalysis}</p>
          </div>
          <div className="pt-4 border-t border-slate-200/60 mt-4">
            <span className="text-[9px] text-[#2563EB] font-bold uppercase block">Valuation Consensus</span>
            <span className="text-xs font-bold text-slate-600 mt-1 block">Expected exit ROI modeled around <strong className="text-blue-600 font-black">{activeStartup.expectedROI}</strong>.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimulationLab({ activeStartup }: SimulationLabProps) {
  const [checkSize, setCheckSize] = useState<number>(5.0);
  const [entryValuation, setEntryValuation] = useState<number>(45.0);
  const [dilutionBuffer, setDilutionBuffer] = useState<number>(15.0);

  const simulationResults = useMemo(() => {
    const initialOwnership = (checkSize / entryValuation) * 100;
    const finalOwnership = initialOwnership * (1 - dilutionBuffer / 100);
    const categoryFactor = activeStartup.category.includes('Enterprise') ? 5.5 :
                            activeStartup.category.includes('Bio') ? 7.2 : 6.0;
    const estExitValuation = entryValuation * (1 + (activeStartup.monthlyGrowthRate / 100) * categoryFactor);
    const exitProceeds = (estExitValuation * (finalOwnership / 100));
    const roiMultiple = exitProceeds / checkSize;

    const acqProb = Math.min(85, Math.max(10, Math.round(55 + (activeStartup.activeCustomers > 1000 ? 15 : -10))));
    const ipoProb = Math.min(45, Math.max(5, Math.round(15 + (activeStartup.annualRevenue > 15 ? 20 : -5))));
    const writeOffProb = Math.max(5, 100 - acqProb - ipoProb);

    return {
      initialOwnership: parseFloat(initialOwnership.toFixed(2)),
      finalOwnership: parseFloat(finalOwnership.toFixed(2)),
      exitValuation: Math.round(estExitValuation),
      exitProceeds: parseFloat(exitProceeds.toFixed(2)),
      roiMultiple: parseFloat(roiMultiple.toFixed(1)),
      acqProb,
      ipoProb,
      writeOffProb
    };
  }, [checkSize, entryValuation, dilutionBuffer, activeStartup]);

  return (
    <div id="simulation-lab-panel" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 6 // Syndicate Modeling
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Sliders className="w-5 h-5 text-emerald-600 animate-pulse" /> Investment Simulation Lab
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Simulate cash inputs, pre-money variables, and dilution coefficients to predict future exit returns under GPT modeling.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6 bg-slate-50/50 p-6 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-slate-404 tracking-widest block font-sans">Simulation Sliders</span>
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-650 flex items-center gap-1">
                  <DollarSign className="w-4 h-4 text-blue-600" /> Investment Amount
                </span>
                <strong className="text-xs text-slate-900 font-mono font-black">${checkSize.toFixed(1)}M USD</strong>
              </div>
              <input type="range" min="0.5" max="50.0" step="0.5" value={checkSize} onChange={(e) => setCheckSize(parseFloat(e.target.value))} className="w-full accent-blue-600 cursor-pointer animate-none" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-655 flex items-center gap-1">📊 Entry Pre-Money Valuation</span>
                <strong className="text-xs text-slate-900 font-mono font-black">${entryValuation.toFixed(1)}M USD</strong>
              </div>
              <input type="range" min="5.0" max="400.0" step="2.5" value={entryValuation} onChange={(e) => setEntryValuation(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer animate-none" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-655 flex items-center gap-1">
                  <Percent className="w-4 h-4 text-rose-500" /> Anticipated Dilution Buffer
                </span>
                <strong className="text-xs text-slate-900 font-mono font-black">{dilutionBuffer}% Series B</strong>
              </div>
              <input type="range" min="0" max="75" step="5" value={dilutionBuffer} onChange={(e) => setDilutionBuffer(parseInt(e.target.value))} className="w-full accent-rose-600 cursor-pointer animate-none" />
            </div>
          </div>

          <div className="p-3 bg-white/70 rounded-xl space-y-1 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Acquired Equity Yield</span>
            <div className="flex justify-center items-baseline gap-1 mt-1 font-sans">
              <span className="text-xl font-black text-slate-800">{simulationResults.initialOwnership}%</span>
              <span className="text-[9px] text-[#2563EB] font-bold uppercase tracking-wider">Initial</span>
              <ArrowRightLeft className="w-3.5 h-3.5 text-slate-300 inline" />
              <span className="text-xl font-black text-[#059669]">{simulationResults.finalOwnership}%</span>
              <span className="text-[9px] text-[#059669] font-bold uppercase tracking-wider">Post-dilution</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between text-left">
          <div className="space-y-5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">AI Return Predictions</span>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50/50 p-4.5 rounded-2xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Exit Valuation Target</span>
                <span className="text-2xl font-black text-slate-800 font-mono">${simulationResults.exitValuation}M</span>
              </div>
              <div className="bg-slate-50/50 p-4.5 rounded-2xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block text-blue-600">Predicted ROI</span>
                <span className="text-2xl font-black text-blue-600 font-mono">{simulationResults.roiMultiple}x</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-semibold leading-relaxed">
              Acquired net equity of <strong className="text-slate-705">{simulationResults.finalOwnership}%</strong> yields an estimated capital proceed of <strong className="text-blue-600">${simulationResults.exitProceeds}M USD</strong> upon exit stage. Returns include a dilution buffer representing seed protection covenants.
            </p>
            <div className="space-y-2">
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block font-sans">Strategic Exit Likelihood Matrix</span>
              <div className="w-full bg-slate-100 h-6 rounded-xl overflow-hidden flex relative text-[9px] font-black text-white font-mono leading-none items-center">
                <div className="bg-emerald-500 h-full flex items-center justify-center" style={{ width: `${simulationResults.acqProb}%` }}>
                  {simulationResults.acqProb > 15 && `ACQ ${simulationResults.acqProb}%`}
                </div>
                <div className="bg-blue-500 h-full flex items-center justify-center" style={{ width: `${simulationResults.ipoProb}%` }}>
                  {simulationResults.ipoProb > 15 && `IPO ${simulationResults.ipoProb}%`}
                </div>
                <div className="bg-rose-500 h-full flex items-center justify-center" style={{ width: `${simulationResults.writeOffProb}%` }}>
                  {simulationResults.writeOffProb > 15 && `FAIL`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarketFeed() {
  const [filterType, setFilterType] = useState<'all' | 'deal' | 'mna' | 'trend'>('all');

  const feedItems = [
    { id: "f1", type: "deal", title: "Index leads $45M Series-B in Protein Transformers", time: "12m ago", desc: "Sovereign venture syndicate closes validation checkout targeting enzyme designer pipelines.", cap: "$45M", badge: "Series B" },
    { id: "f2", type: "mna", title: "Google acquires Robot Mind Operating software", time: "42m ago", desc: "Massive strategic buyout valued at $1.2B to integrate hardware agnostic AI modules into Nest.", cap: "$1.2B", badge: "M&A Exit" },
    { id: "f3", type: "trend", title: "Rural edge routing mesh demand spikes 140%", time: "2h ago", desc: "South American municipal cells confirm deployment of rural decentralized routers.", cap: "N/A", badge: "Market Trend" },
    { id: "f4", type: "deal", title: "Sequoia deploys $18M seed in zero-knowledge identity", time: "4h ago", desc: "SSO cryptography interfaces target password-free secure financial ledger compliance.", cap: "$18M", badge: "Venture Seed" },
    { id: "f5", type: "mna", title: "Lockheed Martin negotiates Drone swarm buyout", time: "6h ago", desc: "Sovereign AI drone controller system trades at 32x valuation multiple premium.", cap: "$310M", badge: "Buyout Mergers" }
  ];

  const filteredFeed = useMemo(() => {
    if (filterType === 'all') return feedItems;
    return feedItems.filter(item => item.type === filterType);
  }, [filterType]);

  return (
    <div id="ai-market-intelligence-feed" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 7 // Syndicated Radar
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Activity className="w-5 h-5 text-blue-600 animate-spin" /> AI Market Intelligence Feed
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Real-time deal telemetry monitoring funding rounds, mergers, acquisitions and core macro trending signals.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-slate-50 p-1.5 rounded-2xl shrink-0">
          {(['all', 'deal', 'mna', 'trend'] as const).map(op => (
            <button 
              key={op} onClick={() => setFilterType(op)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer outline-none ${
                filterType === op ? 'bg-white text-slate-905 shadow-3xs' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {op.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
        <div className="lg:col-span-2 space-y-3 max-h-[340px] overflow-y-auto scrollbar-none select-none">
          {filteredFeed.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-4 p-4 bg-slate-50/50 hover:bg-slate-50 rounded-2xl transition-all">
              <div className="space-y-1.5 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                    item.type === 'deal' ? 'bg-blue-100 text-blue-700' :
                    item.type === 'mna' ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>{item.badge}</span>
                  <span className="text-[10px] text-slate-400 font-bold font-mono">{item.time}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 leading-normal">{item.title}</h4>
                <p className="text-[11px] text-slate-500 font-semibold">{item.desc}</p>
              </div>
              {item.cap !== 'N/A' && (
                <span className="text-xs font-mono font-black text-slate-800 bg-white/80 p-2 py-1 rounded-lg block shadow-3xs shrink-0">{item.cap}</span>
              )}
            </div>
          ))}
        </div>

        <div className="bg-blue-50/20 p-6 rounded-2xl text-left border-none flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-sans">AI Global Summary</span>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              The aggregate deal scanner indicates that late-stage series multiple outcomes hover at historically safe bounds. emergence of zero-knowledge and protein sequences represents high-conviction momentum niches.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200/50 mt-4 font-sans">
            <span className="text-[9px] text-indigo-600 font-bold uppercase tracking-wider block">Recommended Stance</span>
            <span className="text-[11px] font-bold text-slate-705 block mt-0.5">Accumulate automation tokens & protect capital preference blocks.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PredictiveAnalytics({ activeStartup, calculatedMetrics }: PredictiveAnalyticsProps) {
  const predictions = useMemo(() => {
    const seed = activeStartup.name.length;
    const unicornProb = Math.min(95, Math.max(10, Math.round(activeStartup.tam > 100 ? 55 + (seed % 6) : 30 + (seed % 9))));
    const failRisk = activeStartup.burnRate > 10 ? 'High Burn Rate Exposure' : 'Optimal Operating Leverage';
    const exitTimeline = activeStartup.valuationMultiple > 15 ? '36 - 48 Mo Exit Window' : '48 - 60 Mo Exit Window';

    const revSeries = [activeStartup.annualRevenue];
    for (let i = 1; i <= 4; i++) {
      const growthFactor = 1 + (activeStartup.monthlyGrowthRate / 100) * 8;
      revSeries.push(parseFloat((revSeries[i - 1] * growthFactor * 0.9).toFixed(1)));
    }

    const clientSeries = [activeStartup.activeCustomers];
    for (let i = 1; i <= 4; i++) {
        clientSeries.push(Math.round(clientSeries[i - 1] * (1 + (activeStartup.monthlyGrowthRate / 100) * 10)));
    }

    return { unicornProb, failRisk, exitTimeline, revSeries, clientSeries };
  }, [activeStartup]);

  return (
    <div id="predictive-analytics-desk" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 8 // Advanced Forecasting
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <BarChart2 className="w-5 h-5 text-indigo-600 animate-pulse" /> Predictive Analytics Section
          </h3>
          <p className="text-xs text-slate-500 font-medium font-sans">
            AI-modeled metrics mapping unicorn vectors, growth trajectory curves and estimated exit timelines based on dynamic cash cycles.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
        <div className="space-y-3 bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block font-sans">Probability Matrix</span>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Startup Success Chance</span>
                <span className="text-[10px] text-slate-400">Proprietary VC calculation index</span>
              </div>
              <strong className="text-lg font-mono font-black text-emerald-600">{calculatedMetrics.successProbability}%</strong>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Unicorn ($1B+) Likelihood</span>
                <span className="text-[10px] text-slate-400 font-semibold">Total Addressable Market correlation</span>
              </div>
              <strong className="text-lg font-mono font-black text-blue-600">{predictions.unicornProb}%</strong>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Operating Leverage</span>
                <span className="text-[10px] text-slate-400">{predictions.failRisk}</span>
              </div>
              <span className="text-[10px] font-black uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded">MODERATE</span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Estimated Exit Timeline</span>
                <span className="text-[10px] text-slate-400">{predictions.exitTimeline}</span>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#059669]" />
            </div>
          </div>
        </div>

        {/* Revenue Projection Sparkline */}
        <div className="bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-bold text-[#2563EB] uppercase tracking-widest block font-mono">Revenue Forecast (5 Yr)</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-slate-800 font-mono">${predictions.revSeries[4]}M</span>
              <span className="text-[9px] text-[#2563EB] font-bold uppercase">ARR runrate</span>
            </div>
          </div>
          <div className="py-2.5">
            <svg viewBox="0 0 200 60" className="w-full h-16 overflow-visible">
              <path 
                d={`M 0 50 L 50 38 L 100 28 L 150 20 L 200 10`}
                fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round"
              />
              <path d={`M 0 50 L 50 38 L 100 28 L 150 20 L 200 10 L 200 60 L 0 60 Z`} fill="#f1f5f9" fillOpacity="0.4" />
              <circle cx="200" cy="10" r="3" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono font-bold pt-2 border-t border-slate-150">
            <span>Y1: ${predictions.revSeries[0]}M</span>
            <span>Y3: ${predictions.revSeries[2]}M</span>
            <span>Y5: ${predictions.revSeries[4]}M</span>
          </div>
        </div>

        {/* User Growth Sparkline */}
        <div className="bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-bold text-[#10b981] uppercase tracking-widest block font-mono">Client Nodes Expansion</span>
            <span className="text-lg font-black text-slate-800 font-mono">{(predictions.clientSeries[4]).toLocaleString()}</span>
          </div>
          <div className="py-2.5">
            <svg viewBox="0 0 200 60" className="w-full h-16 overflow-visible">
              <path 
                d={`M 0 50 L 50 40 L 100 29 L 150 18 L 200 10`}
                fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round"
              />
              <path d={`M 0 50 L 50 40 L 100 29 L 150 18 L 200 10 L 200 60 L 0 60 Z`} fill="#f1f5f9" fillOpacity="0.4" />
              <circle cx="200" cy="10" r="3" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono font-bold pt-2 border-t border-slate-150 font-sans">
            <span>Y1: {predictions.clientSeries[0]}</span>
            <span>Y3: {predictions.clientSeries[2]}</span>
            <span>Y5: {predictions.clientSeries[4]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DueDiligenceWorkspace({ activeStartup }: DueDiligenceWorkspaceProps) {
  const [activeFile, setActiveFile] = useState<'pitch' | 'finance' | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const handleUploadSimulate = (type: 'pitch' | 'finance') => {
    setIsUploading(true);
    setActiveFile(type);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  return (
    <div id="ai-due-diligence-workspace" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 9 // Document Extraction
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5 font-sans">
            📂 AI Due Diligence Workspace
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Simulate uploading investor decks or capitalization spreadsheets; AI automatically extracts core metrics, alerts and compliance red-flags.
          </p>
        </div>
        {activeFile && (
          <button 
            onClick={() => setActiveFile(null)}
            className="px-3.5 py-2 hover:bg-slate-150 bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer outline-none"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Close Analysis
          </button>
        )}
      </div>

      {!activeFile ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div 
            onClick={() => handleUploadSimulate('pitch')}
            className="p-10 bg-slate-50/50 hover:bg-slate-50 hover:shadow-2xs rounded-3xl text-center space-y-3 cursor-pointer transition-all flex flex-col items-center justify-center min-h-[224px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-1"><Upload className="w-6 h-6 animate-pulse" /></div>
            <div>
              <span className="text-xs font-black text-slate-800 uppercase block tracking-wide">Upload Pitch Deck (.PDF)</span>
              <span className="text-[10px] text-slate-400 block mt-1">Click to run AI PDF auditor</span>
            </div>
          </div>
          <div 
            onClick={() => handleUploadSimulate('finance')}
            className="p-10 bg-slate-50/50 hover:bg-slate-50 hover:shadow-2xs rounded-3xl text-center space-y-3 cursor-pointer transition-all flex flex-col items-center justify-center min-h-[224px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-1"><FileText className="w-6 h-6" /></div>
            <div>
              <span className="text-xs font-black text-slate-800 uppercase block tracking-wide">Upload Financial Model (.XLSX)</span>
              <span className="text-[10px] text-slate-400 block mt-1">Audit balance sheets, cap table structures and burn runrates</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-50/50 p-6 rounded-2xl space-y-6">
          {isUploading ? (
            <div className="py-16 text-center space-y-4">
              <div className="inline-block p-4 rounded-full bg-blue-50 animate-spin">⏳</div>
              <div className="max-w-xs mx-auto space-y-2">
                <span className="text-xs font-bold text-slate-600 block uppercase font-mono">Analyzing layout grids: {uploadProgress}%</span>
              </div>
            </div>
          ) : (
            <div className="space-y-6 font-sans">
              <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600 animate-bounce" />
                  <div>
                    <h4 className="text-sm font-black text-slate-900 leading-none">
                      {activeFile === 'pitch' ? 'PITCH_DECK_AUDIT.PDF' : 'FINANCIAL_SUMMARY_LATEST.XLSX'}
                    </h4>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-805 text-[10px] uppercase font-bold rounded flex items-center gap-1 shadow-3xs"><CheckCircle className="w-3.5 h-3.5 shrink-0" /> AI EXTRACTED</span>
              </div>

              {activeFile === 'pitch' ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Extracted Key Metrics</span>
                    <div className="space-y-2 text-xs">
                      <div className="bg-white p-3 rounded-xl">
                        <span className="text-slate-400 block font-semibold text-[10px]">Estimated revenue (ARR)</span>
                        <strong className="text-slate-800 text-sm font-black font-mono">${activeStartup.annualRevenue}M USD</strong>
                      </div>
                      <div className="bg-white p-3 rounded-xl">
                        <span className="text-slate-400 block font-semibold text-[10px]">Active customers contracts</span>
                        <strong className="text-slate-800 text-sm font-black font-mono">{activeStartup.activeCustomers} accounts</strong>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block">Extracted Red Flags</span>
                      <div className="bg-rose-50/50 p-3 rounded-xl flex items-start gap-2 text-xs text-rose-800 font-semibold font-sans">
                        <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                        <span>Core IP holds minor regulatory lock-out conditions. Burn rate of ${activeStartup.burnRate}M/yr requires immediate customer retention steps.</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block text-rose-450 font-sans">Missing Documents</span>
                    <div className="bg-amber-50/40 p-3 rounded-xl flex items-start gap-2 text-xs font-sans text-amber-705">
                      <span>Warrant allocation matrices missing in executive section of PDF index.</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Core Excel Ratios</span>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-white p-3 rounded-xl">
                        <span className="text-slate-400 block font-semibold text-[9px] uppercase">LTV : CAC Ratio</span>
                        <strong className="text-slate-800 text-sm font-black font-mono">4.85x Optimal</strong>
                      </div>
                      <div className="bg-white p-3 rounded-xl">
                        <span className="text-slate-400 block font-semibold text-[9px] uppercase">Gross margins</span>
                        <strong className="text-slate-850 text-sm font-black font-mono">78.5% Stable</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DecisionCenter({ activeStartup, calculatedMetrics }: DecisionCenterProps) {
  const [stance, setStance] = useState<'strong-buy' | 'buy' | 'watchlist' | 'high-risk' | 'reject'>('strong-buy');

  const stanceData = useMemo(() => {
    switch (stance) {
      case 'strong-buy':
        return {
          label: 'Strong Buy',
          confidence: Math.round(calculatedMetrics.aiInvestmentScore * 1.05),
          reasoning: `Immediate capital allocation recommended. Under compounded growth rate of +${activeStartup.monthlyGrowthRate}%, early entry pre-empts subsequent round multiple escalation inside the peer corridor.`
        };
      case 'buy':
        return {
          label: 'Buy',
          confidence: Math.round(calculatedMetrics.aiInvestmentScore * 0.98),
          reasoning: `Highly favorable metrics. Secure Series A warrants with capital liquidation preference blocks before executing syndicate legal filings.`
        };
      case 'watchlist':
        return {
          label: 'Watchlist',
          confidence: 72,
          reasoning: `Excellent product tech vectors but burn rates demand close monitoring. Defer check allocation until Y2 Q3 revenue validation metrics clear.`
        };
      case 'high-risk':
        return {
          label: 'High Risk',
          confidence: 58,
          reasoning: `Physical operations or regulatory timelines pose material capital threats. Seek co-investment syndicate partnerships to offset operational runway stress.`
        };
      case 'reject':
        return {
          label: 'Pass / Reject',
          confidence: 34,
          reasoning: `Venture fails standard dilution covenants or exhibits prohibitive wage retention and overhead index curves relative to ARR runrates.`
        };
    }
  }, [stance, activeStartup, calculatedMetrics]);

  return (
    <div id="investor-decision-center" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-[#ECFDF5] text-[#047857] px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 10 // Allocations Board
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            💼 Investor Decision Center
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Formally audit and log syndicate stances for {activeStartup.name}. Toggling positions compiles dynamic investment thesis logs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
        <div className="space-y-3 lg:col-span-1 flex flex-col justify-between bg-slate-50/50 p-5 rounded-2xl">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Select Formal Stance</span>
            <div className="flex flex-col gap-2 font-black">
              {(['strong-buy', 'buy', 'watchlist', 'high-risk', 'reject'] as const).map((opt) => {
                const isActive = stance === opt;
                let btnStyle = 'text-slate-600 bg-white hover:bg-slate-100';
                if (isActive) {
                  if (opt === 'strong-buy') btnStyle = 'bg-[#059669] text-white';
                  else if (opt === 'buy') btnStyle = 'bg-blue-600 text-white';
                  else if (opt === 'watchlist') btnStyle = 'bg-amber-600 text-white';
                  else if (opt === 'high-risk') btnStyle = 'bg-purple-600 text-white';
                  else if (opt === 'reject') btnStyle = 'bg-rose-600 text-white';
                }

                return (
                  <button
                    key={opt} onClick={() => setStance(opt)}
                    className={`w-full py-2 px-3.5 rounded-xl text-left text-xs transition-all cursor-pointer outline-none flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt.replace('-', ' ').toUpperCase()}</span>
                    {isActive && <span className="text-[8px] font-bold font-mono tracking-widest leading-none uppercase">ACTIVE</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#F1F5F9]/40 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-sans">VC Consensus Stance</span>
                <span className="text-lg font-black text-slate-900 block mt-1">{stanceData.label}</span>
              </div>
              <div className="bg-white p-4 rounded-xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-sans">AI Confidence Score</span>
                <span className="text-lg font-black text-slate-805 block mt-1">{stanceData.confidence}%</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              <strong className="text-slate-900 font-bold">Consensus Decision:</strong> {stanceData.reasoning}
            </p>
          </div>

          <div className="pt-6 border-t border-slate-200/50 mt-6 flex justify-between items-center bg-white/50 p-4 rounded-xl">
            <span className="text-[9px] font-mono text-slate-450 font-bold">SECURE BLOCKCHAIN LEDGER LEDGER_PASS_A1</span>
            <button 
              onClick={() => alert(`Strategic Deal Logged: Commit target execution stance of [${stanceData.label}] for ${activeStartup.name}.`)}
              className="px-4 py-2 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer outline-none shrink-0"
            >
              Commit Deal Ledger Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT EXPORT
// ==========================================
export default function FundingAnalytics() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('veridian-ai');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Categories list computed dynamically
  const categories = useMemo(() => {
    const list = new Set(STARTUP_PRESETS.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filtered presets based on search string and categories selector
  const filteredPresets = useMemo(() => {
    return STARTUP_PRESETS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             p.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             p.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  // Custom Sandbox simulator coefficients
  const [customName, setCustomName] = useState<string>('Apex Autonomous Lab');
  const [customSubcategory, setCustomSubcategory] = useState<string>('Adaptive Deep Physical Models');
  const [customRevenue, setCustomRevenue] = useState<number>(11.5); 
  const [customGrowth, setCustomGrowth] = useState<number>(16.4); 
  const [customTAM, setCustomTAM] = useState<number>(32.0); 
  const [customBurnRate, setCustomBurnRate] = useState<number>(4.2); 
  const [customMultiple, setCustomMultiple] = useState<number>(14.5); 
  const [customFunded, setCustomFunded] = useState<number>(22.0); 
  const [customCustomers, setCustomCustomers] = useState<number>(920);

  // Retrieve active selected startup profile from data presets
  const activePreset = useMemo(() => {
    return STARTUP_PRESETS.find(p => p.id === selectedPresetId) || STARTUP_PRESETS[0];
  }, [selectedPresetId]);

  // Blend current active preset or custom sandbox simulator values
  const activeStartup = useMemo(() => {
    if (isCustomMode) {
      return {
        id: 'sandbox-custom',
        name: customName,
        category: 'SaaS Frontier AI',
        subcategory: customSubcategory,
        description: 'Custom configuration generated via the interactive GraphOne sandbox modeling console. Fully customized metrics, tam, and values.',
        logo: '⚡',
        annualRevenue: customRevenue,
        monthlyGrowthRate: customGrowth,
        activeCustomers: customCustomers,
        burnRate: customBurnRate,
        fundingRaised: customFunded,
        tam: customTAM,
        valuationMultiple: customMultiple,
        confidenceBase: 91,
        competitors: [
          { name: 'Incumbent Systems', valuation: 15000, growth: 9, position: 'Dominant Entity' },
          { name: 'Emergent Node', valuation: 620, growth: 18, position: 'Challenger' },
          { name: 'Frontier Agent', valuation: 140, growth: 22, position: 'Rival Star' }
        ],
        opportunities: [
          'Accelerate deployment of developer-facing self selection sandboxes',
          'Optimize model-distillation vectors to contract hosting bills by 45%',
          'Launch vertical integrations catering to finance sectors'
        ],
        advantages: [
          'Dynamic caching layers enabling unparalleled microcheck response metrics',
          'Flexible SDK footprint accommodating diverse corporate systems'
        ],
        risks: [
          'Intense market competitive pressure for top systems engineers',
          'Accelerating pricing compressions across general Backbones'
        ],
        exitStrategy: 'Projected buy-out or public listing.',
        expectedROI: '10.0x to 14.5x series B investment multiple.'
      };
    }
    return activePreset;
  }, [
    isCustomMode, activePreset, customName, customSubcategory, customRevenue,
    customGrowth, customTAM, customBurnRate, customMultiple, customFunded, customCustomers
  ]);

  // Central valuation metric engine calculations
  const calculatedMetrics = useMemo(() => {
    const rev = activeStartup.annualRevenue;
    const growth = activeStartup.monthlyGrowthRate;
    const mult = activeStartup.valuationMultiple;
    const tam = activeStartup.tam;
    const burn = activeStartup.burnRate;

    // Compounded modifier representing valuation velocity
    const compoundModifier = 1 + (growth / 100);
    const rawVal = rev * mult * Math.min(Math.max(compoundModifier, 0.85), 2.4);
    const estimatedValuation = Math.round(rawVal * 10) / 10;

    // Operating margin buffer penalty
    const burnProportion = burn / rev;
    const penalty = burnProportion > 1.3 ? -6 : burnProportion < 0.25 ? 4 : 0;
    const tamBonus = tam > 50 ? 3 : tam < 8 ? -4 : 0;
    const confidenceScore = Math.min(Math.max(Math.round(activeStartup.confidenceBase + penalty + tamBonus), 65), 98);

    // Dynamic AI Investment Rating (0-100 VC index score)
    const growthFactorContrib = Math.min(growth * 2.6, 42);
    const multipleEfficiencyFactor = Math.min((32 - mult) * 1.3, 22);
    const tamFactor = Math.min((tam / 95) * 20, 20);
    const activeRetentionFactor = Math.min((activeStartup.activeCustomers / 1200) * 16, 16);
    const aiInvestmentScore = Math.min(Math.max(Math.round(22 + growthFactorContrib + multipleEfficiencyFactor + tamFactor + activeRetentionFactor), 35), 99);

    // Stance classification
    let recommendationBadge = 'Buy';
    let recommendationStyle = 'text-[#2563EB] bg-[#EFF6FF]';
    if (aiInvestmentScore >= 91) {
      recommendationBadge = 'Strong Buy';
      recommendationStyle = 'text-[#059669] bg-[#ECFDF5]';
    } else if (aiInvestmentScore < 76 && aiInvestmentScore >= 62) {
      recommendationBadge = 'Neutral Hold';
      recommendationStyle = 'text-[#D97706] bg-[#FEF3C7]';
    } else if (aiInvestmentScore < 62) {
      recommendationBadge = 'Speculative';
      recommendationStyle = 'text-[#DC2626] bg-[#FEF2F2]';
    }

    const successProbability = Math.min(Math.max(Math.round(aiInvestmentScore * 0.96), 50), 97);
    const riskLevel = aiInvestmentScore >= 89 ? 'Low-Medium' : aiInvestmentScore >= 78 ? 'Moderate' : 'Elevated';
    
    // Growth multiplier outcomes
    const compoundMultiplier = Math.round(( (growth * 0.42) + (tam / rev) * 0.08 + (28 - mult) * 0.32 ) * 10) / 10;
    const expectedROI = `${Math.max(compoundMultiplier, 2.5).toFixed(1)}x - ${Math.max(Math.round(compoundMultiplier * 1.6), 5).toFixed(1)}x Projected`;

    return {
      estimatedValuation,
      confidenceScore,
      aiInvestmentScore,
      recommendationBadge,
      recommendationStyle,
      successProbability,
      riskLevel,
      expectedROI
    };
  }, [activeStartup]);

  const handleToggleSandbox = (useCustom: boolean) => {
    setIsCustomMode(useCustom);
    if (useCustom) {
      setCustomName(activePreset.name + " Sandbox");
      setCustomSubcategory(activePreset.subcategory);
      setCustomRevenue(activePreset.annualRevenue);
      setCustomGrowth(activePreset.monthlyGrowthRate);
      setCustomTAM(activePreset.tam);
      setCustomBurnRate(activePreset.burnRate);
      setCustomMultiple(activePreset.valuationMultiple);
      setCustomFunded(activePreset.fundingRaised);
      setCustomCustomers(activePreset.activeCustomers);
    }
  };

  const handleSelectStartupId = (id: string) => {
    setSelectedPresetId(id);
    setIsCustomMode(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />
      <main className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="space-y-8 px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 py-8 pb-16 max-w-[1600px] mx-auto">
      {/* Executive Header Controls */}
      <div id="executive-control-panel" className="bg-white rounded-3xl p-6 space-y-6 shadow-sm text-left">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-100/60">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#2563EB] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> High-Velocity Selection Engine
            </span>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Venture Intelligence Portal</h2>
            <p className="text-xs text-slate-500">Real-time risk triage, cash simulation, and comprehensive syndicate consensus modeling.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleToggleSandbox(true)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer outline-none ${
                isCustomMode
                  ? 'bg-[#059669] text-white shadow-md shadow-emerald-200'
                  : 'bg-emerald-50 text-[#059669] hover:bg-emerald-100/70'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 shrink-0" />
              <span>Interactive Sandbox Simulator</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Widget 1: Target select and search */}
          <div className="p-5 bg-slate-50/50 rounded-2xl space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block font-mono">01 // Target Select</span>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">Interactive</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Select a startup from the searchable index to reload full diagnostics.</p>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs">🔍</span>
                <input
                  type="text"
                  placeholder="Filter targets by name..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setIsCustomMode(false);
                  }}
                  className="w-full pl-8 pr-8 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-205 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500/20 shadow-2xs outline-none"
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm('')} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-650 text-xs">✕</button>
                )}
              </div>

              <div className="relative">
                <select
                  value={isCustomMode ? 'sandbox-custom' : selectedPresetId}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === 'sandbox-custom') {
                      handleToggleSandbox(true);
                    } else {
                      handleSelectStartupId(val);
                    }
                  }}
                  className="w-full appearance-none px-4 py-2.5 bg-white border border-slate-205 text-xs font-bold text-slate-800 rounded-xl pr-10 focus:outline-none shadow-2xs cursor-pointer outline-none"
                >
                  {isCustomMode && <option value="sandbox-custom">⚡ Apex Autonomous Lab (Sandbox)</option>}
                  {STARTUP_PRESETS.filter(p => 
                    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.logo} {preset.name} ({preset.category})
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 text-xs font-bold">▼</div>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wide">Suggested Hot Targets:</span>
              <div className="flex flex-wrap gap-1">
                {[
                  { id: 'veridian-ai', logo: '🤖', name: 'Veridian' },
                  { id: 'aether-bio', logo: '🧬', name: 'Aether' },
                  { id: 'sentinel-robotics', logo: '🦾', name: 'Sentinel' },
                  { id: 'solaris-fusion', logo: '⚛️', name: 'Solaris' }
                ].map((hl) => (
                  <button
                    key={hl.id} onClick={() => handleSelectStartupId(hl.id)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition flex items-center gap-1 cursor-pointer outline-none ${
                      selectedPresetId === hl.id && !isCustomMode
                        ? 'bg-blue-600 text-white shadow-3xs'
                        : 'bg-white hover:bg-slate-100 text-slate-605 border border-slate-150'
                    }`}
                  >
                    <span>{hl.logo}</span>
                    <span>{hl.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Widget 2: SECTOR ALPHA HEAT INDEX */}
          <div className="p-5 bg-slate-50/50 rounded-2xl space-y-4 flex flex-col justify-between text-left">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block font-mono">02 // Sector Density</span>
                <span className="text-[10px] font-bold text-indigo-750 bg-indigo-50 px-2 py-0.5 rounded uppercase">Heat Metric</span>
              </div>
              <p className="text-[11px] text-slate-505 font-medium leading-normal">Active deal coordinates tracked. Select a sector pill to instantly isolate target profiles.</p>
            </div>

            <div className="space-y-2 max-h-[140px] overflow-y-auto select-none scrollbar-none">
              {['All', 'Enterprise Automation', 'Bio-Computing', 'Information Tech', 'Cybersecurity', 'Climate-Tech', 'SpaceTech'].map((cat) => {
                const count = cat === 'All' 
                  ? STARTUP_PRESETS.length 
                  : STARTUP_PRESETS.filter(p => p.category === cat).length;
                const percentage = Math.round((count / STARTUP_PRESETS.length) * 100);
                const isSelected = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsCustomMode(false);
                      if (cat !== 'All') {
                        const firstInCat = STARTUP_PRESETS.find(p => p.category === cat);
                        if (firstInCat) setSelectedPresetId(firstInCat.id);
                      }
                    }}
                    className={`w-full p-2 rounded-xl transition text-left flex items-center justify-between gap-3 text-[10px] font-bold border-none cursor-pointer outline-none ${
                      isSelected ? 'bg-slate-900 text-white shadow-3xs' : 'bg-white hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span className="truncate">{cat === 'All' ? '📁 Aggregate All Sectors' : cat}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[9px] font-mono opacity-70">{percentage}%</span>
                      <span className="text-[9px] font-mono opacity-85">{count} Deals</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Widget 3: VENTURE MACRO INDEX INDICATOR */}
          <div className="p-5 bg-slate-50/50 rounded-2xl space-y-4 flex flex-col justify-between text-left">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block font-mono font-sans">03 // Global Yield Pulse</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase font-mono">MEDIAN: 14.5x</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Core benchmarks compiled across live enterprise cohorts.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 pb-1">
              <div className="bg-white p-3 rounded-xl">
                <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest block font-sans">Liquid Dry Powder</span>
                <strong className="text-sm font-black text-slate-800 font-mono block">$9.4B</strong>
              </div>
              <div className="bg-white p-3 rounded-xl">
                <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest block font-sans">Active Audited Cap</span>
                <strong className="text-sm font-black text-slate-805 font-mono block">$2.45B</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Stats highlight box */}
      <div id="sovereign-target-highlight" className="bg-white rounded-3xl p-6 shadow-sm relative overflow-hidden text-left">
        <div className="absolute right-0 top-0 -mt-16 -mr-16 w-52 h-52 bg-slate-50/70 rounded-full blur-xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider inline-flex items-center gap-1 shadow-3xs ${calculatedMetrics.recommendationStyle}`}>
              <Award className="w-3.5 h-3.5" /> AI HIGHLIGHT: {calculatedMetrics.recommendationBadge}
            </span>
            <div>
              <h2 className="text-2xl font-black text-slate-909 tracking-tight leading-none">{activeStartup.name}</h2>
              <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wide mt-1.5">
                {activeStartup.category} • {activeStartup.subcategory}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl font-semibold">
              {activeStartup.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 font-sans">
            <div className="bg-slate-50 p-4.5 rounded-2xl min-w-[140px]">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">AI VALUATION</span>
              <strong className="text-2xl font-black text-slate-800 font-mono">${calculatedMetrics.estimatedValuation}M</strong>
            </div>
            <div className="bg-slate-50 p-4.5 rounded-2xl min-w-[100px]">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">VC CONFIDENCE SCORE</span>
              <div className="flex items-baseline gap-0.5 mt-1.5 leading-none">
                <strong className="text-2xl font-black text-slate-800 font-mono">{calculatedMetrics.aiInvestmentScore}</strong>
                <span className="text-[10px] text-slate-400 font-bold">/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sandbox controller if custom mode */}
      {isCustomMode && (
        <div id="interactive-sandbox-panel" className="bg-[#ECFDF5]/40 rounded-3xl p-6 shadow-sm space-y-6 text-left">
          <div className="flex items-center justify-between pb-3">
            <span className="px-2 py-0.5 rounded bg-[#D1FAE5] text-[#059669] text-[9px] font-bold uppercase tracking-widest">Active Configuration</span>
            <button onClick={() => handleToggleSandbox(false)} className="text-xs font-bold text-slate-400 hover:text-slate-605">Reset to Preset &times;</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white/70 p-6 rounded-2xl">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Interactive Startup Name</label>
                <input 
                  type="text" value={customName} onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-205 text-xs text-slate-800 font-bold focus:outline-none bg-white shadow-2xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Subcategory Target Segment</label>
                <input 
                  type="text" value={customSubcategory} onChange={(e) => setCustomSubcategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-205 text-xs text-slate-800 font-bold focus:outline-none bg-white shadow-2xs"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Annual Runrate (ARR):</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">${customRevenue.toFixed(1)}M</strong>
                </div>
                <input type="range" min="0.5" max="120.0" step="0.5" value={customRevenue} onChange={(e) => setCustomRevenue(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer animate-none" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Monthly Growth Rate:</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">+{customGrowth.toFixed(1)}%</strong>
                </div>
                <input type="range" min="1.0" max="60.0" step="0.5" value={customGrowth} onChange={(e) => setCustomGrowth(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer animate-none" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Base Multiple:</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">{customMultiple.toFixed(1)}x Multiple</strong>
                </div>
                <input type="range" min="3.0" max="45.0" step="0.5" value={customMultiple} onChange={(e) => setCustomMultiple(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer animate-none" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Total Opportunity (TAM):</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">${customTAM.toFixed(1)}B Size</strong>
                </div>
                <input type="range" min="1.0" max="200.0" step="1.0" value={customTAM} onChange={(e) => setCustomTAM(parseFloat(e.target.value))} className="w-full accent-emerald-600 cursor-pointer animate-none" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Render subcomponents locally now */}
      <CommandCenter 
        activeStartup={activeStartup} 
        onSelectStartup={handleSelectStartupId}
        allStartups={STARTUP_PRESETS}
      />

      <IntelligenceEngine 
        activeStartup={activeStartup} 
        calculatedMetrics={calculatedMetrics}
      />

      <ThesisGenerator activeStartup={activeStartup} />

      <EcosystemMap activeStartup={activeStartup} allStartups={STARTUP_PRESETS} />

      <CompsAnalysis activeStartup={activeStartup} allStartups={STARTUP_PRESETS} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SimulationLab activeStartup={activeStartup} />
        <MarketFeed />
      </div>

      <PredictiveAnalytics 
        activeStartup={activeStartup} 
        calculatedMetrics={calculatedMetrics}
      />

      <DueDiligenceWorkspace activeStartup={activeStartup} />

      <DecisionCenter 
        activeStartup={activeStartup} 
        calculatedMetrics={calculatedMetrics}
      />
        </div>
      </main>
      <Footer />
    </div>
  );
}
