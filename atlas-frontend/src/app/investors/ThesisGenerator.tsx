import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, AlertOctagon, HelpCircle, Activity, Play } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

interface ThesisGeneratorProps {
  activeStartup: StartupPreset;
}

export default function ThesisGenerator({ activeStartup }: ThesisGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [reasoningSecs, setReasoningSecs] = useState<number>(0.42);

  // Trigger a subtle regeneration loading effect when startup changes to make model feel extremely active and real-time.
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
      
      {/* Header Panel */}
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

      {/* AI Reasoning Block Frame - NO BORDERS, premium styling */}
      <div className="relative overflow-hidden bg-slate-50/50 p-6 rounded-2xl">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-48 h-48 bg-emerald-50/40 rounded-full blur-xl pointer-events-none" />
        
        {/* Core Thinking Indicator */}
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
          <div className="py-24 text-center space-y-3">
             <div className="inline-block p-3 rounded-full bg-slate-100/80 animate-bounce">
               🧠
             </div>
             <p className="text-xs text-slate-400 font-bold uppercase tracking-wider animate-pulse">
               Extracting competitive vectors & exit probabilities...
             </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
            
            {/* Column 1: Core Arguments */}
            <div className="space-y-5">
              
              {/* Why Invest? - NO BORDERS */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-[#059669] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> WHY WE SHOULD INVEST
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  {activeStartup.name} demonstrates a superior path toward dominating the {activeStartup.category} sector. 
                  By leveraging an active growth rate of <strong className="text-slate-800">+{activeStartup.monthlyGrowthRate}%</strong>, 
                  and having processed key validations across <strong className="text-slate-800">{activeStartup.activeCustomers} enterprise nodes</strong>, 
                  the team satisfies early Series A efficiency metrics. Gross profit ratios appear stable with room for expansion under self-serve developer structures.
                </p>
              </div>

              {/* Why Not Invest & Risks? - NO BORDERS */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4" /> WHY WE SHOULD PASS / RISKS
                </h4>
                <p className="text-xs text-slate-605 leading-relaxed">
                  Key risk indicators point toward a cash burn factor of <strong className="text-slate-800">${activeStartup.burnRate}M/yr</strong>. 
                  If scaling efforts fail to compress sales-cycles, a secondary dilutive equity injection might be mandated prior to Year 3.
                </p>
                <div className="space-y-1.5 pt-1">
                  {activeStartup.risks.map((risk, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-501">
                      <span className="text-rose-500 font-bold shrink-0">•</span>
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Column 2: Tech Advantages, Markets and Returns */}
            <div className="space-y-5">
              
              {/* Market Opportunities & advantages - NO BORDERS */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-[#2563EB] uppercase tracking-wider flex items-center gap-1.5">
                  🛡️ MONOPOLY ADVANTAGES & OPPORTUNITIES
                </h4>
                <div className="space-y-2">
                  <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                    The core competitive advantages allow {activeStartup.name} to defend commercial endpoints better than the closest peers.
                  </p>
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

              {/* Expected Return Analysis */}
              <div className="space-y-2 bg-[#F1F5F9]/60 p-4 rounded-2xl">
                <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider">
                  📈 EXPECTED RETURN ANALYSIS (MEMO)
                </h4>
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Target ROI Multiple:</span>
                    <strong className="font-bold text-slate-800">{activeStartup.expectedROI}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Exit Pathway:</span>
                    <strong className="font-bold text-slate-800">Strategic M&A / Dual IPO</strong>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal pt-1 pl-0">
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
