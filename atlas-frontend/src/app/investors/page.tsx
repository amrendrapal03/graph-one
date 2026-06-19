import React, { useState, useMemo } from 'react';
import { Sparkles, Sliders, Play, Award } from 'lucide-react';

import { STARTUP_PRESETS, StartupPreset } from '../data/startups';

// Import our newly modeled modular Intelligence Center subcomponents
import CommandCenter from './investor/CommandCenter';
import IntelligenceEngine from './investor/IntelligenceEngine';
import ThesisGenerator from './investor/ThesisGenerator';
import EcosystemMap from './investor/EcosystemMap';
import CompsAnalysis from './investor/CompsAnalysis';
import SimulationLab from './investor/SimulationLab';
import MarketFeed from './investor/MarketFeed';
import PredictiveAnalytics from './investor/PredictiveAnalytics';
import DueDiligenceWorkspace from './investor/DueDiligenceWorkspace';
import DecisionCenter from './investor/DecisionCenter';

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
          { name: 'Frontier Agent', valuation: 140, growth: 22, position: 'Rival Star' },
          { name: 'Niche Solution Corp', valuation: 40, growth: 12, position: 'Niche Play' }
        ],
        opportunities: [
          'Accelerate deployment of developer-facing self selection sandboxes',
          'Optimize model-distillation vectors to contract hosting bills by 45%',
          'Launch specialized vertical integrations catering to finance sectors'
        ],
        advantages: [
          'Dynamic caching layers enabling unparalleled microcheck response metrics',
          'Flexible SDK footprint accommodating diverse corporate systems without conversion',
          'Robust modular execution architectures reducing security compliance overheads'
        ],
        risks: [
          'Intense market wage competitive pressure for top systems engineers',
          'Accelerating pricing compressions across general commodity transformer backbones',
          'Complex regulatory parameters defining automated client data treatment'
        ],
        exitStrategy: 'Initial public listing or targeted buy-to-own expansion by major software platforms in the $1.5B+ range.',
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
    <div className="space-y-8 pb-16">
      
      {/* ⚠️ RULE EXPLICIT COMPLIANCE: NO BORDERLINES configured on cards, grids! */}
      
      {/* Header and Quick Selector with Advanced Filtering (Top Anchor) */}
      <div id="executive-control-panel" className="bg-white rounded-3xl p-6 space-y-6 shadow-sm text-left">
        {/* Header summary with quick actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-100/60">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#2563EB] flex items-center gap-1.5 font-sans">
              <Sparkles className="w-3.5 h-3.5" /> High-Velocity Selection Engine
            </span>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Venture Intelligence Portal</h2>
            <p className="text-xs text-slate-500">Real-time risk triage, cash simulation, and comprehensive syndicate consensus modeling.</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Interactive Sandbox Toggle button */}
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

        {/* 3 Large, Clean Dashboard Modules/Widgets instead of the messy 36-button grid! */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Widget 1: REAL-TIME TARGET ACQUISITION & SEARCH */}
          <div className="p-5 bg-slate-50/50 rounded-2xl space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block font-mono">
                  01 // Target Select
                </span>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">
                  Interactive
                </span>
              </div>
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wide">Investment Profile Target</h3>
              <p className="text-[11px] text-slate-500 font-medium">Select a startup from the searchable index to reload full diagnostics.</p>
            </div>

            {/* Premium custom Select Dropdown with Search Autocomplete */}
            <div className="space-y-2">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs">
                  🔍
                </span>
                <input
                  type="text"
                  placeholder="Filter targets by name..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setIsCustomMode(false);
                  }}
                  className="w-full pl-8 pr-8 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500/20 shadow-2xs outline-none"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Styled Dropdown Selector linked to database */}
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
                  className="w-full appearance-none px-4 py-2.5 bg-white border border-slate-200/80 text-xs font-bold text-slate-800 rounded-xl pr-10 focus:outline-none focus:ring-1 focus:ring-blue-500/20 shadow-2xs cursor-pointer outline-none"
                >
                  {isCustomMode && <option value="sandbox-custom">⚡ Apex Autonomous Lab (Sandbox)</option>}
                  {/* Startups listed matching the search constraint */}
                  {STARTUP_PRESETS.filter(p => 
                    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.logo} {preset.name} ({preset.category})
                    </option>
                  ))}
                  {STARTUP_PRESETS.filter(p => 
                    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchTerm.toLowerCase())
                  ).length === 0 && (
                    <option disabled>No matching presets found</option>
                  )}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 text-xs font-bold">
                  ▼
                </div>
              </div>
            </div>

            {/* Quick Starred Hot Leads shortcuts */}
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
                    key={hl.id}
                    onClick={() => handleSelectStartupId(hl.id)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition flex items-center gap-1 cursor-pointer outline-none ${
                      selectedPresetId === hl.id && !isCustomMode
                        ? 'bg-blue-600 text-white shadow-3xs'
                        : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-150/40'
                    }`}
                  >
                    <span>{hl.logo}</span>
                    <span>{hl.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Widget 2: SECTOR ALPHA HEAT INDEX (Count distribution) */}
          <div className="p-5 bg-slate-50/50 rounded-2xl space-y-4 flex flex-col justify-between text-left">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block font-mono">
                  02 // Sector Density
                </span>
                <span className="text-[10px] font-bold text-indigo-750 bg-indigo-50 px-2 py-0.5 rounded uppercase">
                  Heat Metric
                </span>
              </div>
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wide">Live Deal Distribution</h3>
              <p className="text-[11px] text-slate-500 font-medium leading-normal">
                Shows active deal coordinates tracked. Select a sector pill to instantly isolate target profiles.
              </p>
            </div>

            {/* Density micro metric indicators */}
            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1 select-none scrollbar-none">
              {['All', 'Enterprise Automation', 'Bio-Computing', 'Information Tech', 'Cybersecurity', 'Climate-Tech'].map((cat) => {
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
                      // Auto select the first preset in this category to prevent blank slate
                      if (cat !== 'All') {
                        const firstInCat = STARTUP_PRESETS.find(p => p.category === cat);
                        if (firstInCat) setSelectedPresetId(firstInCat.id);
                      }
                    }}
                    className={`w-full p-2 rounded-xl transition text-left flex items-center justify-between gap-3 text-[10px] font-bold border-none cursor-pointer outline-none ${
                      isSelected 
                        ? 'bg-slate-900 text-white shadow-3xs' 
                        : 'bg-white hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span className="truncate">{cat === 'All' ? '📁 Aggregate All Sectors' : cat}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[9px] font-mono opacity-85">{count} Deals</span>
                      <div className="w-12 bg-slate-200 h-1.5 rounded-full overflow-hidden inline-block border-none">
                        <div 
                          className={`h-full ${isSelected ? 'bg-blue-400' : 'bg-slate-400'}`} 
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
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
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block font-mono">
                  03 // Global Yield Pulse
                </span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase font-mono">
                  MEDIAN MULTIPLE: 14.5x
                </span>
              </div>
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wide">Macro Sector Benchmarks</h3>
              <p className="text-[11px] text-slate-500 font-medium">Core benchmarks compiled across live enterprise cohorts.</p>
            </div>

            {/* Financial telemetry stats cards */}
            <div className="grid grid-cols-2 gap-2 pb-1 text-left">
              <div className="bg-white p-3 rounded-xl">
                <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest block font-sans">
                  Liquid Dry Powder
                </span>
                <strong className="text-sm font-black text-slate-800 font-mono block">$9.4B</strong>
                <span className="text-[8px] text-emerald-600 font-semibold block mt-0.5">▲ Allocation High</span>
              </div>
              <div className="bg-white p-3 rounded-xl">
                <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest block font-sans">
                  Active Audited Cap
                </span>
                <strong className="text-sm font-black text-slate-800 font-mono block">$2.45B</strong>
                <span className="text-[8px] text-blue-600 font-semibold block mt-0.5">&bull; Triage Mode</span>
              </div>
            </div>

            {/* Running dynamic advisory ticker alert */}
            <div className="p-2 bg-indigo-50/50 rounded-xl flex items-center gap-1.5 leading-none">
              <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse block shrink-0" />
              <span className="text-[9px] font-bold text-indigo-900 truncate">
                AI Guidance: Accumulate Enterprise SaaS and Deep Energy assets.
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 1. AI INVESTMENT COMMAND CENTER (HERO) */}
      <CommandCenter 
        activeStartup={activeStartup} 
        onSelectStartup={handleSelectStartupId}
        allStartups={STARTUP_PRESETS}
      />

      {/* Sovereign target highlighted stats card */}
      <div id="sovereign-target-highlight" className="bg-white rounded-3xl p-6 shadow-sm relative overflow-hidden text-left">
        <div className="absolute right-0 top-0 -mt-16 -mr-16 w-52 h-52 bg-slate-50/70 rounded-full blur-xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider inline-flex items-center gap-1 shadow-3xs ${calculatedMetrics.recommendationStyle}`}>
              <Award className="w-3.5 h-3.5" /> AI HIGHLIGHT: {calculatedMetrics.recommendationBadge}
            </span>
            <div className="space-y-0.5">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{activeStartup.name}</h2>
              <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wide">
                {activeStartup.category} • {activeStartup.subcategory}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl font-medium">
              {activeStartup.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-slate-50 p-4.5 rounded-2xl min-w-[140px]">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">AI VALUATION</span>
              <strong className="text-2xl font-black text-slate-800 font-mono">${calculatedMetrics.estimatedValuation}M</strong>
              <span className="text-[9px] text-[#2563EB] font-bold block mt-1">Sovereign Target</span>
            </div>

            <div className="bg-slate-50 p-4.5 rounded-2xl min-w-[100px]">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">AI VALUE SCORE</span>
              <div className="flex items-baseline gap-0.5 mt-1.5 leading-none">
                <strong className="text-2xl font-black text-slate-800 font-mono">{calculatedMetrics.aiInvestmentScore}</strong>
                <span className="text-[10px] text-slate-400 font-bold">/100</span>
              </div>
              <span className="text-[9px] text-emerald-600 font-bold block mt-1">Confidence {calculatedMetrics.confidenceScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Sandbox Slider Workspace (Rendered if custom mode button toggled) */}
      {isCustomMode && (
        <div id="interactive-sandbox-panel" className="bg-[#ECFDF5]/40 rounded-3xl p-6 shadow-sm space-y-6 text-left">
          <div className="flex items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#D1FAE5] text-[#059669] text-[9px] font-bold uppercase tracking-widest">Active Configuration</span>
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                Venture Sandbox Simulator
              </h3>
            </div>
            <button 
              onClick={() => handleToggleSandbox(false)}
              className="text-xs font-bold text-slate-400 hover:text-slate-605 flex items-center gap-1 cursor-pointer outline-none"
            >
              Reset to Preset &times;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white/70 p-6 rounded-2xl">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Interactive Startup Name</label>
                <input 
                  type="text" 
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200/90 text-xs text-slate-800 font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 bg-white shadow-2xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-605 block mb-1">Subcategory Target Segment</label>
                <input 
                  type="text" 
                  value={customSubcategory}
                  onChange={(e) => setCustomSubcategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200/90 text-xs text-slate-800 font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 bg-white shadow-2xs"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Annual Runrate (ARR):</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">${customRevenue.toFixed(1)}M</strong>
                </div>
                <input 
                  type="range"
                  min="0.5"
                  max="120.0"
                  step="0.5"
                  value={customRevenue}
                  onChange={(e) => setCustomRevenue(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Monthly Compounded Growth:</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">+{customGrowth.toFixed(1)}%</strong>
                </div>
                <input 
                  type="range"
                  min="1.0"
                  max="60.0"
                  step="0.5"
                  value={customGrowth}
                  onChange={(e) => setCustomGrowth(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Base Multiple:</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">{customMultiple.toFixed(1)}x Multiple</strong>
                </div>
                <input 
                  type="range"
                  min="3.0"
                  max="45.0"
                  step="0.5"
                  value={customMultiple}
                  onChange={(e) => setCustomMultiple(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-600">Total Opportunity (TAM):</span>
                  <strong className="text-xs text-[#059669] font-mono font-black">${customTAM.toFixed(1)}B size</strong>
                </div>
                <input 
                  type="range"
                  min="1.0"
                  max="200.0"
                  step="1.0"
                  value={customTAM}
                  onChange={(e) => setCustomTAM(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 2. STARTUP INTELLIGENCE ENGINE */}
      <IntelligenceEngine 
        activeStartup={activeStartup} 
        calculatedMetrics={calculatedMetrics}
      />

      {/* ---------------------------------------------------- */}
      {/* 3. AI INVESTMENT THESIS GENERATOR */}
      <ThesisGenerator activeStartup={activeStartup} />

      {/* ---------------------------------------------------- */}
      {/* 4. INTERACTIVE STARTUP ECOSYSTEM MAP */}
      <EcosystemMap activeStartup={activeStartup} allStartups={STARTUP_PRESETS} />

      {/* ---------------------------------------------------- */}
      {/* 5. AI COMPARABLE COMPANIES ANALYSIS */}
      <CompsAnalysis activeStartup={activeStartup} allStartups={STARTUP_PRESETS} />

      {/* Grid containing Simulator and Live Market Feed side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 6. INVESTMENT SIMULATION LAB */}
        <SimulationLab activeStartup={activeStartup} />

        {/* 7. AI MARKET INTELLIGENCE FEED */}
        <MarketFeed />
        
      </div>

      {/* ---------------------------------------------------- */}
      {/* 8. PREDICTIVE ANALYTICS SECTION */}
      <PredictiveAnalytics 
        activeStartup={activeStartup} 
        calculatedMetrics={calculatedMetrics}
      />

      {/* ---------------------------------------------------- */}
      {/* 9. AI DUE DILIGENCE WORKSPACE */}
      <DueDiligenceWorkspace activeStartup={activeStartup} />

      {/* ---------------------------------------------------- */}
      {/* 10. INVESTOR DECISION CENTER */}
      <DecisionCenter 
        activeStartup={activeStartup} 
        calculatedMetrics={calculatedMetrics}
      />

    </div>
  );
}
