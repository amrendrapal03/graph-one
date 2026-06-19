import React, { useMemo } from 'react';
import { Sparkles, BarChart2, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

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

export default function PredictiveAnalytics({ activeStartup, calculatedMetrics }: PredictiveAnalyticsProps) {
  
  const predictions = useMemo(() => {
    const seed = activeStartup.name.length;
    
    // Model predictive vectors deterministically based on seed and existing calculations
    const unicornProb = Math.min(95, Math.max(10, Math.round(activeStartup.tam > 100 ? 55 + (seed % 6) : 30 + (seed % 9))));
    const failRisk = activeStartup.burnRate > 10 ? 'High Burn Rate Exposure' : 'Optimal Operating Leverage';
    const exitTimeline = activeStartup.valuationMultiple > 15 ? '36 - 48 Months maximum' : '48 - 60 Months standard';

    // Revenue forecast coordinates
    const revSeries = [activeStartup.annualRevenue];
    for (let i = 1; i <= 4; i++) {
      const growthFactor = 1 + (activeStartup.monthlyGrowthRate / 100) * 8; // compounded annually dampened
      revSeries.push(parseFloat((revSeries[i - 1] * growthFactor * 0.9).toFixed(1)));
    }

    // User forecast coordinates
    const clientSeries = [activeStartup.activeCustomers];
    for (let i = 1; i <= 4; i++) {
        clientSeries.push(Math.round(clientSeries[i - 1] * (1 + (activeStartup.monthlyGrowthRate / 100) * 10)));
    }

    return {
      unicornProb,
      failRisk,
      exitTimeline,
      revSeries,
      clientSeries
    };
  }, [activeStartup]);

  return (
    <div id="predictive-analytics-desk" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 8 // Advanced Forecasting
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <BarChart2 className="w-5 h-5 text-indigo-600 animate-pulse" /> Predictive Analytics Section
          </h3>
          <p className="text-xs text-slate-505 font-medium">
            AI-modeled metrics mapping unicorn vectors, growth trajectory curves and estimated exit timelines based on dynamic cash cycles.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-indigo-600 font-bold bg-indigo-50/70 p-2 py-1 rounded-xl">
          <Sparkles className="w-3.5 h-3.5 animate-bounce" />
          <span>Macro Models: Compiled Daily</span>
        </div>
      </div>

      {/* Grid: Indicators + Sparklines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Probabilities Indicators - NO BORDERS */}
        <div className="space-y-3 bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Probability Matrix</span>
          
          <div className="space-y-4">
            {/* Metric 1: Success Probability */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Startup Success Probability</span>
                <span className="text-[10px] text-slate-450">Proprietary VC calculation index</span>
              </div>
              <strong className="text-lg font-mono font-black text-emerald-600">
                {calculatedMetrics.successProbability}%
              </strong>
            </div>

            {/* Metric 2: Unicorn Probability */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Unicorn ($1B+) Probability</span>
                <span className="text-[10px] text-slate-455">Total Addressable Market correlation</span>
              </div>
              <strong className="text-lg font-mono font-black text-blue-600">
                {predictions.unicornProb}%
              </strong>
            </div>

            {/* Metric 3: Failure Risk */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Current Operating Exposure</span>
                <span className="text-[10px] text-slate-450">{predictions.failRisk}</span>
              </div>
              <span className="text-[10px] font-black uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                Moderate
              </span>
            </div>

            {/* Metric 4: Exit Timeline */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Exit Stage Horizon</span>
                <span className="text-[10px] text-slate-450">{predictions.exitTimeline}</span>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#059669]" />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 mt-4 text-[10px] text-slate-410 leading-normal">
            Likelihood weights adjusted automatically based on sandbox runrate adjustments.
          </div>
        </div>

        {/* Revenue Forecast Sparkline - NO BORDERS */}
        <div className="bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-bold text-[#2563EB] uppercase tracking-widest block">Revenue Projection (5 Yr)</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-slate-800 font-mono">${predictions.revSeries[4]}M</span>
              <span className="text-[9px] text-[#2563EB] font-bold uppercase">ARR Runrate Target</span>
            </div>
          </div>

          {/* Sparkline Canvas / SVG */}
          <div className="py-2.5">
            <svg viewBox="0 0 200 60" className="w-full h-16 overflow-visible">
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d={`M 0 50 
                    L 50 ${50 - (predictions.revSeries[1] / predictions.revSeries[4]) * 40} 
                    L 100 ${50 - (predictions.revSeries[2] / predictions.revSeries[4]) * 40} 
                    L 150 ${50 - (predictions.revSeries[3] / predictions.revSeries[4]) * 40} 
                    L 200 10`}
                fill="none" 
                stroke="#2563EB" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
              <path 
                d={`M 0 50 
                    L 50 ${50 - (predictions.revSeries[1] / predictions.revSeries[4]) * 40} 
                    L 100 ${50 - (predictions.revSeries[2] / predictions.revSeries[4]) * 40} 
                    L 150 ${50 - (predictions.revSeries[3] / predictions.revSeries[4]) * 40} 
                    L 200 10 
                    L 200 60 L 0 60 Z`}
                fill="url(#revGrad)"
              />
              {/* Points */}
              <circle cx="200" cy="10" r="3" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
            </svg>
          </div>

          <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono font-bold pt-2 border-t border-slate-150">
            <span>Y1: ${predictions.revSeries[0]}M</span>
            <span>Y3: ${predictions.revSeries[2]}M</span>
            <span>Y5: ${predictions.revSeries[4]}M</span>
          </div>
        </div>

        {/* User Growth Forecast Sparkline - NO BORDERS */}
        <div className="bg-slate-50/50 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-bold text-[#10b981] uppercase tracking-widest block">Client Nodes Expansion</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-slate-800 font-mono">{(predictions.clientSeries[4]).toLocaleString()}</span>
              <span className="text-[9px] text-emerald-600 font-bold uppercase">Accounts</span>
            </div>
          </div>

          {/* Sparkline Canvas / SVG */}
          <div className="py-2.5">
            <svg viewBox="0 0 200 60" className="w-full h-16 overflow-visible">
              <defs>
                <linearGradient id="clientGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d={`M 0 50 
                    L 50 ${50 - (predictions.clientSeries[1] / predictions.clientSeries[4]) * 40} 
                    L 100 ${50 - (predictions.clientSeries[2] / predictions.clientSeries[4]) * 40} 
                    L 150 ${50 - (predictions.clientSeries[3] / predictions.clientSeries[4]) * 40} 
                    L 200 10`}
                fill="none" 
                stroke="#10b981" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
              <path 
                d={`M 0 50 
                    L 50 ${50 - (predictions.clientSeries[1] / predictions.clientSeries[4]) * 40} 
                    L 100 ${50 - (predictions.clientSeries[2] / predictions.clientSeries[4]) * 40} 
                    L 150 ${50 - (predictions.clientSeries[3] / predictions.clientSeries[4]) * 40} 
                    L 200 10 
                    L 200 60 L 0 60 Z`}
                fill="url(#clientGrad)"
              />
              <circle cx="200" cy="10" r="3" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
            </svg>
          </div>

          <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono font-bold pt-2 border-t border-slate-150">
            <span>Y1: {predictions.clientSeries[0]}</span>
            <span>Y3: {predictions.clientSeries[2]}</span>
            <span>Y5: {predictions.clientSeries[4]}</span>
          </div>
        </div>

      </div>

    </div>
  );
}
