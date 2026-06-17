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

const CAPITAL_ALLOCATION_LANES = [
  { sector: "AI Infrastructure", score: 94, inflow: 2800, momentum: "Very Strong", risk: "Low" },
  { sector: "Enterprise Agents", score: 89, inflow: 1900, momentum: "Strong", risk: "Medium" },
  { sector: "Cybersecurity", score: 86, inflow: 1450, momentum: "Rising", risk: "Low" },
  { sector: "FinTech Automation", score: 81, inflow: 980, momentum: "Selective", risk: "Medium" },
] as const;

const CAPITAL_FLOW_FORECAST = [
  { sector: "AI Infrastructure", growth: 42 },
  { sector: "AI Agents", growth: 37 },
  { sector: "Cybersecurity", growth: 29 },
  { sector: "Robotics", growth: 24 },
  { sector: "FinTech", growth: 18 },
] as const;

const VENTURE_FUNDS = [
  { name: "Sequoia Capital", fund: "Sequoia Core Fund", deployed: 18.5, deals: 320, active: 42, progress: 68, sectors: ["Generative AI", "AI Infrastructure", "SaaS", "Enterprise Tech"] },
  { name: "a16z", fund: "Andreessen Horowitz AI Fund", deployed: 24.2, deals: 450, active: 58, progress: 89, sectors: ["AI Agents", "Developer Tools", "AI Security", "Robotics"] },
  { name: "Lightspeed", fund: "Lightspeed Venture Partners", deployed: 14.1, deals: 280, active: 31, progress: 52, sectors: ["Voice AI", "Enterprise AI", "AI Search", "Data"] },
  { name: "Y Combinator", fund: "YC W26", deployed: 8.9, deals: 4000, active: 215, progress: 34, sectors: ["Seed", "AI Apps", "Developer Tools", "Consumer AI"] },
  { name: "Accel", fund: "Accel Growth Fund VI", deployed: 12.8, deals: 290, active: 28, progress: 47, sectors: ["Cloud Security", "Enterprise Systems", "AI Tools"] },
  { name: "Founders Fund", fund: "Founders Fund VIII", deployed: 11.2, deals: 180, active: 22, progress: 41, sectors: ["Frontier AI", "Defense AI", "Hard Tech"] },
] as const;

