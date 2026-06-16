import { useState } from 'react';
import { TrendingUp, Award, Thermometer, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';

interface SentimentSector {
  sector: string;
  sentimentScore: number; // 0 to 100
  momentum: 'bullish' | 'stable' | 'bearish';
  confidencePercent: number;
  leadingIndicator: string;
}

const SECTOR_SENTIMENTS: SentimentSector[] = [
  { sector: "Foundation Models", sentimentScore: 84, momentum: "bullish", confidencePercent: 92, leadingIndicator: "TPU allocation spikes & sovereign compute clusters" },
  { sector: "AI Coding Editors", sentimentScore: 92, momentum: "bullish", confidencePercent: 95, leadingIndicator: "Exponential developer ARR scaling & high DAU retention" },
  { sector: "AI Search Agents", sentimentScore: 78, momentum: "bullish", confidencePercent: 88, leadingIndicator: "Commercial search engine market-share displacement" },
  { sector: "AI Robotics & Edge Nodes", sentimentScore: 65, momentum: "stable", confidencePercent: 78, leadingIndicator: "Early physical dexterity test benchmarks" },
  { sector: "AI Voice & Text-to-Speech", sentimentScore: 71, momentum: "stable", confidencePercent: 84, leadingIndicator: "Audio translation scaling & multi-lingual expansion" }
];

export default function MarketSentiment() {
  const [selectedIndex, setSelectedIndex] = useState<number>(1);
  const [fearGreedValue, setFearGreedValue] = useState<number>(85); // 85% Greed (Extreme confidence)
  
  const activeSector = SECTOR_SENTIMENTS[selectedIndex] || SECTOR_SENTIMENTS[0];

  return (
    <div id="market-sentiment-container" className="bg-white rounded-3xl p-6 md:p-8 shadow-sm text-left relative overflow-hidden">
      {/* Visual background ambient details */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-50/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-red-50 text-[#ff3b4e] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full mb-2 shadow-3xs">
            <Thermometer className="w-3.5 h-3.5" /> Sector Confidence Tracker
          </span>
          <h2 className="text-xl md:text-2xl font-display font-medium text-gray-900 font-sans">Market Sentiment Index</h2>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">Monitoring investment urgency, sector fear-and-greed indexes, and sovereign sentiment.</p>
        </div>

        {/* Live Simulation Control */}
        <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-xl text-xs shadow-3xs">
          <input 
            type="range"
            min="10"
            max="100"
            value={fearGreedValue}
            onChange={(e) => setFearGreedValue(parseInt(e.target.value))}
            className="w-24 accent-[#ff3b4e] cursor-pointer"
          />
          <span className="font-mono text-[10px] font-bold text-gray-700 whitespace-nowrap">
            Sentiment: {fearGreedValue >= 75 ? "Extreme Greed" : fearGreedValue >= 50 ? "Greed/Confidence" : "Risk-Averse"} ({fearGreedValue}%)
          </span>
        </div>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Dial & Gauge indicator card */}
        <div className="lg:col-span-5 bg-gray-50/50 rounded-2xl p-6 flex flex-col justify-between items-center relative text-center min-h-[320px] shadow-sm">
          <div className="w-full text-left">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Consensus Meter</h4>
            <h3 className="text-sm font-bold text-gray-900 mt-0.5 pl-1">Venture Liquidity Appetite</h3>
          </div>

          {/* Visual Arc dial */}
          <div className="relative flex items-center justify-center my-4">
            <svg className="w-40 h-24" viewBox="0 0 100 50">
              {/* Backing Track arc */}
              <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e5e7eb" strokeWidth="8" strokeLinecap="round" />
              {/* Colored active path */}
              <path 
                d="M 10 50 A 40 40 0 0 1 90 50" 
                fill="none" 
                stroke="#ff3b4e" 
                strokeWidth="8" 
                strokeLinecap="round"
                strokeDasharray="126"
                strokeDashoffset={126 - (126 * (fearGreedValue - 10)) / 90} 
                className="transition-all duration-300"
              />
              
              <text x="50" y="44" textAnchor="middle" className="text-[12px] font-mono font-black fill-gray-900">
                {fearGreedValue}
              </text>
            </svg>

            {/* Float values markers */}
            <div className="absolute -bottom-1 left-2 text-[998] font-mono text-[9px] text-gray-400 font-bold uppercase">10% Caution</div>
            <div className="absolute -bottom-1 right-2 text-[998] font-mono text-[9px] text-[#ff3b4e] font-bold uppercase">100% Greed</div>
          </div>

          <div className="w-full bg-white rounded-xl p-3.5 text-xs text-slate-650 text-left shadow-sm">
            <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Weekly Risk Synopsis</span>
            <p className="leading-relaxed font-sans font-medium">
              We are recording <strong className="text-gray-900">{fearGreedValue >= 75 ? "Extreme Capital Aggression" : "Balanced Venture Accumulation"}</strong> across seed allocations, driven by high private ARR multiples and rapid technological scaling.
            </p>
          </div>
        </div>

        {/* Right Sectors List Matrix with Detailed metrics selection */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-2xl p-4 md:p-6 shadow-sm">
          
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Artificial intelligence Sector Confidence</h4>
            
            <div className="space-y-2.5">
              {SECTOR_SENTIMENTS.map((item, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <div
                    key={item.sector}
                    onClick={() => setSelectedIndex(idx)}
                    className={`p-3 rounded-xl transition-all cursor-pointer flex justify-between items-center gap-4 ${
                      isSelected
                        ? "bg-[#ff3b4e]/5 translate-x-1 shadow-sm"
                        : "bg-white hover:bg-gray-50 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        item.momentum === "bullish" ? "bg-emerald-500 animate-pulse" : "bg-amber-400"
                      }`} />
                      <div>
                        <span className="text-xs font-bold text-gray-900 block leading-tight">{item.sector}</span>
                        <span className="text-[10px] text-gray-400 font-medium">Confidence: {item.confidencePercent}%</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-right shrink-0">
                      <div>
                        <span className="font-mono text-xs font-bold text-gray-900">{item.sentimentScore}/100</span>
                        <span className="text-[9px] text-gray-400 block font-semibold uppercase">{item.momentum}</span>
                      </div>
                      
                      <button className={`p-1.5 rounded-lg transition-colors ${
                        isSelected ? "bg-white text-[#ff3b4e] shadow-3xs" : "bg-gray-50 text-gray-400 shadow-3xs"
                      }`}>
                        <TrendingUp className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Deep inspection result block */}
          <div className="mt-5 p-3.5 bg-gray-50 rounded-xl flex items-start gap-3.5 text-xs text-left shadow-2xs">
            <div className="p-2 bg-rose-50 rounded-xl text-[#ff3b4e] shrink-0 shadow-3xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase block font-mono">Leading Catalyst Benchmark for {activeSector.sector}</span>
              <p className="text-gray-650 leading-relaxed font-sans font-medium mt-1">
                {activeSector.leadingIndicator}
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
