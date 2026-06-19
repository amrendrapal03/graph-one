import React, { useMemo } from 'react';
import { Layers, HelpCircle, ArrowUpRight, TrendingUp, DollarSign } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

interface CompsAnalysisProps {
  activeStartup: StartupPreset;
  allStartups: StartupPreset[];
}

export default function CompsAnalysis({ activeStartup, allStartups }: CompsAnalysisProps) {
  
  // Compile competitors and peers dynamically in order to rank them
  const compeers = useMemo(() => {
    const list = [];
    
    // 1. Add current target first
    list.push({
      name: activeStartup.name + ' (Target)',
      valuation: activeStartup.annualRevenue * activeStartup.valuationMultiple, // derived valuation
      growth: activeStartup.monthlyGrowthRate,
      funding: activeStartup.fundingRaised,
      revenue: activeStartup.annualRevenue,
      marketShare: 35, // default market leader share
      position: 'Target Leader'
    });

    // 2. Add competitors from activeStartup preset
    const competitorsList = activeStartup.competitors || [];
    competitorsList.forEach((comp, idx) => {
      // Competitors from preset have name, valuation, growth, position
      list.push({
        name: comp.name,
        valuation: comp.valuation,
        growth: comp.growth,
        funding: Math.round(comp.valuation * 0.15 + (idx * 5)), // approximate funding
        revenue: Math.round(comp.valuation / (activeStartup.valuationMultiple * (1 + (idx * 0.1)))), // approximate revenue based on peer multiples
        marketShare: idx === 0 ? 32 : idx === 1 ? 18 : 15 - idx,
        position: comp.position
      });
    });

    // Sort peers by valuation descending
    return list.sort((a, b) => b.valuation - a.valuation);
  }, [activeStartup]);

  const positioningAnalysis = useMemo(() => {
    const mainComp = activeStartup.competitors?.[0]?.name || 'the industry standard';
    const mainVal = activeStartup.competitors?.[0]?.valuation || 1000;
    
    if (activeStartup.category.includes('Enterprise')) {
      return `${activeStartup.name} operates at a 40% margin cost-efficiency premium compared to ${mainComp} (valued at $${mainVal}M). By deploying localized coordinating desktop routines within native structures rather than relying on heavy host APIs, Veridian Systems bypasses recurring API tokens and retains a sturdy technical lock-out moat.`;
    } else if (activeStartup.category.includes('Bio')) {
      return `${activeStartup.name} leverages private verified peptide archives that allow its transformer arrays to synthesize sequences at 3x the speed of ${mainComp}. This avoids multi-million wet-lab validation cycles and translates to a severe early regulatory lead in chemical synthesis contracts.`;
    } else if (activeStartup.category.includes('Climate')) {
      return `${activeStartup.name} cuts airborne materials volume requirements by 90% while accessing stable high-velocity high-altitude winds. Comps peers like ${mainComp} rely on legacy static designs that fail to yield favorable capacity curves, positioning Vortex gliders as a high-conviction leader.`;
    }
    
    return `${activeStartup.name} demonstrates a superior net expansion runrate of ${activeStartup.monthlyGrowthRate}% relative to peer group incumbents. Low burn rate parameter coefficients indicate a sturdy equity buffer preventing short-term capital stress.`;
  }, [activeStartup]);

  return (
    <div id="comps-analysis-workspace" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header, No borders on cards/grids */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 5 // Peer Arbitrage
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Layers className="w-5 h-5 text-emerald-600" /> AI Comparable Companies Analysis
          </h3>
          <p className="text-xs text-slate-505 font-medium">
            Dynamic competitive analysis ranking Similar startups relative to {activeStartup.name} across 5 core VC indices.
          </p>
        </div>

        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-blue-500 block animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-slate-400">MULTIPLES UPDATED: REAL-TIME</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Connection comparison matrix / table - STRICTLY NO BORDERS ENFORCED */}
        <div className="lg:col-span-2 overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border-none">
            <thead>
              <tr className="bg-slate-50 text-slate-450 font-black uppercase text-[9px] tracking-wider">
                <th className="py-3 px-4 rounded-l-2xl">Company / Asset</th>
                <th className="py-3 px-3">Valuation (Est.)</th>
                <th className="py-3 px-3 text-center">ARR (Est.)</th>
                <th className="py-3 px-3 text-center">Mo. Growth</th>
                <th className="py-3 px-3 text-center">Funding</th>
                <th className="py-3 px-3 text-center">Market Share</th>
                <th className="py-3 px-4 rounded-r-2xl">Moat Guard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {compeers.map((peer, idx) => {
                const isTarget = peer.name.includes('Target');
                return (
                  <tr 
                    key={idx} 
                    className={`transition-colors ${
                      isTarget ? 'bg-blue-50/40 text-blue-900 font-bold' : 'text-slate-600 hover:bg-slate-50/40'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                      <span className="text-xs">{isTarget ? '🎯' : '🏢'}</span>
                      <span className="truncate max-w-[120px]">{peer.name.replace(' (Target)', '')}</span>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold">${peer.valuation.toFixed(1)}M</td>
                    <td className="py-3.5 px-3 text-center font-mono">${peer.revenue.toFixed(1)}M</td>
                    <td className="py-3.5 px-3 text-center text-emerald-600 font-mono font-bold">+{peer.growth.toFixed(1)}%</td>
                    <td className="py-3.5 px-3 text-center font-mono">${peer.funding.toFixed(1)}M</td>
                    <td className="py-3.5 px-3 text-center">
                      <div className="flex items-center justify-center gap-1 bg-slate-100/80 rounded-lg px-2 py-1 max-w-[56px] mx-auto">
                        <span className="font-mono text-[10px] font-bold text-slate-700">{peer.marketShare}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold">
                      <span className={`text-[9px] uppercase px-2 py-1 rounded ${
                        isTarget ? 'bg-blue-100 text-blue-700' :
                        peer.position.includes('Leader') ? 'bg-emerald-100 text-emerald-700' :
                        peer.position.includes('Challenger') ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {peer.position}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* AI Positioning Analysis Workspace Panel - NO BORDERS */}
        <div className="bg-slate-50/50 p-6 rounded-2xl text-left border-none flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-1 px-2.5 rounded-lg bg-blue-100 text-blue-700 text-[9px] font-black uppercase">
                AI Agent Output
              </span>
              <span className="text-[10px] font-bold text-slate-400">Positioning Audit</span>
            </div>

            <h4 className="text-sm font-black text-slate-900 tracking-tight leading-snug">
              Competitive positioning analysis model suggests strong commercial premium.
            </h4>

            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              {positioningAnalysis}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/60 mt-4">
            <span className="text-[9px] text-[#2563EB] font-bold uppercase tracking-wider block">Comparative Valuation Advice</span>
            <div className="flex items-center gap-1 mt-1 font-sans text-[11px] text-slate-500 font-semibold leading-relaxed">
              <span>Exit outcomes modeled across multiple scenarios yield a stable ROI factor of </span>
              <span className="text-blue-600 font-black">{activeStartup.expectedROI}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
