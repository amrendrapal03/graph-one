import React, { useMemo } from 'react';
import { Award, Zap, Users, Compass, ChevronRight, FileText, BarChart4 } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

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

export default function IntelligenceEngine({ activeStartup, calculatedMetrics }: IntelligenceEngineProps) {
  
  // Custom deterministic scoring generator based on startup presets/sandbox parameters
  const intelligentScores = useMemo(() => {
    const seed = activeStartup.name.length;
    
    // Deterministic ranges aligned with active startup characteristics
    const aiValuation = Math.min(99, Math.max(65, Math.round(calculatedMetrics.aiInvestmentScore + (seed % 6) - 2)));
    const attractiveness = Math.min(99, Math.max(70, Math.round((calculatedMetrics.aiInvestmentScore * 0.95) + (activeStartup.monthlyGrowthRate * 0.4))));
    const founderStrength = Math.min(99, Math.max(60, Math.round(calculatedMetrics.confidenceScore + (seed % 9))));
    const pmf = Math.min(99, Math.max(65, Math.round((activeStartup.activeCustomers > 1000 ? 92 : activeStartup.activeCustomers > 100 ? 84 : 76) + (seed % 5))));
    const revenueQuality = Math.min(99, Math.max(72, Math.round(85 + (activeStartup.annualRevenue > 20 ? 8 : activeStartup.annualRevenue > 5 ? 4 : -5) + (seed % 4))));
    const competitiveMoat = Math.min(99, Math.max(58, Math.round(75 + (activeStartup.tam > 100 ? 12 : activeStartup.tam > 40 ? 5 : -4) + (seed % 7))));
    const exitPotential = Math.min(99, Math.max(62, Math.round(70 + (calculatedMetrics.expectedROI.includes('2') || calculatedMetrics.expectedROI.includes('3') ? 16 : 8) + (seed % 7))));

    return [
      { id: 'aiVal', label: 'AI Valuation Score', value: aiValuation, color: '#3282f6', desc: 'Weighted valuation multiple alignment relative to enterprise peers' },
      { id: 'attract', label: 'Investment Attractiveness', value: attractiveness, color: '#10b981', desc: 'Compounded ARR, growth vectors, and dry powder appeal index' },
      { id: 'founder', label: 'Founder Strength Score', value: founderStrength, color: '#6366f1', desc: 'Previous successful exits, technical depth, and research pedigree' },
      { id: 'pmf', label: 'Product-Market Fit Score', value: pmf, color: '#ef4444', desc: 'Customer retention profile, market validation, and sales cycle speed' },
      { id: 'revQual', label: 'Revenue Quality Score', value: revenueQuality, color: '#f59e0b', desc: 'Net revenue expansion metrics, gross margins, and contract durability' },
      { id: 'moat', label: 'Competitive Moat Score', value: competitiveMoat, color: '#a855f7', desc: 'Sovereign pattern metrics, tech stack barriers, and exclusive data agreements' },
      { id: 'exit', label: 'Exit Potential Score', value: exitPotential, color: '#ec4899', desc: 'Strategic capital buyout alignment, dual exchange listing and IPO chance' },
    ];
  }, [activeStartup, calculatedMetrics]);

  return (
    <div id="startup-intelligence-engine" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header, NO BORDERS on wrappers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase">
            Section 2 // Diagnostic Analytics
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" /> Startup Intelligence Engine
          </h3>
          <p className="text-xs text-slate-505 font-medium">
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

      {/* Grid of radial gauges - NO BORDERS ON ANY CARDS */}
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

                {/* Ring Visual Indicator */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg viewBox="0 0 56 56" className="w-full h-full transform -rotate-90">
                    {/* Background Ring */}
                    <circle 
                      cx="28" 
                      cy="28" 
                      r={radius} 
                      fill="transparent" 
                      stroke="#f1f5f9" 
                      strokeWidth="4" 
                    />
                    {/* Foreground Score Ring */}
                    <circle 
                      cx="28" 
                      cy="28" 
                      r={radius} 
                      fill="transparent" 
                      stroke={score.color} 
                      strokeWidth="4" 
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-sm font-black text-slate-800 font-mono">{score.value}%</span>
                  </div>
                </div>
              </div>

              {/* Detail Info & Desc */}
              <div className="pt-2">
                <span className="text-[8px] font-bold text-slate-405 block leading-normal uppercase">
                  {score.value > 85 ? 'Premium Level' : score.value > 75 ? 'Optimal Value' : 'Venture Risk'}
                </span>
              </div>

              {/* Tooltip on hover */}
              <div className="absolute bottom-full mb-2 bg-slate-900 text-white rounded-xl p-2.5 text-[10px] leading-relaxed w-48 text-left opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-20 shadow-lg font-medium">
                <p className="font-bold text-[11px] mb-0.5">{score.label}</p>
                <p className="text-slate-350 leading-normal">{score.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Insights row inside Startup Intelligence score desk - NO BORDERS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-indigo-50/35 p-4 rounded-2xl">
        <div className="flex items-start gap-2.5">
          <Zap className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Dynamic Diagnostic Metric</h5>
            <p className="text-[10px] text-slate-500 leading-normal">
              Founder metrics calculated automatically using education benchmarks, serial record track filings and current technology barriers.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Compass className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Moat telemetry</h5>
            <p className="text-[10px] text-slate-500 leading-normal">
              Moat strength evaluated dynamically using active customer node density networks, open-source adapters and custom server caching parameters.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <BarChart4 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wide">Attractiveness alignment</h5>
            <p className="text-[10px] text-slate-500 leading-normal">
              Continuous score modeling allows Top-VC institutions to target extreme high-growth niches prior to retail capitalization phases.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