const CAPITAL_ALLOCATORS = [
  { name: "Bessemer Venture Partners", fund: "BVP XII", pool: 20.1, tags: ["Cloud Security", "Enterprise Systems", "AI Tools"] },
  { name: "Greylock Partners", fund: "Greylock XVI", pool: 10.5, tags: ["Enterprise Security", "Databases", "Generative AI"] },
  { name: "Kleiner Perkins", fund: "KP XX", pool: 15.6, tags: ["Enterprise Software", "Hard Tech", "Generative Applications"] },
  { name: "General Catalyst", fund: "GC Growth II", pool: 25.0, tags: ["Health Tech AI", "Climate Engines", "Resilience Systems"] },
  { name: "NEA", fund: "New Enterprise Associates 18", pool: 26.5, tags: ["Global Enterprise", "Consumer AI", "Healthcare"] },
  { name: "Khosla Ventures", fund: "KV Opportunity Fund", pool: 15.4, tags: ["Frontier AI", "Fusion Energy", "Robotics"] },
] as const;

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
  const [selectedFundIndex, setSelectedFundIndex] = useState(0);
  const [targetValuation, setTargetValuation] = useState(500);
  const [roundDilution, setRoundDilution] = useState(15);
  const [syndicateShare, setSyndicateShare] = useState(40);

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

  const selectedFund = VENTURE_FUNDS[selectedFundIndex];
  const preferredLane = CAPITAL_ALLOCATION_LANES[0];
  const estimatedRoundSize = (targetValuation * roundDilution) / 100;
  const estimatedCheckSize = (estimatedRoundSize * syndicateShare) / 100;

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

      <section className="border-b border-gray-200 pb-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center text-5xl font-light leading-none text-[#ff3b4e]">A</div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-gray-950">GraphOne Capital</h1>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400">Sovereign funding & deal desk module</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-gray-500">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Secure ledger live
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-gray-950">Investors Deployed Funding & Allocation</h2>
            <p className="mt-2 text-sm font-medium text-gray-500">Sovereign commitment logs, target check simulations, and detailed dealflow portfolios across high-intelligence hubs.</p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-black text-[#ff3b4e]">
            <Activity className="h-4 w-4" />
            Tracked: $500B+ Total Deployed
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Capital Logged", value: "$500B+", sub: "Sovereign & Syndicates", color: "text-[#ff3b4e]", icon: Coins },
          { label: "Deployed This Week", value: "$2.1B", sub: "+15.3% Volume Speed", color: "text-emerald-600", icon: DollarSign },
          { label: "Active Capital Pools", value: "35 Venture Firms", sub: "Over 4,000+ Startups", color: "text-indigo-600", icon: Shield },
          { label: "Mean Committed Capital", value: "$11.45 Billion", sub: "Super-Seed to Giant", color: "text-amber-600", icon: Percent },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50">
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">{card.label}</p>
                  <strong className="mt-1 block text-xl font-black text-gray-950">{card.value}</strong>
                  <span className={`mt-2 block text-xs font-bold ${card.color}`}>{card.sub}</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-black uppercase tracking-wide text-gray-900">AI Capital Allocation Engine</h3>
              <p className="mt-2 text-sm text-gray-500">Real-time AI analysis of startup momentum, funding velocity, founder quality, and market demand.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#ff3b4e]">
              <Sparkles className="h-3 w-3" /> Engine
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <h4 className="text-sm font-black uppercase tracking-wide text-gray-800">Recommended capital deployment today</h4>
            {CAPITAL_ALLOCATION_LANES.map((lane) => (
              <div key={lane.sector} className="rounded-2xl bg-gray-50/60 p-4">
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-sm font-black text-gray-900">
                    <Sliders className="h-4 w-4 text-gray-400" />
                    {lane.sector}
                  </span>
                  <span className="font-mono text-sm font-black text-[#ff3b4e]">{lane.score}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-gray-200">
                  <div className="h-full rounded-full bg-[#ff3b4e]" style={{ width: `${lane.score}%` }} />
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-gray-900 p-5">
              <p className="text-[11px] font-black uppercase tracking-widest text-[#ff3b4e]">AI Insight</p>
              <p className="mt-3 text-sm font-bold leading-6 text-gray-700">
                ↗ Funding velocity for AI Agent startups increased 37% compared to the previous funding cycle.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-gray-100 p-5 md:grid-cols-4">
              {[
                ["Startups Analyzed", "4,184"],
                ["Capital Signals Tracked", "12,490"],
                ["Market Momentum Score", "92.4"],
                ["Risk Exposure Index", "18%"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">{label}</p>
                  <strong className="mt-1 block text-lg font-black text-gray-950">{value}</strong>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_220px]">
              <button type="button" className="rounded-2xl bg-gray-950 py-3 text-sm font-black text-white">Run AI Simulation</button>
              <button type="button" className="rounded-2xl border border-gray-200 bg-white py-3 text-sm font-black text-gray-700">View Reasoning</button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="border-b border-gray-100 pb-5">
            <h3 className="text-lg font-black uppercase tracking-wide text-gray-900">
              GraphOne Capital Intelligence Engine <span className="text-[10px] text-[#ff3b4e]">● AI Engine Active</span>
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">Real-time AI analysis of venture capital deployment patterns and emerging investment opportunities.</p>
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] font-black uppercase tracking-widest text-[#ff3b4e]">★ High Conviction Opportunity</p>
              <span className="text-[10px] font-bold tracking-widest text-gray-400">Sovereign Signal</span>
            </div>
            <div className="mt-5 flex items-center justify-between gap-6">
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Sector</p>
                <h4 className="text-xl font-black text-gray-950">{preferredLane.sector}</h4>
                <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-black uppercase tracking-widest text-gray-400">Expected Inflow</p>
                    <strong className="text-gray-950">+${(preferredLane.inflow / 1000).toFixed(1)}B Next Qtr</strong>
                  </div>
                  <div>
                    <p className="font-black uppercase tracking-widest text-gray-400">Momentum</p>
                    <strong className="text-emerald-600">{preferredLane.momentum}</strong>
                  </div>
                  <div>
                    <p className="font-black uppercase tracking-widest text-gray-400">Risk Exposure</p>
                    <strong className="text-indigo-600">{preferredLane.risk}</strong>
                  </div>
                </div>
              </div>
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[7px] border-[#ff5a65]">
                <div className="text-center">
                  <strong className="block text-xl font-black text-gray-950">{preferredLane.score}%</strong>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Conf</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wide text-gray-800">AI Capital Flow Forecast</h4>
            {CAPITAL_FLOW_FORECAST.map((item, index) => (
              <div key={item.sector}>
                <div className="mb-1 flex justify-between text-sm font-black">
                  <span className="text-gray-900">{index + 1}. {item.sector}</span>
                  <span className="text-gray-900">↗ +{item.growth}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className={`h-full rounded-full ${index < 2 ? "bg-[#ff5a65]" : "bg-gray-800"}`} style={{ width: `${item.growth * 2}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-gray-50 p-5">
            <p className="text-[11px] font-black uppercase tracking-widest text-[#ff3b4e]">Live AI Reasoning</p>
            <p className="mt-3 text-sm font-bold leading-6 text-gray-700">
              GraphOne AI detected accelerated investor concentration in AI Infrastructure due to enterprise adoption, founder quality signals, and funding velocity trends across 4,000+ tracked startups.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-gray-950">Active Venture Fund Pools</h3>
              <p className="mt-1 text-sm text-gray-500">Comparing relative capital reserves deployed across the AI ecosystem.</p>
            </div>
            <span className="rounded-full bg-rose-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#ff3b4e]">Sovereign Stack</span>
          </div>

          <div className="space-y-4">
            {VENTURE_FUNDS.map((fund, index) => (
              <button
                type="button"
                key={fund.name}
                onClick={() => setSelectedFundIndex(index)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                  selectedFundIndex === index ? "border-rose-200 bg-rose-50/40" : "border-gray-100 bg-gray-50/40 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-black text-[#ff3b4e]">{fund.name[0]}</span>
                    <div className="min-w-0">
                      <strong className="block truncate text-sm font-black text-gray-950">{fund.name} <span className="font-mono text-xs font-bold text-gray-400">({fund.fund})</span></strong>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-black text-[#ff3b4e]">${fund.deployed.toFixed(1)}B <span className="text-xs font-bold text-gray-400">deployed</span></span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                  <div className="h-full rounded-full bg-[#ff3b4e]" style={{ width: `${fund.progress}%` }} />
                </div>
                <div className="mt-3 flex justify-between text-[11px] font-black uppercase tracking-widest text-gray-400">
                  <span>{fund.deals} deals logged</span>
                  <span>{fund.active} active rounds</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="xl:col-span-5 space-y-6">
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50 text-lg font-black text-[#ff3b4e]">{selectedFund.name[0]}</span>
                <div>
                  <h3 className="text-xl font-black text-gray-950">{selectedFund.name}</h3>
                  <p className="text-sm font-bold text-gray-400">Active Fund: {selectedFund.fund}</p>
                </div>
              </div>
              <div className="text-right">
                <strong className="block text-lg font-black text-[#ff3b4e]">${selectedFund.deployed.toFixed(1)}B</strong>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Committed Pool</span>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Deployment Sectors</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedFund.sectors.map((sector) => (
                  <span key={sector} className="rounded-lg border border-rose-100 bg-rose-50 px-3 py-1 text-xs font-black text-[#ff3b4e]">{sector}</span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Portfolio Total</p>
                <strong className="mt-1 block text-lg font-black text-gray-950">{selectedFund.deals} Startups</strong>
              </div>
              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Active Deals Room</p>
                <strong className="mt-1 block text-lg font-black text-emerald-600">{selectedFund.active} Commitments</strong>
              </div>
            </div>

            <div className="mt-6 max-h-52 space-y-3 overflow-y-auto pr-1">
              {STARTUPS.slice(0, 6).map((startup) => (
                <div key={startup.id} className="flex items-center justify-between rounded-2xl bg-gray-50 p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-sm">{startup.logo}</span>
                    <div>
                      <strong className="block text-sm font-black text-gray-950">{startup.name}</strong>
                      <span className="text-xs text-[#ff3b4e]">{startup.category}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <strong className="block text-sm font-black text-gray-950">${(startup.valuation / 1000).toFixed(1)}B</strong>
                    <span className="text-xs text-gray-400">${startup.fundingRaised}M raised</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-black text-gray-950">Capital Check Speculator</h3>
            <p className="text-sm text-gray-400">Simulate live check allocations based on fund parameters.</p>
            <div className="mt-6 space-y-5">
              {[
                { label: "Target Entity Valuation", value: targetValuation, setter: setTargetValuation, min: 5, max: 10000, suffix: "M USD" },
                { label: "Round Allocation Dilution", value: roundDilution, setter: setRoundDilution, min: 5, max: 40, suffix: "% sold" },
                { label: "Lead Syndicate Share", value: syndicateShare, setter: setSyndicateShare, min: 10, max: 80, suffix: "% check" },
              ].map((control) => (
                <div key={control.label}>
                  <div className="mb-2 flex justify-between text-sm font-black">
                    <span className="text-gray-700">{control.label}</span>
                    <span className="text-[#ff3b4e]">{control.value}{control.suffix}</span>
                  </div>
                  <input
                    type="range"
                    min={control.min}
                    max={control.max}
                    value={control.value}
                    onChange={(event) => control.setter(Number(event.target.value))}
                    className="w-full accent-[#ff3b4e]"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-gray-900 bg-gray-50 p-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Estimated Check Size</p>
                  <strong className="mt-1 block text-2xl font-black text-gray-950">${estimatedCheckSize.toFixed(1)}M</strong>
                  <span className="text-xs font-bold text-gray-500">Committed by lead</span>
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Target Equity Stake</p>
                  <strong className="mt-1 block text-2xl font-black text-[#ff3b4e]">{((roundDilution * syndicateShare) / 100).toFixed(2)}%</strong>
                  <span className="text-xs font-bold text-gray-500">Allocated stock</span>
                </div>
              </div>
              <div className="mt-5 border-t border-gray-200 pt-4 text-sm text-gray-600">
                Total Round Size: <strong className="text-gray-950">${estimatedRoundSize.toFixed(1)}M</strong>
                <span className="mx-2 text-gray-300">|</span>
                Depletion Rate: <strong className="text-gray-950">{((estimatedCheckSize / (selectedFund.deployed * 1000)) * 100).toFixed(3)}% of fund</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <div className="mb-6">
            <h2 className="text-xl font-black uppercase tracking-wide text-gray-950">Capital Allocators Directory</h2>
            <p className="mt-1 text-sm text-gray-500">Complete audited records of elite venture institutions and local seed funds.</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input className="w-full border-b border-gray-200 bg-transparent py-3 pl-9 text-sm outline-none" placeholder="Search allocation hubs..." />
            </div>
            <select className="border-b border-gray-200 bg-transparent py-3 text-sm font-bold text-gray-700 outline-none">
              <option>All Sectors</option>
              <option>AI Infrastructure</option>
              <option>Enterprise AI</option>
            </select>
            <select className="border-b border-gray-200 bg-transparent py-3 text-sm font-bold text-gray-700 outline-none">
              <option>All Tiers</option>
              <option>Tier 1</option>
              <option>Growth</option>
            </select>
          </div>

          <div className="mt-6 space-y-4">
            {CAPITAL_ALLOCATORS.map((allocator) => (
              <div key={allocator.name} className="flex flex-col gap-4 rounded-2xl bg-white p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 font-black text-[#ff3b4e]">{allocator.name[0]}</span>
                  <div>
                    <h3 className="font-black text-gray-950">{allocator.name} <span className="font-mono text-xs font-bold text-gray-400">({allocator.fund})</span></h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {allocator.tags.map((tag) => (
                        <span key={tag} className="rounded-md bg-gray-100 px-2 py-1 text-[11px] font-black text-gray-500">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <div className="text-right">
                    <strong className="block font-mono text-lg font-black text-gray-950">${allocator.pool.toFixed(1)}B</strong>
                    <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">Total Pool</span>
                  </div>
                  <button type="button" className="text-sm font-black text-gray-400">Inspect ›</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-5 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-black text-gray-950">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Market Signals
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 text-sm font-black sm:grid-cols-2">
            {["421 Startups Analyzed", "87 Active Investor Signals", "26 Emerging Unicorns", "14 Anomalies Detected"].map((signal) => (
              <div key={signal} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ff5a65]" />
                <span className="text-gray-800">{signal}</span>
              </div>
            ))}
          </div>
          <button type="button" className="mt-8 w-full rounded-2xl bg-gray-950 py-3 text-sm font-black text-white">Launch Venture Relations Desk ↗</button>
        </div>
      </section>

      {/* Structured advanced database & filters */}
      <div id="advanced-database-section" className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs text-left">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-5">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-display font-black text-gray-950 tracking-tight">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Live Funding & Rounds Commitments Feed
            </h2>
            <p className="text-xs text-gray-400 font-medium mt-0.5">Real-time ledger entries detailing microchecks, Series validations, and absolute lead checks.</p>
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
