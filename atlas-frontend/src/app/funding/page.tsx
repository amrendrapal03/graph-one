import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import AirbnbHome from './components/AirbnbHome';
import TopStartups from './components/TopStartups';
import InvestorLeaderboard from './components/InvestorLeaderboard';
import FundingPage from './components/FundingPage';
import JobsModule from './components/JobsModule';
import ResearchTerminal from './components/ResearchTerminal';
import CompanyLogo from './components/CompanyLogo';
import { ProductsView, NewsView, ReportsView, AlertsView } from './components/SidebarPages';
import { Startup } from './types';
import { Menu, X, Building2, Calendar, Users, ArrowUpRight } from 'lucide-react';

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
    monthlyActiveUsers: startup.valuation > 1000 ? `${(startup.valuation/1000).toFixed(1)}M active` : "Under 1M active",
    talentMigrationIndex: "+5.4% steady build",
    revenueGrowthMetric: `ARR: $${Math.floor((startup.fundingRaised || 10) * 0.15)}M (+80% YoY)`
  };

  return {
    ...startup,
    ...current
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isVaultUnlocked, setIsVaultUnlocked] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [inspectedStartup, setInspectedStartup] = useState<Startup | null>(null);
  const [customStartups, setCustomStartups] = useState<Startup[]>([]);
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);

  // Router dispatcher
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <AirbnbHome 
            setInspectedStartup={setInspectedStartup} 
            customStartups={customStartups} 
            setActiveTab={setActiveTab} 
          />
        );
      case 'startups':
        return <TopStartups />;
      case 'investors':
        return <InvestorLeaderboard />;
      case 'products':
        return <ProductsView />;
      case 'funding':
        return <FundingPage />;
      case 'news':
        return <NewsView />;
      case 'jobs':
        return <JobsModule />;
      case 'research':
        return <ResearchTerminal />;
      case 'reports':
        return <ReportsView />;
      case 'alerts':
        return <AlertsView />;
      default:
        return (
          <AirbnbHome 
            setInspectedStartup={setInspectedStartup} 
            customStartups={customStartups} 
            setActiveTab={setActiveTab} 
          />
        );
    }
  };

  const richInspectedStartup = inspectedStartup ? getStartupRichData(inspectedStartup) : null;

  return (
    <div id="funding-platform-root" className="font-sans text-gray-800 bg-[#fbfbfb] min-h-screen antialiased flex flex-col md:flex-row relative">
      
      {/* Sidebar - responsive component */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onUpgradeClick={() => setShowPremiumModal(true)} 
        isVaultUnlocked={isVaultUnlocked}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* Top Header for Mobile */}
        <header className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2.5">
            {/* Red custom geometric "A" outline logo */}
            <svg viewBox="0 0 100 100" fill="none" className="w-8 h-8 text-[#ff3b4e] shrink-0" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
              <path d="M50 12 L15 88" />
              <path d="M50 12 L85 88" />
              <path d="M32 60 L68 60" />
            </svg>
            <h1 className="font-sans font-black text-xl text-slate-900 tracking-tight">GraphOne</h1>
          </div>
          <button 
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-slate-700 transition"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Primary Tab Stage View */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>

        <footer className="py-6 px-8 text-center text-[11px] text-gray-400 font-medium font-sans border-t border-gray-100/60 mt-auto bg-white/40">
          © {new Date().getFullYear()} GraphOne Capital Intelligence Desk • Made for AI Studio Build Sandbox. All rights reserved.
        </footer>
      </div>

      {/* Startup Inspection Details Side Drawer Overlay */}
      {richInspectedStartup && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-3xs flex items-center justify-end z-50 animate-[fadeIn_0.2s_ease-out]">
          {/* Overlay mask */}
          <div className="absolute inset-0" onClick={() => setInspectedStartup(null)} />
          
          <div className="w-full max-w-md bg-white h-screen shadow-2xl flex flex-col justify-between p-6 animate-[slideLeft_0.25s_ease-out] relative z-10 text-left">
            {/* Close */}
            <button 
              id="details-modal-close"
              onClick={() => setInspectedStartup(null)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-150 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-gray-550" />
            </button>

            <div className="space-y-6 pt-6 overflow-y-auto flex-1 pr-1">
              <div className="flex items-center gap-3 pb-5 border-b border-gray-100">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shadow-sm overflow-hidden border border-gray-100 shrink-0">
                  <CompanyLogo companyId={richInspectedStartup.id} companyName={richInspectedStartup.name} fallbackEmoji={richInspectedStartup.logo} className="w-7 h-7 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-900 leading-tight">{richInspectedStartup.name}</h3>
                  <p className="text-xs text-[#ff3b4e] font-semibold">{richInspectedStartup.category} • {richInspectedStartup.subcategory}</p>
                </div>
              </div>

              {/* Grid Metadata */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/50">
                  <span className="text-[10px] text-gray-450 font-bold uppercase tracking-wider block">Headquarters</span>
                  <p className="text-xs font-semibold text-gray-800 mt-1 flex items-center gap-1.5 break-all">
                    <Building2 className="w-3.5 h-3.5 text-gray-550 shrink-0" /> {richInspectedStartup.headquarters}
                  </p>
                </div>
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/50">
                  <span className="text-[10px] text-gray-450 font-bold uppercase tracking-wider block">Founding Year</span>
                  <p className="text-xs font-semibold text-gray-800 mt-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-550 shrink-0" /> {richInspectedStartup.foundingYear}
                  </p>
                </div>
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/50">
                  <span className="text-[10px] text-gray-450 font-bold uppercase tracking-wider block">Team Size</span>
                  <p className="text-xs font-semibold text-gray-800 mt-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gray-550 shrink-0" /> {richInspectedStartup.employeeCount}+ Employees
                  </p>
                </div>
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/50">
                  <span className="text-[10px] text-gray-450 font-bold uppercase tracking-wider block">Estimate Valuation</span>
                  <p className="text-xs font-mono font-bold text-gray-900 mt-1">
                    ${richInspectedStartup.valuation >= 1000 ? `${(richInspectedStartup.valuation / 1000).toFixed(1)}B` : `${richInspectedStartup.valuation}M`} USD
                  </p>
                </div>
              </div>

              {/* Deep intelligence specifications */}
              <div className="p-4 bg-gradient-to-tr from-[#ff3b4e]/5 to-transparent rounded-2xl border border-[#ff3b4e]/10 space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                  <span>⚡</span> Sovereign Intelligence Metrics
                </h4>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <span className="text-gray-400 block font-medium">ARR Growth Rate:</span>
                    <p className="font-bold text-slate-900 mt-0.5">{richInspectedStartup.revenueGrowthMetric}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Sovereign Inflows:</span>
                    <p className="font-bold text-slate-900 mt-0.5">{richInspectedStartup.talentMigrationIndex}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Monitored Endpoints:</span>
                    <p className="font-bold text-slate-900 mt-0.5 font-mono">{richInspectedStartup.monitoredEndpoints?.toLocaleString()} live</p>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">User Growth Index:</span>
                    <p className="font-bold text-slate-900 mt-0.5">{richInspectedStartup.monthlyActiveUsers}</p>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-red-500/10">
                  <span className="text-[10px] text-gray-450 block font-bold uppercase tracking-wider">Verified Stack Infrastructure:</span>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {richInspectedStartup.coreTechStack?.map((tech, idx) => (
                      <span key={idx} className="bg-white px-2 py-0.5 rounded-md text-[10px] font-mono text-slate-800 border border-slate-100">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bio summary */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Company Briefing</h4>
                <p className="text-xs text-gray-600 leading-relaxed bg-gray-50/50 p-3 rounded-xl border border-gray-100/60">
                  {richInspectedStartup.description}
                </p>
              </div>

              {/* Investors list */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Capital Backers ({richInspectedStartup.investors.length})</h4>
                <div className="flex flex-wrap gap-1.5">
                  {richInspectedStartup.investors.map((inv, idx) => (
                    <span key={idx} className="bg-white border border-gray-150 p-1.5 px-3 rounded-xl text-xs font-semibold text-gray-850 shadow-3xs">
                      ✨ {inv}
                    </span>
                  ))}
                </div>
              </div>

              {/* Funding history */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Funding Rounds history</h4>
                <div className="space-y-2">
                  {richInspectedStartup.fundingHistory.map((history, idx) => (
                    <div key={idx} className="p-3 bg-gray-50/60 rounded-xl border border-gray-100 flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-gray-900">{history.stage}</span>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-none">Lead: {history.leadInvestors.join(", ")}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-[#ff3b4e]">
                          ${history.amount >= 1000 ? `${(history.amount / 1000).toFixed(1)}B` : `${history.amount}M`}
                        </span>
                        <p className="text-[9px] text-gray-400 mt-0.5 leading-none">{history.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom website click */}
            <div className="border-t border-gray-100 pt-4 mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium font-mono font-bold">Reference ID: {richInspectedStartup.id}</span>
              <a 
                id="btn-visit-startup-website"
                href={richInspectedStartup.website}
                target="_blank"
                rel="noreferrer noopener"
                className="px-4 py-2 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Visit official web <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade / Unlock premium feature Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-3xs flex items-center justify-center z-50 animate-[fadeIn_0.2s_ease-out]">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative border border-gray-100 mx-4 text-center">
            <button 
              onClick={() => setShowPremiumModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-3xl">
                🔮
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Unlock GraphOne Premium</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Unlock unrestricted access to monitor deep-velocity metrics, microchecks, and sovereign intelligence ledgers.
              </p>

              <div className="text-left py-3.5 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <span className="text-[#ff3b4e] font-black leading-none mt-0.5">✔</span>
                  <span><strong>Sovereign Feed ledger synchronization</strong>: Stream real-time allocations with custom time-logs.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <span className="text-[#ff3b4e] font-black leading-none mt-0.5">✔</span>
                  <span><strong>High-velocity talent indices</strong>: Track SFO worker migrations in real-time.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <span className="text-[#ff3b4e] font-black leading-none mt-0.5">✔</span>
                  <span><strong>Integrated deal-vault encryption</strong>: Encrypt and decrypt private lists effortlessly.</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsVaultUnlocked(true);
                    setShowPremiumModal(false);
                  }}
                  className="w-full bg-[#ff3b4e] hover:bg-[#e02d3e] text-white py-3 px-5 rounded-2xl font-bold text-xs tracking-wide shadow-xs transition-colors cursor-pointer"
                >
                  Activate Ledger Credentials
                </button>
                <button
                  type="button"
                  onClick={() => setShowPremiumModal(false)}
                  className="w-full text-xs text-gray-400 hover:text-gray-600 font-bold mt-3"
                >
                  Stay on Standard Data Tier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
