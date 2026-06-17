import React from 'react';
import FundingAnalytics from './components/FundingAnalytics';
import { Startup } from './types';

// Sophisticated helper to enrich standard data payloads with deep-velocity intelligence metrics (no borderlines, more data)
export function getStartupRichData(startup: Startup) {
  const defaultCoreTechStack = ["PyTorch", "CUDA 12", "Triton API", "Next.js"];
  const database: Record<string, {
    monitoredEndpoints: number;
    coreTechStack: string[];
    monthlyActiveUsers: string;
    talentMigrationIndex: string;
    revenueGrowthMetric: string;
  }> = {
    openai: {
      monitoredEndpoints: 14205,
      coreTechStack: ["PyTorch", "Kubernetes", "Redis Cluster", "Triton Engine", "JAX core"],
      monthlyActiveUsers: "180M active users",
      talentMigrationIndex: "+14.3% net inflow (SFO)",
      revenueGrowthMetric: "ARR $3.2B (+110% YoY)"
    },
    anthropic: {
      monitoredEndpoints: 8940,
      coreTechStack: ["JAX Framework", "TPU Host", "S3 Storage", "Rust core"],
      monthlyActiveUsers: "25M active users",
      talentMigrationIndex: "+11.8% premium inflow",
      revenueGrowthMetric: "ARR $1.4B (+150% YoY)"
    },
    perplexity: {
      monitoredEndpoints: 4120,
      coreTechStack: ["PostgreSQL", "FastAPI", "React TS", "PyTorch pipeline"],
      monthlyActiveUsers: "15M searchers",
      talentMigrationIndex: "+18.2% from Google search",
      revenueGrowthMetric: "ARR $45M (+210% YoY)"
    },
    cursor: {
      monitoredEndpoints: 1050,
      coreTechStack: ["TypeScript", "Electron SDK", "Rust compiler", "Postgres"],
      monthlyActiveUsers: "1.2M developers",
      talentMigrationIndex: "+32.1% IDE market share",
      revenueGrowthMetric: "ARR $15M (+400% YoY)"
    },
    elevenlabs: {
      monitoredEndpoints: 2300,
      coreTechStack: ["PyTorch Core", "FastAPI web", "WebSockets", "C++ synthesizers"],
      monthlyActiveUsers: "8M active voices",
      talentMigrationIndex: "+8.9% voice market cap",
      revenueGrowthMetric: "ARR $32M (+180% YoY)"
    },
    "mistral-ai": {
      monitoredEndpoints: 3120,
      coreTechStack: ["PyTorch", "Slurm Clusters", "FlashAttention 2", "HuggingFace"],
      monthlyActiveUsers: "5M developers",
      talentMigrationIndex: "+24.0% EU technology core",
      revenueGrowthMetric: "ARR $22M (+140% YoY)"
    },
    xai: {
      monitoredEndpoints: 7850,
      coreTechStack: ["JAX Compiler", "XLA Host", "Colossus Supernode", "Kubernetes"],
      monthlyActiveUsers: "10M active Grok",
      talentMigrationIndex: "+41.2% supercluster focus",
      revenueGrowthMetric: "ARR $95M (+320% YoY)"
    },
    cognition: {
      monitoredEndpoints: 680,
      coreTechStack: ["Python", "Docker Engine", "TypeScript", "PyTorch"],
      monthlyActiveUsers: "150K Devin sandbox",
      talentMigrationIndex: "+35.6% high-intelligence index",
      revenueGrowthMetric: "ARR $8.5M (+520% YoY)"
    },
    glean: {
      monitoredEndpoints: 5200,
      coreTechStack: ["Golang", "TypeScript", "Python", "Kubernetes"],
      monthlyActiveUsers: "2.5M enterprise seats",
      talentMigrationIndex: "+15.3% enterprise enterprise search",
      revenueGrowthMetric: "ARR $110M (+85% YoY)"
    },
    harvey: {
      monitoredEndpoints: 1980,
      coreTechStack: ["Python", "FastAPI", "React", "PostgreSQL"],
      monthlyActiveUsers: "800K paralegals",
      talentMigrationIndex: "+20.1% legal firm index",
      revenueGrowthMetric: "ARR $25M (+190% YoY)"
    },
    "physical-intelligence": {
      monitoredEndpoints: 1100,
      coreTechStack: ["ROS 2", "PyTorch Robotics", "C++", "JAX VM"],
      monthlyActiveUsers: "250 prototype hands",
      talentMigrationIndex: "+50% robotics research team",
      revenueGrowthMetric: "ARR $1.2M (Sovereign seed)"
    },
    synthesia: {
      monitoredEndpoints: 3400,
      coreTechStack: ["PyTorch Video", "WebGL", "TypeScript", "Node.js"],
      monthlyActiveUsers: "3.5M avatars active",
      talentMigrationIndex: "+12.7% voice media growth",
      revenueGrowthMetric: "ARR $42M (+95% YoY)"
    }
  };

  const current = database[startup.id] || {
    monitoredEndpoints: Math.floor((startup.fundingRaised || 10) * 0.45) + 120,
    coreTechStack: defaultCoreTechStack,
    monthlyActiveUsers: startup.valuation > 1050 ? `${(startup.valuation/1000).toFixed(1)}M active` : "Under 1M active",
    talentMigrationIndex: "+5.4% steady build",
    revenueGrowthMetric: `ARR: $${Math.floor((startup.fundingRaised || 10) * 0.15)}M (+80% YoY)`
  };

  return {
    ...startup,
    ...current
  };
}

export default function App() {
  return (
    <div id="funding-platform-root" className="font-sans text-gray-800 bg-[#fbfbfb] min-h-screen antialiased flex flex-col justify-between relative">
      
      {/* Top Standalone Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-5 sticky top-0 z-40 shadow-3xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Red modern geometric outline symbol */}
            <svg viewBox="0 0 100 100" fill="none" className="w-8 h-8 text-[#ff3b4e] shrink-0" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
              <path d="M50 12 L15 88" />
              <path d="M50 12 L85 88" />
              <path d="M32 60 L68 60" />
            </svg>
            <div>
              <h1 className="font-sans font-black text-xl text-slate-900 tracking-tight">GraphOne Capital</h1>
              <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">Sovereign Funding & Deal Desk Module</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-mono font-bold text-gray-500 tracking-wider">SECURE LEDGER LIVE</span>
          </div>
        </div>
      </header>

      {/* Primary Standalone Funding Stage View */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
        <div id="funding-platform-page-container" className="w-full space-y-8 animate-[fadeIn_0.2s_ease-out]">
          <FundingAnalytics />
        </div>
      </main>

      <footer className="py-6 px-8 text-center text-[11px] text-gray-400 font-medium font-sans border-t border-gray-100/60 mt-auto bg-white/40">
        © {new Date().getFullYear()} GraphOne Capital Intelligence Desk • Standalone Deal Desk Module. All rights reserved.
      </footer>

    </div>
  );
}
