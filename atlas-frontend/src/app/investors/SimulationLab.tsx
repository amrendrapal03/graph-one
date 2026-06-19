import React, { useState, useMemo } from 'react';
import { Sliders, HelpCircle, DollarSign, Activity, Percent, ArrowRightLeft } from 'lucide-react';
import { StartupPreset } from './investorData';

interface SimulationLabProps {
  activeStartup: StartupPreset;
}

export default function SimulationLab({ activeStartup }: SimulationLabProps) {
  const [checkSize, setCheckSize] = useState<number>(5.0); // Millions $
  const [entryValuation, setEntryValuation] = useState<number>(45.0); // Millions $
  const [dilutionBuffer, setDilutionBuffer] = useState<number>(15.0); // Percent %

  // Calculated simulation variables
  const simulationResults = useMemo(() => {
    // 1. Initial ownership acquired
    const initialOwnership = (checkSize / entryValuation) * 100;
    
    // 2. Net dilution impact
    const finalOwnership = initialOwnership * (1 - dilutionBuffer / 100);
    
    // 3. Multiplier & Future Exit Valuation based on active startup category/growth
    const categoryFactor = activeStartup.category.includes('Enterprise') ? 5.5 :
                            activeStartup.category.includes('Bio') ? 7.2 : 6.0;
    const estExitValuation = entryValuation * (1 + (activeStartup.monthlyGrowthRate / 100) * categoryFactor);
    
    // 4. ROI multiple
    const exitProceeds = (estExitValuation * (finalOwnership / 100));
    const roiMultiple = exitProceeds / checkSize;

    // 5. Acquisition vs IPO probabilities
    const acqProb = Math.min(85, Math.max(10, Math.round(55 + (activeStartup.activeCustomers > 1000 ? 15 : -10))));
    const ipoProb = Math.min(45, Math.max(5, Math.round(15 + (activeStartup.annualRevenue > 15 ? 20 : -5))));
    const writeOffProb = Math.max(5, 100 - acqProb - ipoProb);

    return {
      initialOwnership: parseFloat(initialOwnership.toFixed(2)),
      finalOwnership: parseFloat(finalOwnership.toFixed(2)),
      exitValuation: Math.round(estExitValuation),
      exitProceeds: parseFloat(exitProceeds.toFixed(2)),
      roiMultiple: parseFloat(roiMultiple.toFixed(1)),
      acqProb,
      ipoProb,
      writeOffProb
    };
  }, [checkSize, entryValuation, dilutionBuffer, activeStartup]);

  return (
    <div id="simulation-lab-panel" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header, No border */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 6 // Syndicate Modeling
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Sliders className="w-5 h-5 text-emerald-600 animate-pulse" /> Investment Simulation Lab
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Simulate cash inputs, pre-money variables, and dilution coefficients to predict future exit returns under GPT modeling.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <span>Active Focus: {activeStartup.name}</span>
        </div>
      </div>

      {/* Main Grid: Input Sliders + AI Return Scenarios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sliders Input Workspaces - STRICTLY NO BORDERS ENFORCED */}
        <div className="space-y-6 bg-slate-50/50 p-6 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Simulation Sliders</span>
          
          <div className="space-y-5">
            {/* Slider 1: Investment Check Size */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                  <DollarSign className="w-4 h-4 text-blue-600" /> Investment Amount
                </span>
                <strong className="text-xs text-slate-900 font-mono font-black">${checkSize.toFixed(1)}M USD</strong>
              </div>
              <input 
                type="range"
                min="0.5"
                max="50.0"
                step="0.5"
                value={checkSize}
                onChange={(e) => setCheckSize(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Slider 2: Entry Valuation */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                  📊 Entry Pre-Money Valuation
                </span>
                <strong className="text-xs text-slate-900 font-mono font-black">${entryValuation.toFixed(1)}M USD</strong>
              </div>
              <input 
                type="range"
                min="5.0"
                max="400.0"
                step="2.5"
                value={entryValuation}
                onChange={(e) => setEntryValuation(parseFloat(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            {/* Slider 3: Dilution Buffer */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                  <Percent className="w-4 h-4 text-rose-500" /> Anticipated Dilution Buffer
                </span>
                <strong className="text-xs text-slate-900 font-mono font-black">{dilutionBuffer}% Series B</strong>
              </div>
              <input 
                type="range"
                min="0"
                max="75"
                step="5"
                value={dilutionBuffer}
                onChange={(e) => setDilutionBuffer(parseInt(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-3 bg-white/70 rounded-xl space-y-1 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Acquired Equity Yield</span>
            <div className="flex justify-center items-baseline gap-1 mt-1">
              <span className="text-xl font-black text-slate-800">{simulationResults.initialOwnership}%</span>
              <span className="text-[9px] text-[#2563EB] font-bold uppercase tracking-wider">Initial</span>
              <ArrowRightLeft className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-xl font-black text-[#059669]">{simulationResults.finalOwnership}%</span>
              <span className="text-[9px] text-[#059669] font-bold uppercase tracking-wider">Post-dilution</span>
            </div>
          </div>
        </div>

        {/* AI Exit Scenario Predictions Panel - NO BORDERS */}
        <div className="flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">AI Return Predictions</span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[9px] font-bold rounded uppercase">
                GPT-Scenarios Model
              </span>
            </div>

            {/* Simulated ROI Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50/50 p-[18px] rounded-2xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Exit Valuation Target</span>
                <span className="text-2xl font-black text-slate-800 font-mono">${simulationResults.exitValuation}M</span>
                <span className="text-[9px] text-emerald-600 font-bold block mt-1">Estimated Compounded Goal</span>
              </div>

              <div className="bg-slate-50/50 p-[18px] rounded-2xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Predicted ROI Multiple</span>
                <span className="text-2xl font-black text-blue-600 font-mono">{simulationResults.roiMultiple}x</span>
                <span className="text-[9px] text-blue-600 font-bold block mt-1">Target Yield Multiple</span>
              </div>
            </div>

            {/* Exit proceeds calculations help block */}
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Acquired net equity of <strong className="text-slate-700">{simulationResults.finalOwnership}%</strong> yields an estimated capital proceed of <strong className="text-blue-600">${simulationResults.exitProceeds}M USD</strong> upon exit stage. Returns include a dilution buffer representing seed protection covenants.
            </p>

            {/* Probabilities horizontal bar map */}
            <div className="space-y-2">
              <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider block">Strategic Exit Likelihood Matrix</span>
              <div className="w-full bg-slate-100 h-6.5 rounded-xl overflow-hidden flex relative text-[9px] font-black text-white font-mono leading-none">
                <div 
                  className="bg-emerald-500 h-full flex items-center justify-center transition-all"
                  style={{ width: `${simulationResults.acqProb}%` }}
                >
                  {simulationResults.acqProb > 15 && `ACQ ${simulationResults.acqProb}%`}
                </div>
                <div 
                  className="bg-blue-500 h-full flex items-center justify-center transition-all"
                  style={{ width: `${simulationResults.ipoProb}%` }}
                >
                  {simulationResults.ipoProb > 15 && `IPO ${simulationResults.ipoProb}%`}
                </div>
                <div 
                  className="bg-rose-500 h-full flex items-center justify-center transition-all text-center"
                  style={{ width: `${simulationResults.writeOffProb}%` }}
                >
                  {simulationResults.writeOffProb > 10 && `FAIL`}
                </div>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Acquisition</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Dual IPO Listing</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-rose-500 rounded-full" /> Venture write-off hazard</span>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-slate-400 pt-3 leading-normal border-t border-slate-100 mt-4 font-semibold text-center italic">
            *Simulation calculations are representational indices computed via real-time ARR. Past trajectory does not guarantee final returns.
          </p>
        </div>

      </div>

    </div>
  );
}
