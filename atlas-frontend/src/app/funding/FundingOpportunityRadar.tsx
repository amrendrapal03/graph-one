import { useState } from 'react';
import { FUNDING_RADAR_ITEMS, FORECAST_ITEMS } from '../data';
import { Target, Activity, Compass, Milestone, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';

export default function FundingOpportunityRadar() {
  const [activeStageFilter, setActiveStageFilter] = useState<string>("all");

  const stagesList = [
    { value: "all", label: "All Radars" },
    { value: "Recently Funded", label: "Recently Funded" },
    { value: "Seeking Investment", label: "Seeking Investment" },
    { value: "Seed Stage", label: "Seed Stage" },
    { value: "Series A", label: "Series A" },
    { value: "Series B", label: "Series B" },
    { value: "IPO Ready", label: "IPO Ready" }
  ];

  const filteredQueue = activeStageFilter === "all"
    ? FUNDING_RADAR_ITEMS
    : FUNDING_RADAR_ITEMS.filter(item => item.stage.toLowerCase() === activeStageFilter.toLowerCase());

  return (
    <div id="funding-outlook-split" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* 1. Opportunity Radar */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Growth Outlook</h3>
              <h2 className="text-lg font-display font-bold text-gray-900 mt-0.5">Funding Opportunity Radar</h2>
            </div>
            <div className="p-1.5 bg-[#ff3b4e]/10 text-[#ff3b4e] rounded-lg">
              <Compass className="w-5 h-5" />
            </div>
          </div>

          {/* Quick tabs filters */}
          <div className="flex flex-wrap gap-1 mb-5">
            {stagesList.map((st) => (
              <button
                id={`radar-filter-btn-${st.value.toLowerCase().replace(/\s+/g, '-')}`}
                key={st.value}
                onClick={() => setActiveStageFilter(st.value)}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                  activeStageFilter === st.value
                    ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/30 text-[#ff3b4e]'
                    : 'bg-white border-gray-100 text-gray-400 hover:text-gray-700'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {filteredQueue.map((item, idx) => (
              <div
                id={`radar-item-${idx}`}
                key={idx}
                className="p-3 bg-gray-50/50 hover:bg-gray-50 border border-gray-100 rounded-xl flex justify-between items-center transition-all"
              >
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{item.company}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold mt-0.5">Classification: {item.stage}</p>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <span className="text-[9px] text-gray-400 font-medium tracking-wide uppercase block">Probability</span>
                    <strong className="text-xs font-mono font-bold text-gray-800">{item.probabilityPercent}%</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-medium tracking-wide uppercase block">Confidence</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider ${
                      item.confidence === 'High' 
                        ? 'bg-emerald-50 text-emerald-600' 
                        : item.confidence === 'Medium' 
                        ? 'bg-amber-50 text-amber-600' 
                        : 'bg-rose-50 text-rose-600'
                    }`}>
                      {item.confidence}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-gray-400 italic mt-4 pt-3 border-t border-gray-50">
          * Radar indices compute capital deployment urgencies based on job hiring expansion datasets.
        </div>
      </div>

      {/* 2. AI Funding Forecast (Bloomberg + Crunchbase feel) */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Predictive Logic</h3>
              <h2 className="text-lg font-display font-bold text-gray-900 mt-0.5">Venture Funding Forecast</h2>
            </div>
            <div className="p-1.5 bg-[#ff3b4e]/10 text-[#ff3b4e] rounded-lg">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          <p className="text-xs text-gray-400 mb-4">Most likely to finalize next equity rounds in the coming months:</p>

          <div className="space-y-4">
            {FORECAST_ITEMS.slice(0, 4).map((item) => (
              <div 
                id={`forecast-row-${item.rank}`}
                key={item.rank} 
                className="flex items-center justify-between p-3.5 bg-gray-50/70 border border-gray-100 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-md bg-gray-900 text-white flex items-center justify-center font-bold text-xs font-mono">
                    {item.rank}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 leading-none">{item.company}</h4>
                    <span className="text-[10px] text-gray-400 font-semibold mt-1 inline-block">{item.category} • Target ${item.targetAmount}M</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-[#ff3b4e]">{item.probability}% Propensity</span>
                  <div className="w-24 bg-gray-200 h-1 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-[#ff3b4e] h-full" style={{ width: `${item.probability}%` }} />
                  </div>
                  <span className="text-[10px] text-gray-400 mt-1 block">Est. timeline: {item.estimatedTimeline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-gray-50 flex justify-between items-center text-xs">
          <span className="text-gray-450 font-medium">Model Confidence: High (91% Acc)</span>
          <button className="text-[#ff3b4e] font-bold text-xs py-1">
            Unlock Full Outlook →
          </button>
        </div>
      </div>

    </div>
  );
}
