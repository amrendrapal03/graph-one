import React, { useState, useMemo } from 'react';
import { Activity, Sparkles, PlusCircle, HelpCircle, DollarSign, ArrowUpRight } from 'lucide-react';

export default function MarketFeed() {
  const [filterType, setFilterType] = useState<'all' | 'deal' | 'mna' | 'trend'>('all');

  const feedItems = [
    {
      id: "f1",
      type: "deal",
      title: "Index VC leads $45M Series-B in Protein Transformers",
      time: "12m ago",
      desc: "Venture syndicate closes checkout targeting automated molecular enzyme design pipelines.",
      cap: "$45M",
      badge: "Series B"
    },
    {
      id: "f2",
      type: "mna",
      title: "Google acquires Robot Mind Operating software",
      time: "42m ago",
      desc: "Massive strategic buyout valued at $1.2B to integrate hardware agnostic AI modules into Nest.",
      cap: "$1.2B",
      badge: "M&A Exit"
    },
    {
      id: "f3",
      type: "trend",
      title: "Rural edge routing mesh demand spikes 140%",
      time: "2h ago",
      desc: "South American municipal cells confirm deployment of rural decentralized packet routers.",
      cap: "N/A",
      badge: "Market Trend"
    },
    {
      id: "f4",
      type: "deal",
      title: "Sequoia deploys $18M seed in zero-knowledge identity tokens",
      time: "4h ago",
      desc: "SSO cryptography interfaces target password-free secure financial ledger compliance.",
      cap: "$18M",
      badge: "Venture Seed"
    },
    {
      id: "f5",
      type: "mna",
      title: "Lockheed Martin negotiates Drone swarm controller buyout",
      time: "6h ago",
      desc: "Sovereign AI physical drone controller system trades at 32x valuation multiple premium.",
      cap: "$310M",
      badge: "Buyout Mergers"
    }
  ];

  const filteredFeed = useMemo(() => {
    if (filterType === 'all') return feedItems;
    return feedItems.filter(item => item.type === filterType);
  }, [filterType]);

  return (
    <div id="ai-market-intelligence-feed" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header, No border */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 7 // Syndicated Radar
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Activity className="w-5 h-5 text-blue-600 animate-spin" style={{ animationDuration: '6s' }} /> AI Market Intelligence Feed
          </h3>
          <p className="text-xs text-slate-505 font-medium">
            Real-time deal telemetry monitoring funding rounds, mergers, acquisitions and core macro trending signals.
          </p>
        </div>

        {/* Filter Pills, No Border styles */}
        <div className="flex items-center gap-1 bg-slate-50 p-1.5 rounded-2xl shrink-0">
          <button 
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer outline-none ${
              filterType === 'all' ? 'bg-white text-slate-900 shadow-3xs' : 'text-slate-450 hover:text-slate-700'
            }`}
          >
            All Signal
          </button>
          <button 
            onClick={() => setFilterType('deal')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer outline-none ${
              filterType === 'deal' ? 'bg-white text-[#2563EB] shadow-3xs' : 'text-slate-450 hover:text-slate-700'
            }`}
          >
            Funding Deals
          </button>
          <button 
            onClick={() => setFilterType('mna')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer outline-none ${
              filterType === 'mna' ? 'bg-white text-purple-600 shadow-3xs' : 'text-slate-450 hover:text-slate-700'
            }`}
          >
            M&A Exits
          </button>
          <button 
            onClick={() => setFilterType('trend')}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer outline-none ${
              filterType === 'trend' ? 'bg-white text-[#059669] shadow-3xs' : 'text-slate-450 hover:text-slate-700'
            }`}
          >
            Macro Trends
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Connection Feed Stream - NO BORDERS */}
        <div className="lg:col-span-2 space-y-3 max-h-[340px] overflow-y-auto pr-1 scrollbar-none">
          {filteredFeed.map((item) => (
            <div 
              key={item.id}
              className="flex items-start justify-between gap-4 p-4 bg-slate-50/50 hover:bg-slate-50 rounded-2xl transition-all"
            >
              <div className="space-y-1.5 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[9px] uppercase font-bold px-1.8 py-0.5 rounded leading-none ${
                    item.type === 'deal' ? 'bg-blue-100 text-blue-700' :
                    item.type === 'mna' ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {item.badge}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold font-mono">{item.time}</span>
                </div>
                
                <h4 className="text-xs font-bold text-slate-900 leading-normal">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal font-medium">
                  {item.desc}
                </p>
              </div>

              {item.cap !== 'N/A' && (
                <div className="text-right shrink-0">
                  <span className="text-xs font-mono font-black text-slate-800 bg-white/80 p-2 py-1 rounded-lg block shadow-3xs">
                    {item.cap}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Synthesis Summary block - NO BORDERS */}
        <div className="bg-blue-50/20 p-6 rounded-2xl text-left border-none flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">AI Global Summary</span>
            </div>

            <h4 className="text-sm font-black text-slate-950 tracking-tight leading-snug">
              Dry-powder deployments focus heavily on defensive enterprise layers.
            </h4>

            <p className="text-xs text-slate-650 leading-relaxed font-semibold">
              The aggregate deal scanner indicates that late-stage series checkout multiples hover at optimal historically protected bounds. The emergence of zero-knowledge and protein sequences represents a high-conviction momentum sector likely to experience aggressive buyout consolidation from global incumbents like Okta or Lockheed.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/50 mt-4 leading-normal">
            <span className="text-[9px] text-indigo-600 font-bold uppercase tracking-wider block">Recommended Stance</span>
            <span className="text-[11px] font-bold text-slate-700 block mt-0.5">
              Accumulate enterprise automation tokens and seek protective exit warrants.
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
