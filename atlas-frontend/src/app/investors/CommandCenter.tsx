import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, AlertTriangle, Play, ShieldCheck, HelpCircle } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

interface CommandCenterProps {
  activeStartup: StartupPreset;
  onSelectStartup: (id: string) => void;
  allStartups: StartupPreset[];
}

export default function CommandCenter({ activeStartup, onSelectStartup, allStartups }: CommandCenterProps) {
  const [sentimentScore, setSentimentScore] = useState(82);
  const [activeAlert, setActiveAlert] = useState<string | null>(null);
  const [tickerOffset, setTickerOffset] = useState(0);

  // Active ticker animation
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerOffset((prev) => (prev + 1) % 100);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const marketAlerts = [
    {
      id: "a1",
      type: "opportunity",
      text: "Liquidity constraints easing in series-A ClimateTech; pre-money discount average below 15x ARR.",
      sector: "ClimateTech"
    },
    {
      id: "a2",
      type: "risk",
      text: "Talent inflow migration rate for deep LLM compilers reaches record high +45% wage escalation in SFO.",
      sector: "AI"
    },
    {
      id: "a3",
      type: "momentum",
      text: "Secondary transaction pricing for top-tier defense robotics trades at 28x multiple premium.",
      sector: "Deep Tech"
    }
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
      {/* Upper Grid: Sentiment & Live Scanner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sentiment Score & Smart Alerts - NO BORDERS */}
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

            {/* Micro bar indicator, no border */}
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
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
              Market Intelligence Hub
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={() => setSentimentScore(88)} 
                className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-650 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
              >
                + Aggressive Buy
              </button>
              <button 
                onClick={() => setSentimentScore(64)} 
                className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-slate-650 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
              >
                - Cool Off
              </button>
            </div>
          </div>
        </div>

        {/* Large Market Macro Summary - No Borders */}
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
            
            <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
              Investment capital flows show massive concentration in <strong className="text-slate-800">Sovereign Physical Interfaces</strong>. Top VC institutions have deployed over $14.2B into Series-A pipelines this quarter alone, focusing heavily on proprietary multi-modal coordination models or chemical sequences. Secondary markets indicate that pre-money multiples have stabilized around 12.5x to 15.0x ARR for enterprise workspaces, while deep biochemistry modeling maintains an 18.0x multiple premium.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 mt-4 lg:mt-0 bg-slate-50/50 rounded-2xl p-4">
            <div>
              <span className="text-[9px] text-[#2563EB] font-bold uppercase tracking-wide block">Dry Powder Volume</span>
              <strong className="text-base font-black text-slate-800">$18.45B</strong>
              <span className="text-[9px] text-emerald-600 font-semibold block mt-0.5">Ready deployment</span>
            </div>
            <div>
              <span className="text-[9px] text-purple-600 font-bold uppercase tracking-wide block">Deals Signed (7d)</span>
              <strong className="text-base font-black text-slate-800">42 Transactions</strong>
              <span className="text-[9px] text-slate-400 block mt-0.5">Average checkout $32M</span>
            </div>
            <div>
              <span className="text-[9px] text-emerald-700 font-bold uppercase tracking-wide block">Primary Multiple</span>
              <strong className="text-base font-black text-slate-800">13.8x ARR</strong>
              <span className="text-[9px] text-rose-500 font-semibold block mt-0.5">Holding steady</span>
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic scrolling scanner & active sector bento grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Live Opportunities Scanner - NO BORDERS */}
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

            {/* Real-time scanning table, no borders */}
            <div className="overflow-hidden relative bg-slate-50/50 rounded-2xl p-3 h-48 overflow-y-auto scrollbar-none">
              <div className="space-y-2.5">
                {allStartups.map((st, i) => (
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
                        <div className="text-[9px] text-emerald-600 font-bold font-sans">+{st.monthlyGrowthRate}% growth</div>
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

          <div className="pt-3 flex items-center justify-between text-[10px] text-slate-405 font-semibold">
            <span>Select a sector card or startup block above to focus evaluation targets.</span>
            <span className="text-[#2563EB] cursor-pointer hover:underline">Configure Scan Rules &rarr;</span>
          </div>
        </div>

        {/* Trending Sectors Bento list - NO BORDERS */}
        <div className="bg-white p-6 rounded-3xl shadow-sm text-left lg:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-slate-405 uppercase tracking-widest block">
              Trending Sector Indices
            </span>

            <div className="space-y-2">
              {trendingSectors.map((sector, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-slate-50/50 hover:bg-slate-50 rounded-2xl transition-all">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-800 block">{sector.name}</span>
                    <span className="text-[9px] text-slate-450 font-bold block">{sector.flow} Capital Inflow</span>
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
            <HelpCircle className="w-4 h-4 text-slate-300 hover:text-slate-500 cursor-pointer" />
          </div>
        </div>

      </div>

      {/* Bullet Alert notification banner */}
      <div className="bg-[#EFF6FF] p-4 rounded-3xl flex items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2 py-0.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-wider rounded-lg shrink-0">
            Sovereign Alert
          </span>
          <p className="text-xs text-blue-800 font-bold truncate leading-relaxed">
            {marketAlerts[tickerOffset % marketAlerts.length].text}
          </p>
        </div>
        <button 
          onClick={() => setActiveAlert(marketAlerts[tickerOffset % marketAlerts.length].id)}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline shrink-0 whitespace-nowrap cursor-pointer"
        >
          Audit Signal &rarr;
        </button>
      </div>
    </div>
  );
}
