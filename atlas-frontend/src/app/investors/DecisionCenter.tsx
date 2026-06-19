import React, { useState, useMemo } from 'react';
import { AlertTriangle, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { StartupPreset } from './investorData';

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

export default function DecisionCenter({ activeStartup, calculatedMetrics }: DecisionCenterProps) {
  const [stance, setStance] = useState<'strong-buy' | 'buy' | 'watchlist' | 'high-risk' | 'reject'>('strong-buy');

  const stanceData = useMemo(() => {
    switch (stance) {
      case 'strong-buy':
        return {
          label: 'Strong Buy',
          tone: 'pro-emptive',
          color: 'text-[#059669] bg-emerald-50 hover:bg-emerald-100/50',
          activeBg: 'bg-[#059669] text-white shadow-md shadow-emerald-200',
          confidence: Math.round(calculatedMetrics.aiInvestmentScore * 1.05),
          reasoning: `Immediate capital allocation recommended. Under compounded growth rate of +${activeStartup.monthlyGrowthRate}%, early entry pre-empts subsequent round multiple escalation inside the peer corridor.`
        };
      case 'buy':
        return {
          label: 'Buy',
          tone: 'optimal',
          color: 'text-blue-600 bg-blue-50 hover:bg-blue-100/50',
          activeBg: 'bg-blue-600 text-white shadow-md shadow-blue-200',
          confidence: Math.round(calculatedMetrics.aiInvestmentScore * 0.98),
          reasoning: `Highly favorable metrics. Secure Series A warrants with capital liquidation preference blocks before executing syndicate legal filings.`
        };
      case 'watchlist':
        return {
          label: 'Watchlist',
          tone: 'conditional',
          color: 'text-amber-600 bg-amber-50 hover:bg-amber-100/50',
          activeBg: 'bg-amber-600 text-white shadow-md shadow-amber-200',
          confidence: 72,
          reasoning: `Excellent product tech vectors but burn rates demand close monitoring. Defer check allocation until Y2 Q3 revenue validation metrics clear.`
        };
      case 'high-risk':
        return {
          label: 'High Risk',
          tone: 'alert',
          color: 'text-purple-600 bg-purple-50 hover:bg-purple-100/50',
          activeBg: 'bg-purple-600 text-white shadow-md shadow-purple-200',
          confidence: 58,
          reasoning: `Physical operations or regulatory timelines pose material capital threats. Seek co-investment syndicate partnerships to offset operational runway stress.`
        };
      case 'reject':
        return {
          label: 'Pass / Reject',
          tone: 'adversary',
          color: 'text-rose-600 bg-rose-50 hover:bg-rose-100/50',
          activeBg: 'bg-rose-600 text-white shadow-md shadow-rose-200',
          confidence: 34,
          reasoning: `Venture fails standard dilution covenants or exhibits prohibitive wage retention and overhead index curves relative to ARR runrates.`
        };
    }
  }, [stance, activeStartup, calculatedMetrics]);

  return (
    <div id="investor-decision-center" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header, No borders on boxes */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 10 // Allocations Board
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            💼 Investor Decision Center
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Formally audit and log syndicate stances for {activeStartup.name}. Toggling positions compiles dynamic investment thesis logs.
          </p>
        </div>

        <div className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-[10px] font-mono font-bold text-slate-400">LEDGER STATE: UNLOCKED</span>
        </div>
      </div>

      {/* Main Grid: Selector + Reasoning panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Voting Panel - NO BORDERS ENFORCED */}
        <div className="space-y-3 lg:col-span-1 flex flex-col justify-between bg-slate-50/50 p-5 rounded-2xl">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Select Formal Stance</span>
            <div className="flex flex-col gap-2">
              {(['strong-buy', 'buy', 'watchlist', 'high-risk', 'reject'] as const).map((opt) => {
                const isActive = stance === opt;
                let btnStyle = 'text-slate-600 bg-white hover:bg-slate-100';
                
                if (isActive) {
                  if (opt === 'strong-buy') btnStyle = 'bg-[#059669] text-white shadow-sm shadow-emerald-200';
                  else if (opt === 'buy') btnStyle = 'bg-blue-600 text-white shadow-sm shadow-blue-200';
                  else if (opt === 'watchlist') btnStyle = 'bg-amber-600 text-white shadow-sm shadow-amber-200';
                  else if (opt === 'high-risk') btnStyle = 'bg-purple-600 text-white shadow-sm shadow-purple-200';
                  else if (opt === 'reject') btnStyle = 'bg-rose-600 text-white shadow-sm shadow-rose-200';
                }

                return (
                  <button
                    key={opt}
                    onClick={() => setStance(opt)}
                    className={`w-full py-3 px-4 rounded-xl text-left text-xs font-bold transition-all cursor-pointer outline-none flex items-center justify-between ${btnStyle}`}
                  >
                    <span>
                      {opt === 'strong-buy' ? '🟢 ' : opt === 'buy' ? '🔵 ' : opt === 'watchlist' ? '🟠 ' : opt === 'high-risk' ? '🟣 ' : '🔴 '}
                      {opt.replace('-', ' ').toUpperCase()}
                    </span>
                    {isActive && <span className="text-[9px] font-bold font-mono tracking-widest uppercase">ACTIVE</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 mt-4 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
            <span>Clicking commits transaction state.</span>
            <span className="text-[#2563EB] cursor-pointer hover:underline">Covenants &rarr;</span>
          </div>
        </div>

        {/* Dynamic score summary & Thesis block - NO BORDERS */}
        <div className="lg:col-span-2 bg-[#F1F5F9]/40 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">AI Allocation Stance Summary</span>
              <span className="px-2 py-0.5 bg-white text-slate-700 text-[9px] font-bold rounded uppercase">
                Diagnostic Node
              </span>
            </div>

            {/* Simulated Confidence Index Widget */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-[18px] rounded-xl text-left">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">VC Consensus Stance</span>
                <span className="text-xl font-black text-slate-900 block mt-1">{stanceData.label}</span>
                <span className="text-[9px] text-[#2563EB] font-bold block">Consensus State: Active</span>
              </div>

              <div className="bg-white p-[18px] rounded-xl text-left">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-sans">AI Confidence Score</span>
                <div className="flex items-baseline gap-0.5 mt-1">
                  <span className="text-2xl font-black text-slate-800 font-mono">{stanceData.confidence}%</span>
                  <span className="text-xs text-slate-400 font-bold block">/100</span>
                </div>
                <span className="text-[9px] text-emerald-600 font-bold block">Telemetry Lock Pass</span>
              </div>
            </div>

            {/* Simulated legal analysis text */}
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              <strong className="text-slate-900 font-bold">Stance Decision:</strong> {stanceData.reasoning}
            </p>
          </div>

          {/* Action Trigger desk button, no boarder outline */}
          <div className="pt-6 border-t border-slate-200/50 mt-6 flex justify-between items-center bg-white/50 p-4 rounded-xl">
            <div className="flex items-center gap-1.5">
              <Sparkles className="text-blue-500 w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-[10px] font-mono text-slate-500 font-bold">SECURE BLOCKCHAIN LEDGER LEDGER_PASS_A1</span>
            </div>
            
            <button 
              onClick={() => alert(`Strategic Deal Logged: Commit target execution stance of [${stanceData.label}] for ${activeStartup.name}.`)}
              className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer outline-none shrink-0"
            >
              Commit Deal Ledger Entry
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
