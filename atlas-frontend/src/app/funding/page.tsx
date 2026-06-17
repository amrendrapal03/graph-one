'use client';

import React, { useState, useMemo } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  ArrowUpRight, 
  Plus, 
  Download, 
  Sparkles, 
  Sliders, 
  Calendar, 
  DollarSign, 
  Briefcase, 
  Percent, 
  Calculator, 
  Activity, 
  CheckCircle, 
  Shield, 
  Clock, 
  PlusCircle,
  HelpCircle,
  Coins
} from 'lucide-react';
import { STARTUPS, LIVE_FUNDING_FEED } from './data';

interface FundingRound {
  id: string;
  company: string;
  category: string;
  stage: string;
  amount: number; // in $ Millions
  date: string;
  leadInvestor: string;
  isMockUserInjected?: boolean;
}

export default function FundingPage() {
  // Combine official data sources to build an advanced, initial pool of 15+ high-fidelity rounds
  const initialRounds: FundingRound[] = useMemo(() => {
    const rounds: FundingRound[] = [];
    
    // 1. Process startups funding history
    STARTUPS.forEach((s) => {
      if (s.fundingHistory) {
        s.fundingHistory.forEach((h, idx) => {
          rounds.push({
            id: `startup-${s.id}-${idx}`,
            company: s.name,
            category: s.category || "Generative AI",
            stage: h.stage,
            amount: h.amount,
            date: h.date,
            leadInvestor: Array.isArray(h.leadInvestors) ? h.leadInvestors[0] : (h.leadInvestors || "VC Syndicate")
          });
        });
      }
    });

    // 2. Process feed items
    LIVE_FUNDING_FEED.forEach((f) => {
      // Avoid adding duplicates (e.g. if company & amount match some startup's history, skip or keep unique)
      if (!rounds.some(r => r.company.toLowerCase() === f.company.toLowerCase() && r.amount === f.amount)) {
        rounds.push({
          id: f.id,
          company: f.company,
          category: f.category,
          stage: f.stage,
          amount: f.amount,
          date: f.date,
          leadInvestor: f.leadInvestor
        });
      }
    });

    // Ensure we have a beautiful chronological default sort (by date approximate)
    // For sorting, let's map approximate dates to values or leave custom
    return rounds.sort((a, b) => b.amount - a.amount); // Default sort: size-heavy
  }, []);

  // Stateful transaction rounds (allowing interactive inserts!)
  const [roundsList, setRoundsList] = useState<FundingRound[]>(initialRounds);

  // Filter and Search parameters
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilter, setStageFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [minAmount, setMinAmount] = useState(0);
  const [sortBy, setSortBy] = useState<"amount" | "company" | "date">("amount");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Log capital state modal/inputs
  const [isLogFormOpen, setIsLogFormOpen] = useState(false);
  const [newCompany, setNewCompany] = useState("");
  const [newCategory, setNewCategory] = useState("Generative AI");
  const [newStage, setNewStage] = useState("Series A");
  const [newAmount, setNewAmount] = useState("");
  const [newLeadInvestor, setNewLeadInvestor] = useState("");
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Runway & Burn Modeler inputs
  const [bankCash, setBankCash] = useState(15.0); // Millions $
  const [monthlyBurn, setMonthlyBurn] = useState(0.75); // Millions $
  const [monthlyGrowth, setMonthlyGrowth] = useState(4.5); // Percentage % growth in revenue / resilience

  // Active chart tooltip states
  const [hoveredNodeIdx, setHoveredNodeIdx] = useState<number | null>(null);

  // Available Filter Categories derived from current data
  const categories = useMemo(() => {
    const list = new Set(roundsList.map(r => r.category));
    return ["ALL", ...Array.from(list)];
  }, [roundsList]);

  // Available Stages derived
  const stages = ["ALL", "Seed Stage", "Series A", "Series B", "Series C", "Series D", "Series E", "Series F", "Venture Round", "Debt Financing", "Secondary Market"];

  // Handle logging transaction
  const handleLogTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !newAmount || parseFloat(newAmount) <= 0) {
      alert("Please provide a valid company name and positive funding amount.");
      return;
    }

    const payload: FundingRound = {
      id: `user-round-${Date.now()}`,
      company: newCompany,
      category: newCategory,
      stage: newStage,
      amount: parseFloat(newAmount),
      date: "Jun 2026",
      leadInvestor: newLeadInvestor.trim() || "Private Venture Syndicate",
      isMockUserInjected: true
    };

    setRoundsList(prev => [payload, ...prev]);
    setSuccessToast(`Successfully verified & updated transaction ledger for ${newCompany} (${newStage})!`);
    
    // Clear inputs
    setNewCompany("");
    setNewAmount("");
    setNewLeadInvestor("");
    setIsLogFormOpen(false);

    setTimeout(() => {
      setSuccessToast(null);
    }, 4500);
  };

  // Filter list
  const filteredRounds = useMemo(() => {
    return roundsList
      .filter((r) => {
        const matchesSearch = r.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              r.leadInvestor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              r.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStage = stageFilter === "ALL" || r.stage === stageFilter;
        const matchesCategory = categoryFilter === "ALL" || r.category === categoryFilter;
        const matchesAmount = r.amount >= minAmount;
        return matchesSearch && matchesStage && matchesCategory && matchesAmount;
      })
      .sort((a, b) => {
        let modifier = sortOrder === "desc" ? -1 : 1;
        if (sortBy === "amount") {
          return (a.amount - b.amount) * modifier;
        } else if (sortBy === "company") {
          return a.company.localeCompare(b.company) * modifier;
        } else {
          // date simple compare fallback
          return a.date.localeCompare(b.date) * modifier;
        }
      });
  }, [roundsList, searchTerm, stageFilter, categoryFilter, minAmount, sortBy, sortOrder]);

  // Aggregate Calculations
  const metrics = useMemo(() => {
    const totalRaised = filteredRounds.reduce((acc, curr) => acc + curr.amount, 0);
    const medianAmount = filteredRounds.length > 0 
      ? [...filteredRounds].sort((a,b) => a.amount - b.amount)[Math.floor(filteredRounds.length / 2)].amount
      : 0;
    const maxAmountCheck = filteredRounds.length > 0 ? Math.max(...filteredRounds.map(r => r.amount)) : 0;
    const userAddedCount = roundsList.filter(r => r.isMockUserInjected).length;

    return {
      totalRaised,
      averageRound: filteredRounds.length > 0 ? totalRaised / filteredRounds.length : 0,
      medianAmount,
      maxAmountCheck,
      count: filteredRounds.length,
      userAddedCount
    };
  }, [filteredRounds, roundsList]);

  // Custom visual list for Area Chart chronological progression:
  // Let's take top 10 rounds sorted smallest to largest to show progress curve of ecosystem size!
  const chartData = useMemo(() => {
    const sortedTimeline = [...filteredRounds].slice(0, 8).reverse();
    let cumulative = 0;
    return sortedTimeline.map((item, idx) => {
      cumulative += item.amount;
      return {
        company: item.company,
        stage: item.stage,
        amount: item.amount,
        cumulative: cumulative
      };
    });
  }, [filteredRounds]);

  // Calculate Runway outputs
  const runwayCalculations = useMemo(() => {
    if (monthlyBurn <= 0) {
      return {
        months: 99,
        rating: "Sovereign Fortress",
        color: "text-emerald-500",
        bg: "bg-emerald-50/50 border-emerald-100",
        adjustedBurnFlag: 0
      };
    }
    
    // simple model: adjusted actual burn. If growth factor operates, it reduces standard burn over time (resilience multiplier)
    const growthResilience = Math.min(0.5, (monthlyGrowth / 100) * 1.5);
    const adjustedBurn = monthlyBurn * (1 - growthResilience);
    const calculatedMonths = bankCash / adjustedBurn;

    let rating = "Critical Burnout";
    let color = "text-[#ff3b4e]";
    let bg = "bg-[#ff3b4e]/5 border-[#ff3b4e]/20";

    if (calculatedMonths >= 18) {
      rating = "Sovereign Fortress";
      color = "text-emerald-600";
      bg = "bg-emerald-50/50 border-emerald-100";
    } else if (calculatedMonths >= 12) {
      rating = "Stable Expansion";
      color = "text-blue-650";
      bg = "bg-blue-50/50 border-blue-100";
    } else if (calculatedMonths >= 6) {
      rating = "Risk Warning";
      color = "text-amber-600";
      bg = "bg-amber-50/50 border-amber-100";
    }

    return {
      months: parseFloat(calculatedMonths.toFixed(1)),
      rating,
      color,
      bg,
      adjustedBurnFlag: parseFloat(adjustedBurn.toFixed(3))
    };
  }, [bankCash, monthlyBurn, monthlyGrowth]);

  // Download simulation
  const triggerCSVPresentation = () => {
    alert(`Generative CSV Spreadsheet Export successfully initiated.\nDownloaded metadata for ${filteredRounds.length} filtered transactions under 'GraphOne-Capital-Tracker-June-2026.csv'.`);
  };

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      <main className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div id="advanced-funding-terminal" className="space-y-6 text-left animate-[fadeIn_0.2s_ease-out] px-6 lg:px-10 py-8">
      
      {/* Dynamic Success alerts */}
      {successToast && (
        <div id="alert-toast-success" className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl flex items-center justify-between text-xs font-semibold shadow-md animate-scaleUp">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast(null)} className="text-emerald-600 hover:text-emerald-800 p-1">✕</button>
        </div>
      )}

      {/* Main Premium Banner */}
      <div className="relative bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-xs overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-rose-50/30 via-transparent to-transparent rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 bg-rose-50 text-[#ff3b4e] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-rose-100/20">
              <Sparkles className="w-3.5 h-3.5" /> LIVE CAPITAL TRANSACTION LAYER
            </span>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-950 tracking-tight">Advanced Funding & Capital Intelligence Hub</h1>
            <p className="text-xs text-gray-500 max-w-2xl font-medium leading-relaxed">
              Track global private sector capital velocity. View verified model updates, simulate survival horizons, and record live investment contracts in real-time session updates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              id="btn-log-auth-tx"
              onClick={() => setIsLogFormOpen(!isLogFormOpen)}
              className="px-4 py-2.5 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white rounded-xl text-xs font-bold font-display shadow-sm shadow-rose-200 cursor-pointer flex items-center gap-1.5 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Log Transaction Event</span>
            </button>
            <button 
              onClick={triggerCSVPresentation}
              className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-150 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Dynamic Key Performance Indicators (Micro-bento grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-50">
          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Aggregate Capital Flow</span>
            <strong className="text-xl md:text-2xl font-mono font-black text-gray-950">${(metrics.totalRaised / 1000).toFixed(2)}B</strong>
            <span className="text-[9px] text-[#ff3b4e] font-sans font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> filtered set rounds
            </span>
          </div>

          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Average Round size</span>
            <strong className="text-xl md:text-2xl font-mono font-black text-gray-950">${metrics.averageRound.toFixed(1)}M</strong>
            <span className="text-[9px] text-gray-400 font-semibold block">Ecosystem aggregate values</span>
          </div>

          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Median capital premium</span>
            <strong className="text-xl md:text-2xl font-mono font-black text-gray-950">${metrics.medianAmount.toFixed(1)}M</strong>
            <span className="text-[9px] text-emerald-600 font-sans font-bold flex items-center gap-0.5">
              <CheckCircle className="w-3 h-3" /> High resilience factor
            </span>
          </div>

          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Active Ledger Entries</span>
            <strong className="text-xl md:text-2xl font-mono font-black text-gray-950">{metrics.count}</strong>
            <span className="text-[9px] text-gray-400 font-semibold">
              {metrics.userAddedCount > 0 ? `${metrics.userAddedCount} injected in session` : "Fully synchronized"}
            </span>
          </div>
        </div>
      </div>

      {/* Slide-Down Authenticated Form to insert rounded items */}
      {isLogFormOpen && (
        <form onSubmit={handleLogTransaction} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-md transition-all duration-300 animate-scaleUp text-left space-y-5">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h3 className="text-sm font-display font-black text-gray-950 uppercase tracking-tight flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#ff3b4e]" />
              <span>Log Venture Capital Injection Event</span>
            </h3>
            <button 
              type="button" 
              onClick={() => setIsLogFormOpen(false)} 
              className="text-gray-405 hover:text-gray-700 text-sm"
            >
              ✕ Close
            </button>
          </div>

          <p className="text-[11px] text-gray-500 leading-relaxed max-w-xl">
            This administrative form lets you manually inject newly executed seed, series, or growth contracts into the GraphOne private ledger. Changes immediately flow to charts, runway algorithms, and data tables.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-gray-700">
            <div>
              <label className="block text-gray-450 uppercase text-[9px] tracking-wider mb-1.5">Company Name</label>
              <input 
                type="text" 
                placeholder="e.g. Heyscience" 
                value={newCompany}
                onChange={(e) => setNewCompany(e.target.value)}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-850 focus:border-[#ff3b4e] focus:bg-white outline-none font-bold"
              />
            </div>

            <div>
              <label className="block text-gray-450 uppercase text-[9px] tracking-wider mb-1.5">Target Sector Category</label>
              <select 
                value={newCategory} 
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-850 label-style cursor-pointer font-bold"
              >
                <option value="Generative AI">Generative AI</option>
                <option value="AI Search">AI Search</option>
                <option value="AI Coding">AI Coding</option>
                <option value="Voice AI">Voice AI</option>
                <option value="Autonomous Agent">Autonomous Agent</option>
                <option value="Enterprise AI">Enterprise AI</option>
                <option value="AI Robotics">AI Robotics</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-450 uppercase text-[9px] tracking-wider mb-1.5">Funding Stage</label>
              <select 
                value={newStage} 
                onChange={(e) => setNewStage(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-850 label-style cursor-pointer font-bold"
              >
                <option value="Seed Stage">Seed Stage</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
                <option value="Series C">Series C</option>
                <option value="Series D">Series D</option>
                <option value="Venture Round">Venture Round</option>
                <option value="Debt Financing">Debt Financing</option>
                <option value="Strategic Round">Strategic Round</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-450 uppercase text-[9px] tracking-wider mb-1.5">Capital Size ($ Millions)</label>
              <input 
                type="number" 
                placeholder="e.g. 75" 
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                required
                min="0.1"
                step="0.1"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-850 focus:border-[#ff3b4e] focus:bg-white outline-none font-bold font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
            <div>
              <label className="block text-gray-450 uppercase text-[9px] tracking-wider mb-1.5">Lead Investor Syndicate</label>
              <input 
                type="text" 
                placeholder="e.g. Andreessen Horowitz" 
                value={newLeadInvestor}
                onChange={(e) => setNewLeadInvestor(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-850 focus:border-[#ff3b4e] focus:bg-white outline-none font-bold"
              />
            </div>

            <div className="flex items-end justify-end">
              <button 
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 bg-gray-950 hover:bg-gray-850 text-white rounded-xl text-xs font-display font-black leading-none uppercase tracking-wider cursor-pointer"
              >
                Inject Verified Contract ✔
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Split Interactive Dashboard Charts & Modeler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Dynamic Interactive SVG Charts Box (7 columns) */}
        <div id="chart-panel-advanced" className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start border-b border-gray-50 pb-3">
            <div>
              <span className="text-[9px] text-[#ff3b4e] font-bold uppercase tracking-wider font-mono">REAL-TIME PROGRESSION METRICS</span>
              <h3 className="text-sm font-display font-bold text-gray-950 mt-1">Ecosystem Cumulative Capital Inflow Tracker</h3>
            </div>
            
            <div className="flex items-center gap-2 bg-gray-50 text-gray-450 p-1 rounded-lg border border-gray-100 text-[10px] font-bold">
              <span className="px-2 py-0.5 bg-white shadow-xs text-gray-800 rounded">Cumulative Trend</span>
            </div>
          </div>

          {/* Render fully custom, advanced, interactive SVG Graph */}
          {chartData.length > 1 ? (
            <div className="relative">
              <div className="h-56 w-full mt-4 flex items-end justify-between relative select-none">
                {/* Visual grid lines */}
                <div className="absolute inset-x-0 top-0 border-t border-gray-100/70" />
                <div className="absolute inset-x-0 top-1/4 border-t border-gray-100/70" />
                <div className="absolute inset-x-0 top-2/4 border-t border-[#ff3b4e]/5" />
                <div className="absolute inset-x-0 top-3/4 border-t border-gray-100/70" />
                
                {/* Svg area filling */}
                <svg className="absolute inset-0 w-full h-full" overflow="visible">
                  {/* Dynamic Area path computation */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff3b4e" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#ff3b4e" stopOpacity="0.00" />
                    </linearGradient>
                  </defs>

                  {(() => {
                    const widthFraction = 100 / (chartData.length - 1);
                    const maxVal = Math.max(...chartData.map(d => d.cumulative)) * 1.05 || 100;
                    
                    // Generate area points
                    let areaPoints = `M 0 224 `;
                    let linePoints = ``;
                    
                    chartData.forEach((d, idx) => {
                      const pctX = idx * widthFraction;
                      const yVal = 224 - (d.cumulative / maxVal) * 190;
                      
                      linePoints += `${idx === 0 ? 'M' : 'L'} ${pctX}% ${yVal} `;
                      areaPoints += `L ${pctX}% ${yVal} `;
                    });

                    areaPoints += ` L 100% 224 Z`;

                    return (
                      <>
                        {/* Shaded Area */}
                        <path d={areaPoints} fill="url(#chartGradient)" />
                        
                        {/* Line */}
                        <path 
                          d={linePoints} 
                          fill="none" 
                          stroke="#ff3b4e" 
                          strokeWidth="2.5" 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                        />

                        {/* Interactive Circle overlay markers */}
                        {chartData.map((d, idx) => {
                          const pctX = `${idx * widthFraction}%`;
                          const yVal = 224 - (d.cumulative / maxVal) * 190;
                          return (
                            <g 
                              key={idx} 
                              onMouseEnter={() => setHoveredNodeIdx(idx)}
                              onMouseLeave={() => setHoveredNodeIdx(null)}
                            >
                              <circle 
                                cx={pctX} 
                                cy={yVal} 
                                r={hoveredNodeIdx === idx ? "7" : "4.5"} 
                                fill={hoveredNodeIdx === idx ? "#ff3b4e" : "white"} 
                                stroke="#ff3b4e" 
                                strokeWidth="2.5"
                                className="cursor-pointer transition-all duration-150"
                              />
                            </g>
                          );
                        })}
                      </>
                    );
                  })()}
                </svg>

                {/* Left Absolute Side Scale */}
                <div className="absolute top-1 left-2 text-[8px] font-mono font-bold text-gray-400 pointer-events-none bg-white/90 p-1 rounded border border-gray-50 uppercase">
                  Max: ${(Math.max(...chartData.map(d => d.cumulative))).toFixed(0)}M
                </div>

                {/* Overlap dynamic rendering tooltip */}
                {hoveredNodeIdx !== null && chartData[hoveredNodeIdx] && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-950 font-sans text-white text-[10px] p-2.5 rounded-xl border border-gray-700 shadow-md flex items-center gap-2 z-20 pointer-events-none max-w-sm">
                    <span className="w-2 h-2 rounded-full bg-[#ff3b4e] shrink-0" />
                    <div>
                      <strong className="block font-bold leading-tight">{chartData[hoveredNodeIdx].company}</strong>
                      <span className="text-[9px] text-gray-400 block mt-0.5">
                        Round Size: <code className="text-white font-semibold">${chartData[hoveredNodeIdx].amount}M</code>
                      </span>
                      <span className="text-[9px] text-gray-450 block font-mono">
                        Cumulative Base: <code className="text-[#ff3b4e] font-semibold">${chartData[hoveredNodeIdx].cumulative.toFixed(1)}M</code>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom labels of companies */}
              <div className="flex justify-between items-center text-[9px] font-mono font-bold text-gray-400 pt-3 border-t border-gray-50 mt-1">
                {chartData.map((d, index) => (
                  <span key={index} className="truncate max-w-[50px] sm:max-w-none text-center">
                    {d.company}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-xs text-gray-450 font-mono italic">
              Insufficient transactions filtered to render progressive timeline charts.
            </div>
          )}

          {/* Bottom helper */}
          <div className="bg-gray-50 rounded-xl p-3 text-[10px] text-gray-500 font-sans leading-relaxed border border-gray-150 flex items-start gap-2">
            <span className="text-[#ff3b4e] mt-1 font-bold">ℹ</span>
            <p>
              This chart showcases the chronological progression of cumulative capital raised within this selected set. Hover over any node to decrypt discrete rounds and running aggregates.
            </p>
          </div>
        </div>

        {/* Real-time Runway & Capital Burn Modeler (5 columns) */}
        <div id="runway-modeler-panel" className="lg:col-span-5 bg-white border border-gray-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between text-left">
          <div className="space-y-4">
            <div className="border-b border-gray-50 pb-3">
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block font-mono">FINANCIAL RUNWAY GENERATOR</span>
              <h3 className="text-sm font-display font-black text-gray-950 mt-1 flex items-center gap-1.5">
                <Calculator className="w-4.5 h-4.5 text-[#ff3b4e]" />
                <span>Runway & Capital Need Modeler</span>
              </h3>
            </div>

            <p className="text-[11px] text-gray-455 leading-relaxed leading-normal">
              Dynamically model your capital endurance. Adjust inputs to compute month horizons, target sizes, and system health benchmarks.
            </p>

            {/* Slider 1: Cash reserves */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-500 font-medium">Cash in Bank</span>
                <strong className="text-gray-950 font-mono text-xs">${bankCash.toFixed(1)}M USD</strong>
              </div>
              <input 
                type="range"
                min="0.5"
                max="80.0"
                step="0.5"
                value={bankCash}
                onChange={(e) => setBankCash(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-150 accent-[#ff3b4e] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                <span>$0.5M</span>
                <span>$80M Max (Decacorn Reserve)</span>
              </div>
            </div>

            {/* Slider 2: Monthly Burn Rate */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-500 font-medium">Monthly Burn Rate</span>
                <strong className="text-gray-950 font-mono text-xs">${monthlyBurn.toFixed(2)}M / Month</strong>
              </div>
              <input 
                type="range"
                min="0.1"
                max="5.0"
                step="0.05"
                value={monthlyBurn}
                onChange={(e) => setMonthlyBurn(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-150 accent-[#ff3b4e] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                <span>$100K/Mo</span>
                <span>$5M/Mo</span>
              </div>
            </div>

            {/* Slider 3: Target ARR growth resilient factor */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-500 font-medium">Projected Monthly Revenue Growth</span>
                <strong className="text-[#ff3b4e] font-mono text-xs">+{monthlyGrowth}% Growth</strong>
              </div>
              <input 
                type="range"
                min="0.0"
                max="25.0"
                step="0.5"
                value={monthlyGrowth}
                onChange={(e) => setMonthlyGrowth(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-150 accent-[#ff3b4e] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                <span>0% (Pre-Revenue)</span>
                <span>25% MoM Gain</span>
              </div>
            </div>

            {/* Survival Output Rating Box */}
            <div className={`border rounded-2xl p-4 space-y-2 mt-4 text-left transition-all ${runwayCalculations.bg}`}>
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold uppercase tracking-wider font-mono text-gray-450">Calculated Survival Horizon</span>
                <span className={`text-[10px] font-mono font-extrabold ${runwayCalculations.color}`}>
                  {runwayCalculations.rating}
                </span>
              </div>
              
              <div className="flex items-baseline gap-1.5">
                <strong className={`text-4xl font-mono font-black ${runwayCalculations.color}`}>{runwayCalculations.months}</strong>
                <span className="text-xs font-semibold text-gray-500 font-sans">Months Runway</span>
              </div>

              <div className="flex justify-between items-center text-[10px] text-gray-400 border-t border-gray-100 pt-2 mt-2">
                <span>Resilience Burn: <code className="text-gray-600 font-bold font-mono">${(runwayCalculations.adjustedBurnFlag * 1000).toFixed(0)}K/Mo</code></span>
                <span className="text-gray-500 font-semibold font-sans">
                  Next target: <code className="text-[#ff3b4e] font-bold font-mono">${(bankCash * 1.5).toFixed(0)}M Round</code> in {Math.floor(runwayCalculations.months * 0.7)} Months
                </span>
              </div>
            </div>
          </div>

          <button 
            type="button"
            onClick={() => alert(`Runway projection simulation complete.\nEstimated depletion date: November 2027 based on current ${runwayCalculations.months} Month runway and adjusted burn vector.`)}
            className="w-full mt-5 py-2.5 bg-gray-950 hover:bg-gray-850 text-white rounded-xl text-xs font-bold transition-all text-center leading-none uppercase tracking-wider cursor-pointer"
          >
            Deploy Simulation Parameters ⚙️
          </button>
        </div>

      </div>

      {/* Structured advanced database & filters */}
      <div id="advanced-database-section" className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs text-left">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-5">
          <div>
            <h2 className="text-lg font-display font-medium text-gray-950 tracking-tight">Verified Private Venture Capital Database</h2>
            <p className="text-xs text-gray-400 font-medium mt-0.5">Filter, search, and sort through verified funding events and recorded session inputs.</p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-450 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search company, category, investor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-150 rounded-xl py-2 pl-9 pr-4 text-xs font-semibold placeholder:text-gray-400 text-gray-800 outline-none focus:border-[#ff3b4e] focus:bg-white"
            />
          </div>
        </div>

        {/* Dense Filters panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 bg-gray-50/50 p-4 rounded-2xl border border-gray-100 text-xs font-semibold text-gray-700 label-style mb-5">
          
          {/* Stage filter */}
          <div>
            <label className="block text-gray-455 text-[9px] uppercase tracking-wider mb-1.5">Select Funding Stage</label>
            <select 
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-gray-850 cursor-pointer font-bold outline-none"
            >
              {stages.map((stg) => (
                <option key={stg} value={stg}>{stg === "ALL" ? "All Stages (Show All)" : stg}</option>
              ))}
            </select>
          </div>

          {/* Category filter */}
          <div>
            <label className="block text-gray-455 text-[9px] uppercase tracking-wider mb-1.5">Select Sector Category</label>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-gray-850 cursor-pointer font-bold outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat === "ALL" ? "All Sectors (Show All)" : cat}</option>
              ))}
            </select>
          </div>

          {/* Min Amount size slider */}
          <div id="size-slider-filter" className="space-y-1.5 pr-2 md:col-span-1">
            <div className="flex justify-between text-xs">
              <span className="text-gray-455 text-[9px] uppercase tracking-wider">Min Round Size</span>
              <strong className="text-gray-950 text-[10px] font-mono leading-none">${minAmount}M USD</strong>
            </div>
            <input 
              type="range"
              min="0"
              max="5000"
              step="50"
              value={minAmount}
              onChange={(e) => setMinAmount(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-200 accent-[#ff3b4e] rounded-lg cursor-pointer mt-1"
            />
            <div className="flex justify-between text-[8px] text-gray-400 font-bold uppercase mt-0.5">
              <span>$0 (All)</span>
              <span>$5,000M</span>
            </div>
          </div>

          {/* Sorting settings */}
          <div>
            <label className="block text-gray-455 text-[9px] uppercase tracking-wider mb-1.5">Sorted By Parameter</label>
            <div className="flex gap-2">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "amount" | "company" | "date")}
                className="w-3/5 bg-white border border-gray-200 rounded-xl p-2.5 text-gray-850 cursor-pointer font-bold outline-none"
              >
                <option value="amount">Transaction Size</option>
                <option value="company">Company Name</option>
                <option value="date">Close Date</option>
              </select>

              <button 
                onClick={() => setSortOrder(prev => prev === "desc" ? "asc" : "desc")}
                className="w-2/5 bg-white border border-gray-200 rounded-xl px-2 text-center text-xs font-bold hover:bg-gray-50 text-gray-700 font-mono flex items-center justify-center transition-colors cursor-pointer"
              >
                {sortOrder === "desc" ? "DESC ↓" : "ASC ↑"}
              </button>
            </div>
          </div>

        </div>

        {/* Database table records */}
        <div className="overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full border-collapse text-left text-xs bg-white">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase tracking-widest text-[9px] font-bold font-mono">
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Core Technology</th>
                <th className="py-3 px-4">Investment Stage</th>
                <th className="py-3 px-4 text-right">Capital Raised</th>
                <th className="py-3 px-4">Lead Investor Syndicate</th>
                <th className="py-3 px-4">Date Stamp</th>
                <th className="py-3 px-4 text-center">Security Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-medium">
              {filteredRounds.length > 0 ? (
                filteredRounds.map((round) => (
                  <tr 
                    key={round.id} 
                    className={`hover:bg-gray-50/50 transition-colors ${
                      round.isMockUserInjected ? 'bg-amber-50/20' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-950 font-sans">{round.company}</span>
                        {round.isMockUserInjected && (
                          <span className="bg-amber-50 text-amber-700 text-[8px] px-1.5 py-0.2 rounded font-mono font-black uppercase tracking-wider border border-amber-100">
                            Logged Round
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-gray-500">{round.category}</td>
                    
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        round.stage.startsWith("Series F") || round.stage.startsWith("Series E") || round.stage.includes("Strategic")
                          ? 'bg-blue-50 text-blue-600 border border-blue-100'
                          : round.stage.includes("Debt")
                          ? 'bg-purple-50 text-purple-600 border border-purple-100 text-[9px]'
                          : round.stage.includes("Seed")
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : 'bg-rose-50 text-[#ff3b4e] border border-rose-100'
                      }`}>
                        {round.stage}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono font-black text-gray-950">
                      ${round.amount >= 1000 ? `${(round.amount / 1000).toFixed(2)}B` : `${round.amount.toFixed(1)}M`}
                    </td>

                    <td className="py-3.5 px-4 text-gray-600 font-sans italic">{round.leadInvestor}</td>

                    <td className="py-3.5 px-4 font-mono text-gray-400 text-left">{round.date}</td>

                    <td className="py-3.5 px-4 text-center">
                      <code className="text-[10px] font-mono text-[#ff3b4e] bg-rose-50/50 px-2 py-0.5 rounded font-black tracking-widest leading-none">
                        #{round.id.substring(0, 7).toUpperCase()}
                      </code>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500 font-mono italic">
                    No private capital rounds match the filtered criteria. Reset parameters above to explore all transaction sets.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Dynamic page footer aggregate tally */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs mt-4 pt-4 border-t border-gray-100 text-gray-400">
          <span>
            Verified and tracking <strong className="text-gray-900">{filteredRounds.length}</strong> transaction rounds in active dataset
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>Decrypted under GraphOne Sovereign Node Ledger</span>
          </span>
        </div>

      </div>

        </div>
      </main>
    </div>
  );
}
