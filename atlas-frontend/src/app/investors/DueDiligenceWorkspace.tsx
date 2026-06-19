import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, Sparkles, AlertTriangle, RefreshCw, X } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

interface DueDiligenceWorkspaceProps {
  activeStartup: StartupPreset;
}

export default function DueDiligenceWorkspace({ activeStartup }: DueDiligenceWorkspaceProps) {
  const [activeFile, setActiveFile] = useState<'pitch' | 'finance' | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Trigger simulated file processing
  const handleUploadSimulate = (type: 'pitch' | 'finance') => {
    setIsUploading(true);
    setActiveFile(type);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleResetFile = () => {
    setActiveFile(null);
    setUploadProgress(0);
    setIsUploading(false);
  };

  return (
    <div id="ai-due-diligence-workspace" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Header, No border */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block font-sans">
            Section 9 // Document Extraction
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5 font-sans">
            📂 AI Due Diligence Workspace
          </h3>
          <p className="text-xs text-slate-505 font-medium font-sans">
            Simulate uploading investor decks or capitalization spreadsheets; AI automatically extracts core metrics, alerts and compliance red-flags.
          </p>
        </div>

        {activeFile && (
          <button 
            onClick={handleResetFile}
            className="px-3.5 py-2 hover:bg-slate-150 bg-slate-50 text-slate-705 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer outline-none"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Close Analysis
          </button>
        )}
      </div>

      {!activeFile ? (
        /* Upload Drag Area - NO BORDERS */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div 
            onClick={() => handleUploadSimulate('pitch')}
            className="p-10 bg-slate-50/50 hover:bg-slate-50 hover:shadow-2xs rounded-3xl text-center space-y-3 cursor-pointer transition-all flex flex-col items-center justify-center min-h-[224px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-1">
              <Upload className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-black text-slate-800 uppercase tracking-wide block">Upload Pitch Deck (.PDF)</span>
              <span className="text-[10px] text-slate-450 block mt-1">Drag and drop or click to run AI deck auditor</span>
            </div>
          </div>

          <div 
            onClick={() => handleUploadSimulate('finance')}
            className="p-10 bg-slate-50/50 hover:bg-slate-50 hover:shadow-2xs rounded-3xl text-center space-y-3 cursor-pointer transition-all flex flex-col items-center justify-center min-h-[224px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-1">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-black text-slate-800 uppercase tracking-wide block">Upload Financial Model (.XLSX)</span>
              <span className="text-[10px] text-slate-450 block mt-1">Audit balance sheets, cap table structures and burn runrates</span>
            </div>
          </div>

        </div>
      ) : (
        /* Processing / Completed results display - STRICTLY NO BORDERS */
        <div className="bg-slate-50/50 p-6 rounded-2xl space-y-6">
          
          {isUploading ? (
            /* Animated Progress bar */
            <div className="py-16 text-center space-y-4">
              <div className="inline-block p-4 rounded-full bg-blue-50 animate-spin">
                ⏳
              </div>
              <div className="max-w-xs mx-auto space-y-2">
                <span className="text-xs font-bold text-slate-600 block uppercase">Analysing raw layout grids: {uploadProgress}%</span>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                </div>
              </div>
            </div>
          ) : (
            /* Extracted Data Blocks */
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600 animate-bounce" />
                  <div>
                    <h4 className="text-sm font-black text-slate-900 leading-none">
                      {activeFile === 'pitch' ? 'PITCH_DECK_AUDIT.PDF' : 'FINANCIAL_SUMMARY_LATEST.XLSX'}
                    </h4>
                    <span className="text-[9px] text-slate-400 font-mono font-bold">SHA-256: ee34b12c9fb</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold rounded-lg flex items-center gap-1 leading-none shadow-3xs">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" /> AI EXTRACTED
                </span>
              </div>

              {activeFile === 'pitch' ? (
                /* Pitch deck findings extraction */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-405 uppercase tracking-widest block">Extracted Key Metrics</span>
                      <div className="space-y-2 text-xs">
                        <div className="bg-white p-3 rounded-xl">
                          <span className="text-slate-400 block font-semibold text-[10px]">Estimated runrate revenue (ARR)</span>
                          <strong className="text-slate-800 text-sm font-black font-mono">${activeStartup.annualRevenue}M USD</strong>
                        </div>
                        <div className="bg-white p-3 rounded-xl">
                          <span className="text-slate-400 block font-semibold text-[10px]">Active customers contracts</span>
                          <strong className="text-slate-800 text-sm font-black font-mono">{activeStartup.activeCustomers} accounts</strong>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block text-rose-500">Extracted Red Flags</span>
                      <div className="bg-rose-50/50 p-3 rounded-xl flex items-start gap-2 border-none">
                        <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                        <div className="text-xs text-slate-650 leading-relaxed font-semibold">
                          Founding equity retention: Core IP is licensed from regional research trusts with potential lock-out clauses in international corridors. High cash burn exposure of ${activeStartup.burnRate}M/yr demands instant commercial conversion.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block text-amber-600">Omitted / Missing Documents</span>
                      <div className="bg-amber-50/40 p-3 rounded-xl flex items-start gap-2 border-none">
                        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                        <div className="text-xs text-slate-600 leading-normal">
                          Proposed Series A warrant covenants missing from appendix sections. Detailed cloud infrastructure cost projections omitted from tech stacks forecasts.
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 bg-[#F0FDF4] p-4.5 rounded-2xl">
                      <span className="text-[10px] font-bold text-[#10b981] uppercase tracking-widest block">Valuation Alignment</span>
                      <p className="text-xs text-slate-650 leading-relaxed font-semibold pt-1">
                        Proposed pre-money valuation parameters match our standard peer group multiple of {activeStartup.valuationMultiple}x. AI advises proceeding to deal documentation with strict IP protection clauses.
                      </p>
                    </div>
                  </div>

                </div>
              ) : (
                /* Financial analysis extraction */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Core Ratios</span>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white p-3 rounded-xl">
                          <span className="text-slate-400 block font-semibold text-[9px] uppercase">LTV : CAC ratio</span>
                          <strong className="text-slate-800 text-sm font-black font-mono">4.85x Optimal</strong>
                        </div>
                        <div className="bg-white p-3 rounded-xl">
                          <span className="text-slate-400 block font-semibold text-[9px] uppercase">Gross Margins</span>
                          <strong className="text-slate-800 text-sm font-black font-mono">78.5% Stable</strong>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block">Cash Runway Summary</span>
                      <div className="bg-white p-3.5 rounded-xl text-xs space-y-1">
                        <div className="flex justify-between">
                          <span>Total Cash in Bank:</span>
                          <strong className="font-bold text-slate-800">${(activeStartup.fundingRaised * 0.45).toFixed(1)}M USD</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Est. Runway:</span>
                          <strong className="font-black text-emerald-600">22.4 Months remaining</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Burn Rate model:</span>
                          <strong className="font-mono text-rose-500 font-bold">${activeStartup.burnRate}M/yr</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-[#2563EB] uppercase tracking-widest block">Compliance Signals</span>
                      <p className="text-xs text-slate-600 leading-normal bg-white p-3.5 rounded-xl font-medium">
                        W2 filings and compensation rates show no extreme anomalies. GPU credit grants from core hyper-scalars extend effective cash runways by 6 months. Cash storage is fully isolated in high-yield domestic custody wallets.
                      </p>
                    </div>

                    <div className="bg-indigo-50/50 p-4 rounded-xl">
                      <span className="text-[10px] text-slate-400 tracking-widest uppercase block font-bold">Ledger Recommendation</span>
                      <span className="text-xs font-bold text-slate-800 block mt-1">
                        Sovereign auditing indexes PASS. Deal desk approves legal escrow creation.
                      </span>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}
