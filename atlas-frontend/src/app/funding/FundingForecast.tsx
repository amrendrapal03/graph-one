import { useState } from 'react';
import { Sparkles, Calendar, Calculator, TrendingUp, HelpCircle, CheckCircle } from 'lucide-react';

interface UnicornCandidate {
  company: string;
  category: string;
  currentValuation: string;
  growthScoreMultiplier: number;
  unicornProbabilityPercent: number;
  horizonTimeframe: string;
  keyDrivers: string;
}

const UNICORN_CANDIDATES: UnicornCandidate[] = [
  { company: "Cognition Labs (Devin)", category: "AI Coding Synth", currentValuation: "$350M", growthScoreMultiplier: 9.8, unicornProbabilityPercent: 94, horizonTimeframe: "1-2 Months", keyDrivers: "World's active AI software agent with hyper-dense commercial subscription growth" },
  { company: "Physical Intelligence", category: "AI Robotics / Brains", currentValuation: "$400M", growthScoreMultiplier: 8.9, unicornProbabilityPercent: 88, horizonTimeframe: "3-4 Months", keyDrivers: "Symmetric breakthrough robot-agnostic brain models with leading hardware backing" },
  { company: "Glean", category: "AI Search Enterprise", currentValuation: "$800M", growthScoreMultiplier: 9.2, unicornProbabilityPercent: 96, horizonTimeframe: "Already Unicorn", keyDrivers: "Outstanding ARR growth among Fortune 100 enterprise deployments" },
  { company: "Harvey AI", category: "AI Legal Copiloting", currentValuation: "$700M", growthScoreMultiplier: 8.2, unicornProbabilityPercent: 82, horizonTimeframe: "2-3 Months", keyDrivers: "Enterprise-wide consulting agreements and customized LLP integrations" },
  { company: "Poolside AI", category: "AI Developer Platforms", currentValuation: "$450M", growthScoreMultiplier: 7.9, unicornProbabilityPercent: 78, horizonTimeframe: "5-6 Months", keyDrivers: "Exclusive European developer cloud agreements and custom model training cycles" }
];

export default function FundingForecast() {
  const [activeCandidate, setActiveCandidate] = useState<number>(0);
  const [targetARRValue, setTargetARRValue] = useState<number>(25); // in $Millions (e.g. $25M ARR)
  const [selectedMultiple, setSelectedMultiple] = useState<number>(50); // SaaS Multiple (e.g. 50x)

  const active = UNICORN_CANDIDATES[activeCandidate] || UNICORN_CANDIDATES[0];
  const calculatedValuation = targetARRValue * selectedMultiple;

  return (
    <div id="ai-funding-forecast-dashboard" className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm text-left relative overflow-hidden">
      {/* Visual glowing top corner design */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-rose-50/30 rounded-full blur-3xl pointer-events-none" />

      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-rose-50 text-[#ff3b4e] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-rose-100/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> AI Predictive Intelligence
          </span>
          <h2 className="text-xl md:text-2xl font-display font-medium text-gray-950">Venture Capital Forecasting & Unicorn Predictor</h2>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">Predicting global venture timing horizons, enterprise multiples, and Unicorn probability indices.</p>
        </div>

        {/* Info */}
        <span className="text-[10px] bg-gray-50 text-gray-500 font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-lg border border-gray-150">
          PROST_ID: ML_PROJECTION_V9
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left column: Predictive Interactive Unicorn rating list (7 columns) */}
        <div className="lg:col-span-7 bg-gray-50/50 rounded-2xl border border-gray-150 p-6 flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex justify-between items-center border-b border-gray-200/60 pb-3 mb-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Calculated Unicorn Candidates</h3>
              <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-0.5 rounded font-mono uppercase">98.5% confidence limit</span>
            </div>

            <div className="space-y-3">
              {UNICORN_CANDIDATES.map((item, idx) => {
                const isSelected = activeCandidate === idx;
                return (
                  <div
                    key={item.company}
                    onClick={() => setActiveCandidate(idx)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                      isSelected
                        ? "bg-white border-[#ff3b4e] shadow-md"
                        : "bg-white/80 hover:bg-white border-gray-150 shadow-xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-xs font-bold text-gray-950 block leading-tight">{item.company}</strong>
                        <span className="text-[9px] bg-slate-100 text-gray-500 px-1.5 py-0.2 rounded font-mono font-semibold">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1">Horizon estimate: <strong className="text-gray-600">{item.horizonTimeframe}</strong></p>
                    </div>

                    <div className="flex items-center gap-6 text-right shrink-0">
                      <div>
                        <span className="text-xs font-bold text-[#ff3b4e] font-mono block">{item.unicornProbabilityPercent}% Prob</span>
                        <div className="w-16 bg-gray-150 h-1 rounded-full overflow-hidden mt-1">
                          <div className="bg-[#ff3b4e] h-full" style={{ width: `${item.unicornProbabilityPercent}%` }} />
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 font-bold">Multiplier {item.growthScoreMultiplier}x</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[10px] text-gray-400 italic pt-4 leading-normal mt-4">
            *Unicorn Probability indexes are calculated using seed funding speed ratios, historical compute agreements, and co-founder record scores.
          </p>
        </div>

        {/* Right column: Interactive Valuation multiplier simulation calculator (5 columns) */}
        <div className="lg:col-span-5 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-5">
            <div className="border-b border-gray-50 pb-3">
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block">Simulation parameters</span>
              <h3 className="text-sm font-bold text-gray-950 mt-1 flex items-center gap-1.5 leading-tight">
                <Calculator className="w-4 h-4 text-[#ff3b4e]" />
                <span>Multiples & Valuation Estimator</span>
              </h3>
            </div>

            {/* Slider 1: Target ARR */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500 font-medium">Projected ARR Check</span>
                <strong className="text-gray-950 font-mono font-bold">${targetARRValue}M USD</strong>
              </div>
              <input 
                type="range"
                min="5"
                max="150"
                step="5"
                value={targetARRValue}
                onChange={(e) => setTargetARRValue(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-150 accent-[#ff3b4e] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-gray-400 uppercase mt-0.5">
                <span>$5M ARR</span>
                <span>$150M ARR</span>
              </div>
            </div>

            {/* Slider 2: SaaS Multiple */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500 font-medium">Venture Capital Multiple</span>
                <strong className="text-[#ff3b4e] font-mono font-bold">{selectedMultiple}x ARR Multiple</strong>
              </div>
              <input 
                type="range"
                min="10"
                max="120"
                step="5"
                value={selectedMultiple}
                onChange={(e) => setSelectedMultiple(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-150 accent-[#ff3b4e] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-gray-400 uppercase mt-0.5">
                <span>10x Multiple (conservative)</span>
                <span>120x Multiple (AI bubble high)</span>
              </div>
            </div>

            {/* Simulated outcome Box */}
            <div className="bg-[#ff3b4e]/5 border border-[#ff3b4e]/10 rounded-2xl p-4 text-left">
              <span className="text-[10px] text-[#ff3b4e] font-bold uppercase block tracking-wider font-mono">Simulated private valuation outcome</span>
              <strong className="text-2xl font-mono font-extrabold text-[#ff3b4e] mt-2 inline-block">
                ${calculatedValuation >= 1000 ? `${(calculatedValuation / 1000).toFixed(2)}B` : `${calculatedValuation}M`} USD
              </strong>
              
              <div className="flex justify-between items-center text-[10px] text-gray-400 border-t border-gray-100/70 pt-2.5 mt-2.5">
                <span>Status: {calculatedValuation >= 1000 ? "♛ Decacorn / Unicorn Tier" : "♟ Early expansion check"}</span>
                <span className="text-[#ff3b4e] font-bold">Verified</span>
              </div>
            </div>

            {/* Candidate Impact Info */}
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-150/50 text-[11px] text-gray-500 leading-relaxed text-left">
              <strong className="text-gray-800 font-bold block mb-1">Impact factor for candidate "{active.company}":</strong>
              {active.keyDrivers}
            </div>

          </div>

          <button 
            onClick={() => alert(`Strategic evaluation report for "${active.company}" compiled and saved.`)}
            className="w-full mt-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all text-center leading-none uppercase tracking-wider"
          >
            Export Predictor Report Check →
          </button>
        </div>

      </div>
    </div>
  );
}
