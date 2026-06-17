import React, { useState, useEffect, FormEvent } from 'react';
import { 
  Search, 
  Bell, 
  Plus, 
  ChevronRight, 
  Sparkles, 
  X,
  Shield, 
  FileText,
  AlertTriangle,
  Github,
  Mail,
  Home,
  Menu,
  Lock,
  Unlock,
  Compass,
  TrendingUp,
  Users,
  Briefcase,
  BookOpen,
  DollarSign,
  TrendingDown,
  Globe,
  Award,
  Building2,
  Calendar,
  Layers,
  Percent,
  Calculator,
  Download,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  MapPin,
  ExternalLink
} from 'lucide-react';

// Data and Types
import { 
  STARTUPS, 
  MARKET_METRICS, 
  FOUNDERS, 
  INVESTORS, 
  LIVE_FUNDING_FEED, 
  JOBS, 
  RESEARCH_REPORTS, 
  STARTUP_INVESTOR_RELATIONS, 
  FUNDING_RADAR_ITEMS, 
  FORECAST_ITEMS, 
  HEATMAP_COUNTRIES, 
  CHARTS_TREND_DATA 
} from './data';
import { Startup, Founder, Investor, Job, ResearchReport } from './types';

// Left Sidebar & Feature Blocks
import Sidebar from './components/Sidebar';
import LiveFundingFeed from './components/LiveFundingFeed';
import TopStartups from './components/TopStartups';
import InvestorLeaderboard from './components/InvestorLeaderboard';
import AIHeatmap from './components/AIHeatmap';
import NetworkGraph from './components/NetworkGraph';
import FundingOpportunityRadar from './components/FundingOpportunityRadar';
import ResearchReports from './components/ResearchReports';
import ResearchTerminal from './components/ResearchTerminal';
import JobsModule from './components/JobsModule';
import PersonalPortfolio from './components/PersonalPortfolio';
import MarketSentiment from './components/MarketSentiment';
import FundingForecast from './components/FundingForecast';
import FundingCalendar from './components/FundingCalendar';
import AirbnbHome from './components/AirbnbHome';
import FundingPage from './components/FundingPage';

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
  const [activeTab, setActiveTab] = useState<string>("funding");
  const [activeHomePlatform, setActiveHomePlatform] = useState<string>("command");
  const [globalSearch, setGlobalSearch] = useState<string>("");
  const [searchCategory, setSearchCategory] = useState<string>("startups");
  
  // Custom states
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeHoloTab, setActiveHoloTab] = useState<string>("vcs");
  const [notifications, setNotifications] = useState<string[]>([
    "Anthropic closed a $3.5B Series E lead from Amazon.",
    "Perplexity filed Series D documentation with NEA.",
    "OpenAI secured $6.6B lead check from Thrive Capital.",
    "Heyscience updated seed stage pricing benchmarks."
  ]);
  const [showNotificationCount, setShowNotificationCount] = useState(true);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  // Submit Startup Form hooks
  const [subName, setSubName] = useState("");
  const [subDesc, setSubDesc] = useState("");
  const [subCat, setSubCat] = useState("Generative AI");
  const [subHq, setSubHq] = useState("");
  const [subRaised, setSubRaised] = useState("");
  
  // Custom added startups database listing (reactive sandbox)
  const [customStartups, setCustomStartups] = useState<Startup[]>([]);

  // Local storage vault status monitor
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);

  // Active Startup details inspection panel inside Startups platform view
  const [inspectedStartup, setInspectedStartup] = useState<Startup | null>(null);

  // Subpage Filters State
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("All");
  const [minValuation, setMinValuation] = useState<number>(0);
  const [founderSearchQuery, setFounderSearchQuery] = useState<string>("");
  const [investorSovereignFilter, setInvestorSovereignFilter] = useState<string>("All");
  
  // Jobs and Equity Calculator State
  const [jobSearchQuery, setJobSearchQuery] = useState<string>("");
  const [jobRemoteOnly, setJobRemoteOnly] = useState<boolean>(false);
  
  // Interactive Equity Calculator parameters
  const [calcEquityPercent, setCalcEquityPercent] = useState<number>(0.1); // e.g. 0.1%
  const [calcEstimatedStage, setCalcEstimatedStage] = useState<string>("Series B");
  const [calcForecastValuation, setCalcForecastValuation] = useState<number>(1000); // in millions $1B

  // Simulated Downloader states inside Research platform
  const [downloadingReportId, setDownloadingReportId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadCompletedFiles, setDownloadCompletedFiles] = useState<string[]>([]);

  useEffect(() => {
    // Monitor local vault state to update sidebar status badge dynamically
    const checkVault = () => {
      const payload = localStorage.getItem('ATLAS_ENCRYPTED_VAULT');
      setIsVaultUnlocked(!!payload);
    };
    checkVault();
    window.addEventListener('storage', checkVault);
    return () => window.removeEventListener('storage', checkVault);
  }, []);

  // Handle addition of founder startups
  const handleSubmitStartup = (e: FormEvent) => {
    e.preventDefault();
    if (!subName || !subDesc) return;

    const newS: Startup = {
      id: "custom-" + Date.now(),
      name: subName,
      logo: "🚀",
      website: "https://example.com/company/" + subName.toLowerCase().replace(/\s+/g, '-'),
      description: subDesc,
      headquarters: subHq || "Remote / Silicon Valley",
      foundingYear: 2026,
      employeeCount: 1,
      fundingRaised: parseFloat(subRaised) || 0.0,
      valuation: (parseFloat(subRaised) || 1.0) * 4,
      category: subCat,
      subcategory: "Early Growth Stage",
      fundingScore: 84,
      growthScore: 80,
      investorConfidence: "Medium",
      founders: ["Logged User"],
      investors: ["Self Funded"],
      fundingHistory: [
        { stage: "Sovereign Seed", amount: parseFloat(subRaised) || 0.1, date: "Jun 2026", leadInvestors: ["Platform User"] }
      ]
    };

    setCustomStartups(prev => [newS, ...prev]);
    setIsSubmitModalOpen(false);
    setSubName("");
    setSubDesc("");
    setSubHq("");
    setSubRaised("");
    alert(`Success: "${subName}" has been successfully queued for validation. It is available inside your local early-stage catalog!`);
  };

  const handleNewsletterSubscribe = (e: FormEvent) => {
    e.preventDefault();
    alert("Thank you! You have been subscribed to GraphOne weekly VC briefings.");
  };

  // Simulate White-paper direct download progress
  const initiateReportDownload = (report: ResearchReport) => {
    if (downloadCompletedFiles.includes(report.id)) {
      alert(`Report "${report.title}" has already been downloaded. Opening simulated PDF.`);
      return;
    }
    setDownloadingReportId(report.id);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadingReportId(null);
          setDownloadCompletedFiles((prevComplete) => [...prevComplete, report.id]);
          alert(`Download complete: "${report.title}.pdf" has been written to standard system registers successfully.`);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  // Switch to specific smooth anchors if required
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Compute Live Global Unified Search Results (if user types in header search)
  const getUnifiedSearchResults = () => {
    if (!globalSearch) return null;
    const query = globalSearch.toLowerCase();
    
    const matchedStartups = [...STARTUPS, ...customStartups].filter(
      s => s.name.toLowerCase().includes(query) || s.category.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
    );
    const matchedFounders = FOUNDERS.filter(
      f => f.name.toLowerCase().includes(query) || f.bio.toLowerCase().includes(query) || f.currentStartup.toLowerCase().includes(query)
    );
    const matchedInvestors = INVESTORS.filter(
      i => i.name.toLowerCase().includes(query) || i.focus.some(f => f.toLowerCase().includes(query))
    );
    const matchedJobs = JOBS.filter(
      j => j.title.toLowerCase().includes(query) || j.company.toLowerCase().includes(query) || j.category.toLowerCase().includes(query)
    );

    return {
      startups: matchedStartups,
      founders: matchedFounders,
      investors: matchedInvestors,
      jobs: matchedJobs
    };
  };

  const unifiedResults = getUnifiedSearchResults();

  return (
    <div id="atlas-root-view" className="font-sans text-gray-800 bg-[#fafafa] flex min-h-screen antialiased">
      
      {/* Left Navigation Sidebar Column */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setGlobalSearch(""); // Reset global search on tab shift
        }} 
        onUpgradeClick={() => setIsUpgradeModalOpen(true)}
        isVaultUnlocked={isVaultUnlocked}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Right Core Content Frame */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* UPPER STATUS HEADER BAR */}
        <header id="atlas-global-header" className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-6 sticky top-0 z-40 gap-3">
          
          {/* Mobile Hamburger & Logo Block */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="mobile-menu-hamburger"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-500 transition-colors"
              aria-label="Toggle Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-7 h-7 bg-[#ff3b4e] rounded-lg flex items-center justify-center text-white font-display font-black text-sm shadow-sm">
              A
            </div>
          </div>

          {/* Global Search Bar */}
          <div className="flex items-center gap-2 max-w-xl flex-1 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="global-search-input"
              type="text"
              placeholder="Instant Search everything..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="w-full bg-gray-50/80 border border-gray-100 rounded-xl pl-8.5 pr-8 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all font-sans font-medium"
            />
            {globalSearch && (
              <button 
                onClick={() => setGlobalSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 font-bold text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Access controllers / Submitter */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            
            {/* Submit Startup Button */}
            <button
              id="header-btn-submit-startup"
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-2.5 py-2 sm:px-3.5 sm:py-2 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold font-display rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Submit Startup</span>
            </button>

            {/* Live Alerts Notifications Center */}
            <div className="relative">
              <button
                id="header-btn-alerts"
                onClick={() => {
                  setShowNotificationsDropdown(!showNotificationsDropdown);
                  setShowNotificationCount(false);
                }}
                className="p-2 border border-gray-100 hover:bg-gray-50 rounded-lg text-gray-500 relative transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {showNotificationCount && (
                  <span className="w-2 h-2 bg-[#ff3b4e] rounded-full absolute top-1.5 right-1.5 animate-pulse" />
                )}
              </button>

              {showNotificationsDropdown && (
                <div className="absolute right-0 mt-2.5 w-80 bg-white border border-gray-150 rounded-xl shadow-lg p-4 space-y-3 text-xs z-50 animate-[fadeIn_0.15s_ease-out]">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                    <span className="font-bold text-gray-800 font-display">Venture Signals Bulletin</span>
                    <button 
                      onClick={() => setShowNotificationsDropdown(false)}
                      className="text-gray-400 hover:text-gray-900 font-bold"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2.5 max-h-60 overflow-y-auto">
                    {notifications.map((n, idx) => (
                      <div key={idx} className="p-2.5 bg-gray-50 rounded-lg border border-gray-100 flex items-start gap-2 text-left">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff3b4e] mt-1.5 shrink-0" />
                        <span className="text-gray-600 leading-normal">{n}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User credentials badge */}
            <div className="flex items-center gap-2.5 border-l border-gray-100 pl-4 select-none">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center text-white font-bold text-xs ring-2 ring-white shadow-sm">
                SV
              </div>
              <div className="hidden md:block leading-none text-left">
                <span className="text-xs font-bold text-gray-900 block">S0V_Investor</span>
                <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Tier: Enterprise</span>
              </div>
            </div>

          </div>
        </header>

        {/* WORKSPACE PANELS ROUTER */}
        <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* DIRECT SEARCH INTERCEPT DIALOGUE */}
          {globalSearch !== "" && unifiedResults && (
            <div id="unified-instant-search-drawer" className="bg-white rounded-3xl border border-gray-150 p-6 md:p-8 space-y-6 animate-[fadeIn_0.15s_ease-out] text-left">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[10px] bg-red-50 text-[#ff3b4e] px-2.5 py-0.5 rounded-md font-mono font-bold uppercase tracking-wider">Enterprise Global Grounding</span>
                  <h2 className="text-xl font-display font-medium text-gray-950 mt-1">Cross-Database Search Results for "{globalSearch}"</h2>
                </div>
                <button 
                  onClick={() => setGlobalSearch("")}
                  className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl"
                >
                  Close Results
                </button>
              </div>

              {/* Startups found */}
              {unifiedResults.startups.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-[#ff3b4e] uppercase tracking-wider">Indexed Startups ({unifiedResults.startups.length})</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {unifiedResults.startups.map(s => (
                      <div 
                        key={s.id} 
                        onClick={() => {
                          setInspectedStartup(s);
                          setActiveTab("startups");
                          setGlobalSearch("");
                        }}
                        className="p-4 bg-gray-50/50 hover:bg-[#ff3b4e]/5 border border-gray-100 hover:border-[#ff3b4e]/20 rounded-xl cursor-pointer transition-all flex justify-between items-start"
                      >
                        <div>
                          <span className="text-base mr-1.5">{s.logo}</span>
                          <span className="text-xs font-bold text-gray-950">{s.name}</span>
                          <span className="text-[9px] bg-gray-100 px-1.5 py-0.2 rounded font-mono ml-2 text-gray-500">{s.category}</span>
                          <p className="text-[11px] text-gray-500 mt-1.5 line-clamp-1">{s.description}</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-gray-900">${s.fundingRaised ? `${s.fundingRaised}M` : 'Seed'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Founders found */}
              {unifiedResults.founders.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <h3 className="text-xs font-bold text-[#ff3b4e] uppercase tracking-wider">Tracked Founders ({unifiedResults.founders.length})</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {unifiedResults.founders.map(f => (
                      <div 
                        key={f.id}
                        onClick={() => {
                          setActiveTab("founders");
                          setFounderSearchQuery(f.name);
                          setGlobalSearch("");
                        }}
                        className="p-4 bg-gray-50/50 hover:bg-[#ff3b4e]/5 border border-gray-100 hover:border-[#ff3b4e]/20 rounded-xl cursor-pointer transition-all flex items-center gap-3"
                      >
                        <img src={f.photo} className="w-9 h-9 rounded-full object-cover border border-[#ff3b4e]/20" />
                        <div>
                          <span className="text-xs font-bold text-gray-950 block">{f.name}</span>
                          <span className="text-[10px] text-gray-400 font-semibold">{f.currentStartup} • Ex: {f.previousCompanies.join(", ")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Investors found */}
              {unifiedResults.investors.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <h3 className="text-xs font-bold text-[#ff3b4e] uppercase tracking-wider">Premium Investors ({unifiedResults.investors.length})</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {unifiedResults.investors.map(inv => (
                      <div 
                        key={inv.id}
                        onClick={() => {
                          setActiveTab("investors");
                          setGlobalSearch("");
                        }}
                        className="p-4 bg-gray-50/50 hover:bg-[#ff3b4e]/5 border border-gray-100 hover:border-[#ff3b4e]/20 rounded-xl cursor-pointer transition-all flex justify-between items-center"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{inv.logo}</span>
                          <div>
                            <span className="text-xs font-bold text-gray-950 block">{inv.name}</span>
                            <span className="text-[10px] text-gray-400 font-medium">Fund Volume: {inv.totalInvestments}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Leaderboard</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Jobs found */}
              {unifiedResults.jobs.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <h3 className="text-xs font-bold text-[#ff3b4e] uppercase tracking-wider">Hiring Slots ({unifiedResults.jobs.length})</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {unifiedResults.jobs.map(j => (
                      <div 
                        key={j.id}
                        onClick={() => {
                          setActiveTab("jobs");
                          setJobSearchQuery(j.company);
                          setGlobalSearch("");
                        }}
                        className="p-4 bg-gray-50/50 hover:bg-[#ff3b4e]/5 border border-gray-100 hover:border-[#ff3b4e]/20 rounded-xl cursor-pointer transition-all flex justify-between items-center"
                      >
                        <div>
                          <span className="text-xs font-bold text-gray-950 block">{j.title}</span>
                          <span className="text-[10px] text-gray-400 font-medium">{j.company} • {j.location}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#ff3b4e]">{j.salary}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {unifiedResults.startups.length === 0 && 
               unifiedResults.founders.length === 0 && 
               unifiedResults.investors.length === 0 && 
               unifiedResults.jobs.length === 0 && (
                <div className="p-8 text-center bg-gray-50 rounded-2xl border border-gray-100 max-w-sm mx-auto space-y-2">
                  <p className="font-semibold text-gray-800 text-xs">No active nodes match your query.</p>
                  <p className="text-[11px] text-gray-400 leading-normal">Try searching literal names like "OpenAI", "Altman", "Sequoia", or "Engineer".</p>
                </div>
              )}
            </div>
          )}

          {/* GLOBAL PUBLIC TERMINAL HOMEPAGE PLATFORM */}
          {globalSearch === "" && activeTab === "home" && (
            <div id="homepage-workspace" className="space-y-8 animate-[fadeIn_0.2s_ease-out]">
              <AirbnbHome 
                setInspectedStartup={setInspectedStartup}
                customStartups={customStartups}
                setActiveTab={setActiveTab}
              />
            </div>
          )}

          {/* LEGACY HOME AREA */}
          {false && globalSearch === "" && activeTab === "home" && (
            <div id="homepage-workspace" className="space-y-8 animate-[fadeIn_0.2s_ease-out]">
              
              {/* BLOOMBERG-INSPIRED SUB-PLATFORM DESKTOP TAB BAR */}
              <div className="bg-white rounded-2xl border border-gray-100 p-2 shadow-sm flex flex-wrap gap-1 items-center justify-between">
                <div className="flex flex-wrap gap-1 items-center">
                  {[
                    { id: 'command', name: 'Command Center', desc: 'Intel Pulse', icon: Home },
                    { id: 'heatmap', name: 'Global Heatmap', desc: 'Geo Flows', icon: Globe },
                    { id: 'network', name: 'Network Graph', desc: 'Linkage Engine', icon: Layers },
                    { id: 'momentum', name: 'Momentum & Sentiment', desc: 'Confidence Spot', icon: TrendingUp },
                    { id: 'forecast', name: 'AI Forecasts', desc: 'Unicorn Predictor', icon: Sparkles },
                    { id: 'calendar', name: 'Venture timelines', desc: 'Private Scheduler', icon: Calendar },
                  ].map((subP) => {
                    const SubIcon = subP.icon;
                    const isSubActive = activeHomePlatform === subP.id;
                    return (
                      <button
                        id={`sub-platform-pill-${subP.id}`}
                        key={subP.id}
                        onClick={() => setActiveHomePlatform(subP.id)}
                        className={`px-4.5 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer select-none ${
                          isSubActive
                            ? 'bg-[#ff3b4e]/5 text-[#ff3b4e] border-l-2 border-[#ff3b4e] pl-4 font-bold'
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                        }`}
                      >
                        <SubIcon className={`w-4 .h-4 ${isSubActive ? 'text-[#ff3b4e]' : 'text-gray-400'}`} />
                        <div className="text-left leading-none">
                          <span className="text-xs font-semibold block">{subP.name}</span>
                          <span className="text-[9px] text-gray-400 mt-0.5 block">{subP.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 bg-gray-50 rounded-xl border border-gray-150 shrink-0 text-[10px] font-mono font-bold text-gray-450 uppercase select-none">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Active System Stream
                </div>
              </div>

              {/* PLATFORM CONDITIONAL RENDERING FRAME */}
              
              {/* PERSPECTIVE 1: COMMAND CENTER OVERVIEW */}
              {activeHomePlatform === "command" && (
                <div id="sub-page-command-center" className="space-y-8 animate-[fadeIn_0.15s_ease-out]">
                  {/* BRANDED HERO BANNER SECTION */}
                  <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm flex flex-col lg:flex-row justify-between items-center gap-8 relative overflow-hidden">
                    <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-gradient-to-tr from-[#ff3b4e]/10 to-amber-400/5 rounded-full blur-3xl pointer-events-none" />

                    <div className="max-w-xl space-y-5 relative z-10 text-left">
                      <span className="inline-flex items-center gap-1.5 bg-[#ff3b4e]/10 border border-[#ff3b4e]/10 text-[#ff3b4e] text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                        <Sparkles className="w-3.5 h-3.5" /> Next-generation Market Intel
                      </span>
                      
                      <h2 className="text-3xl md:text-5xl font-display font-black text-gray-950 tracking-tight leading-tight">
                        Discover every AI startup, founder and investor.
                      </h2>
                      
                      <p className="text-sm text-gray-500 leading-relaxed font-sans font-medium">
                        The most comprehensive intelligence platform for the frontier AI ecosystem. Aggregating sovereign seed alignments, real-time venture deal flows, developer telemetry, and research reports.
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
                        <span className="text-gray-400 font-semibold font-sans uppercase tracking-wider text-[9px] mr-1">Trending Tags:</span>
                        {["Generative AI", "AI Agents", "AI Coding", "Search Engine"].map((pill) => (
                          <button 
                            key={pill} 
                            onClick={() => {
                              setActiveTab("startups");
                              setSelectedCategoryFilter(pill);
                            }}
                            className="px-2.5 py-1 bg-gray-50 hover:bg-red-50 hover:text-[#ff3b4e] text-gray-500 font-bold rounded-lg border border-gray-100 text-[11px] transition-all cursor-pointer"
                          >
                            {pill}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative shrink-0 flex items-center justify-center p-4">
                      {/* Interactive 3D Holographic Floating Dashboard Simulated Canvas */}
                      <div className="relative w-76 h-76 md:w-88 md:h-88 select-none flex flex-col items-center justify-center perspective-[1200px]">
                        
                        {/* Soft Ambient Red Glowing Grid Background with Dynamic Intensity */}
                        <div className={`absolute inset-0 bg-radial-gradient from-[#ff3b4e]/10 to-transparent rounded-full blur-3xl transition-opacity duration-700 ${
                          activeHoloTab === 'vcs' ? 'opacity-80' : activeHoloTab === 'synergy' ? 'opacity-100' : 'opacity-60'
                        }`} />
                        
                        {/* High-fidelity glowing orbital rings with 3D transform skew */}
                        <div className="absolute w-64 h-64 border border-red-100/30 rounded-full animate-[spin_32s_linear_infinite] transform rotate-x-60" />
                        <div className="absolute w-52 h-52 border border-dashed border-red-200/20 rounded-full animate-[spin_18s_linear_infinite_reverse] transform rotate-y-30" />
                        
                        {/* INTERACTIVE CENTRAL CORE: Pulsing Holographic AI Engine */}
                        <div className="absolute w-14 h-14 bg-white/95 backdrop-blur-md rounded-2xl border border-red-200/50 shadow-[0_8px_32px_0_rgba(255,59,78,0.15)] flex flex-col items-center justify-center z-20 animate-bounce cursor-pointer group">
                          <div className="w-5 h-5 rounded-full bg-[#ff3b4e] animate-ping absolute opacity-70" />
                          <span className="text-[7px] font-mono font-bold text-[#ff3b4e] absolute -top-5 tracking-widest bg-white border border-red-150 px-1.5 py-0.5 rounded shadow-xs uppercase">AI core</span>
                          
                          {/* Inside core, dynamic graphic */}
                          <svg className="w-5 h-5 text-[#ff3b4e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 2 7 12 12 22 7 12 2" />
                            <polyline points="2 17 12 22 22 17" />
                            <polyline points="2 12 12 17 22 12" />
                          </svg>
                        </div>

                        {/* HIGH-FIDELITY VECTOR GRAPH VISUALIZER: Based on Selected Active Holotab */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                          {activeHoloTab === 'vcs' && (
                            <svg className="w-48 h-48 text-[#ff3b4e] drop-shadow-[0_0_8px_rgba(255,59,78,0.2)] animate-[fadeIn_0.3s_ease-out]" viewBox="0 0 100 100" fill="none">
                              <path d="M10 80 Q 25 20, 50 65 T 90 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                              <circle cx="25" cy="45" r="3" fill="#ff3b4e" className="animate-ping" />
                              <circle cx="50" cy="65" r="3" fill="#ff3b4e" />
                              <circle cx="81" cy="27" r="3" fill="#ff3b4e" className="animate-pulse" />
                              <line x1="10" y1="80" x2="90" y2="80" stroke="rgba(255,59,78,0.1)" strokeWidth="1" strokeDasharray="2 2" />
                            </svg>
                          )}

                          {activeHoloTab === 'synergy' && (
                            <svg className="w-48 h-48 text-[#ff3b4e] drop-shadow-[0_0_12px_rgba(255,59,78,0.3)] animate-[fadeIn_0.3s_ease-out]" viewBox="0 0 100 100" fill="none">
                              <circle cx="50" cy="50" r="40" stroke="rgba(255,59,78,0.15)" strokeWidth="1" />
                              <circle cx="50" cy="50" r="25" stroke="rgba(255,59,78,0.08)" strokeWidth="1" strokeDasharray="3 3" />
                              <circle cx="50" cy="50" r="10" stroke="rgba(255,59,78,0.2)" strokeWidth="1" />
                              <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,59,78,0.1)" strokeWidth="0.5" />
                              <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,59,78,0.1)" strokeWidth="0.5" />
                              {/* Pulse Line Finder */}
                              <line x1="50" y1="50" x2="80" y2="20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                              <circle cx="80" cy="20" r="3.5" fill="currentColor" className="animate-ping" />
                            </svg>
                          )}

                          {activeHoloTab === 'developer' && (
                            <svg className="w-52 h-52 text-gray-900 drop-shadow-[0_0_6px_rgba(0,0,0,0.15)] animate-[fadeIn_0.3s_ease-out]" viewBox="0 0 120 120" fill="none">
                              {/* Digital matrix networks connectivity graph */}
                              <path d="M20 60 L45 35 L75 85 L100 45" stroke="rgba(0,0,0,0.15)" strokeWidth="1" strokeDasharray="3 2" />
                              <circle cx="20" cy="60" r="2.5" fill="#ff3b4e" />
                              <circle cx="45" cy="35" r="2.5" fill="#334155" />
                              <circle cx="75" cy="85" r="2.5" fill="#10b981" />
                              <circle cx="100" cy="45" r="4" fill="#ff3b4e" className="animate-ping" />
                              {/* Connecting dynamic laser rays */}
                              <line x1="20" y1="60" x2="75" y2="85" stroke="rgba(255,59,78,0.15)" strokeWidth="1" />
                              <line x1="45" y1="35" x2="100" y2="45" stroke="rgba(255,59,78,0.15)" strokeWidth="1" />
                            </svg>
                          )}
                        </div>

                        {/* PANEL 1: VC FLOW INTELLIGENCE */}
                        <div 
                          onClick={() => setActiveHoloTab("vcs")}
                          onMouseEnter={() => setActiveHoloTab("vcs")}
                          className={`absolute -top-4 -left-6 w-46 bg-white/95 backdrop-blur-md rounded-2xl border p-3.5 shadow-xl transition-all duration-300 transform cursor-pointer z-35
                            ${activeHoloTab === "vcs" 
                              ? "border-[#ff3b4e] scale-105 shadow-red-200/30 rotate-0" 
                              : "border-gray-150 scale-95 opacity-85 hover:opacity-100 rotate-[-8deg] hover:rotate-0"
                            }
                            animate-float-slow
                          `}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">Alt-Intel Node</span>
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                          </div>
                          <p className="text-xs font-bold text-gray-950 leading-tight">Venture Capital Ecosystem</p>
                          <div className="mt-2.5 flex items-baseline gap-1.5">
                            <span className="text-lg font-mono font-black text-[#ff3b4e]">$842.6M</span>
                            <span className="text-[9px] text-emerald-500 font-bold font-sans">▲ 12.4%</span>
                          </div>
                          <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full w-4/5 bg-gradient-to-r from-[#ff3b4e] to-red-400 rounded-full" />
                          </div>
                        </div>

                        {/* PANEL 2: STRATEGIC INVESTOR CONNECTION NODE */}
                        <div 
                          onClick={() => setActiveHoloTab("synergy")}
                          onMouseEnter={() => setActiveHoloTab("synergy")}
                          className={`absolute top-1/3 -right-8 w-48 bg-white/95 backdrop-blur-md rounded-2xl border p-3.5 shadow-2xl transition-all duration-300 transform cursor-pointer z-35
                            ${activeHoloTab === "synergy" 
                              ? "border-[#ff3b4e] scale-105 shadow-red-200/30 rotate-0" 
                              : "border-red-100 scale-95 opacity-85 hover:opacity-100 rotate-[6deg] hover:rotate-0"
                            }
                            animate-float-medium
                          `}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              <div className="w-5 h-5 rounded-full bg-red-50 border border-red-250 flex items-center justify-center text-[10px] font-bold text-[#ff3b4e]">98%</div>
                              <span className="text-[9px] font-bold text-[#ff3b4e] tracking-wider uppercase font-mono">Match Rate</span>
                            </div>
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                          </div>
                          <p className="text-[11px] font-bold text-gray-900 leading-normal">Sequoia × Frontier Agents</p>
                          <p className="text-[9px] text-gray-400 leading-relaxed mt-0.5">Automated deep target match metrics.</p>
                          <div className="mt-2 flex items-center gap-1">
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-gray-50 border border-gray-150 rounded text-gray-500">Seed A/B</span>
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-red-50/55 border border-red-100 rounded text-[#ff3b4e]">$32.5M Lead</span>
                          </div>
                        </div>

                        {/* PANEL 3: LIVE DEVELOPER TELEMETRY FLIGHT PLANEL */}
                        <div 
                          onClick={() => setActiveHoloTab("developer")}
                          onMouseEnter={() => setActiveHoloTab("developer")}
                          className={`absolute -bottom-4 left-4 w-46 bg-gray-950 rounded-2xl border shadow-2xl transition-all duration-300 transform cursor-pointer z-35
                            ${activeHoloTab === "developer" 
                              ? "border-[#ff3b4e] scale-105 shadow-red-950/40 rotate-0" 
                              : "border-white/10 scale-95 opacity-80 hover:opacity-100 rotate-[-3deg] hover:rotate-0"
                            }
                            animate-float-fast
                          `}
                        >
                          <div className="p-3.5">
                            <div className="flex items-center justify-between mb-1.5 font-mono">
                              <span className="text-[8px] text-gray-400 uppercase tracking-widest">Network Telemetry</span>
                              <span className="text-[8px] text-[#ff3b4e] font-bold">8K RESOLVED</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#ff3b4e] animate-pulse" />
                              <span className="text-[10px] font-mono font-bold text-white tracking-tight">AI Vision Streams</span>
                            </div>
                            {/* Live streaming indicator lines */}
                            <div className="flex items-center gap-1 mt-2">
                              <div className="flex-1 h-3 bg-white/5 rounded overflow-hidden relative">
                                <span className="absolute left-0 top-0 h-full w-2/3 bg-gradient-to-r from-[#ff3b4e] to-red-400 rounded-full animate-pulse" />
                              </div>
                              <span className="text-[9px] font-mono font-semibold text-gray-300">89% Cap</span>
                            </div>
                            <div className="mt-2.5 flex items-center justify-between gap-1 text-[9px] font-mono text-gray-400">
                              <span>Latency: 2ms</span>
                              <span className="text-emerald-400">FPS: 120 FPS</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>

                  {/* CORE INTELLIGENCE METRICS GRID */}
                  <div id="market-intel-grid" className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-left relative overflow-hidden group hover:border-[#ff3b4e]/30 transition-all">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">This Week VC Capital</span>
                      <span className="text-2xl font-mono font-bold text-gray-950 mt-2 inline-block">{MARKET_METRICS.fundedThisWeek}</span>
                      <p className="text-[10px] text-emerald-500 font-bold mt-1">▲ Net Expansion</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-left relative overflow-hidden group hover:border-[#ff3b4e]/30 transition-all">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">New Funding Rounds</span>
                      <span className="text-2xl font-mono font-bold text-gray-950 mt-2 inline-block">{MARKET_METRICS.newFundingRounds} rounds</span>
                      <p className="text-[10px] text-emerald-500 font-bold mt-1">▲ High Velocity</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-left relative overflow-hidden group hover:border-[#ff3b4e]/30 transition-all">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">New AI Investors</span>
                      <span className="text-2xl font-mono font-bold text-gray-950 mt-2 inline-block">+{MARKET_METRICS.newInvestors} Active</span>
                      <p className="text-[10px] text-gray-400 font-medium mt-1">Sovereign Seed Checks</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-left relative overflow-hidden group hover:border-[#ff3b4e]/30 transition-all">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Early Stage Startups</span>
                      <span className="text-2xl font-mono font-bold text-[#ff3b4e] mt-2 inline-block">+{MARKET_METRICS.newStartupsAdded} Added</span>
                      <p className="text-[10px] text-[#ff3b4e]/80 font-semibold mt-1">Indexed Sandbox Nodes</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-[#ff3b4e]/10 col-span-2 lg:col-span-1 shadow-sm text-left relative overflow-hidden group bg-gradient-to-b from-[#ff3b4e]/5 to-transparent">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Total Tracked Capital</span>
                      <span className="text-2xl font-mono font-bold text-[#ff3b4e] mt-2 inline-block">{MARKET_METRICS.totalFundingTracked}</span>
                      <p className="text-[10px] text-[#ff3b4e] font-semibold mt-1">✓ Crunchbase + CB verified</p>
                    </div>
                  </div>

                  {/* SIDE-BY-SIDE LIVE FEED STREAM */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                    <div className="xl:col-span-5">
                      <LiveFundingFeed />
                    </div>
                    
                    <div className="xl:col-span-7 flex flex-col justify-between bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                      <div>
                        <div className="flex justify-between items-center border-b border-gray-50 pb-3 mb-4 text-left">
                          <div>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Simulated Horizon Matrix</h3>
                            <h2 className="text-base font-display font-medium text-gray-950">Next Target Series Projections</h2>
                          </div>
                          <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-0.5 rounded uppercase font-mono">Model Active</span>
                        </div>

                        <div className="space-y-3">
                          {FORECAST_ITEMS.slice(0, 4).map((item) => (
                            <div key={item.rank} className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs hover:border-[#ff3b4e]/20 transition-all text-left flex justify-between items-center">
                              <div className="flex items-center gap-3">
                                <span className="w-5 h-5 bg-[#ff3b4e]/10 text-[#ff3b4e] text-xs font-bold font-mono rounded-lg flex items-center justify-center">
                                  #{item.rank}
                                </span>
                                <div>
                                  <strong className="text-gray-900 font-bold block">{item.company}</strong>
                                  <span className="text-[10px] text-gray-400 font-semibold uppercase">{item.category}</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-5">
                                <div className="text-right">
                                  <span className="text-gray-900 font-bold block">${item.targetAmount}M Est</span>
                                  <span className="text-[9px] text-gray-400 font-mono">Horizon: {item.estimatedTimeline}</span>
                                </div>
                                
                                <div className="w-20">
                                  <div className="flex justify-between text-[10px] mb-0.5 font-bold font-mono text-[#ff3b4e]">
                                    <span>Probability</span>
                                    <span>{item.probability}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                                    <div className="bg-[#ff3b4e] h-full" style={{ width: `${item.probability}%` }} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button 
                        onClick={() => setActiveHomePlatform("forecast")}
                        className="w-full mt-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold transition-all"
                      >
                        Launch Interactive Predictive Forecaster →
                      </button>
                    </div>
                  </div>

                  {/* NEWSLETTER FORM */}
                  <div id="newsletter-bar" className="bg-gradient-to-r from-[#ff3b4e] to-[#ff596b] p-8 rounded-3xl text-white shadow-lg shadow-red-100 flex flex-col md:flex-row justify-between items-center gap-6 text-left">
                    <div>
                      <h3 className="text-2xl font-display font-medium text-white tracking-tight">Stay ahead in the AI revolution</h3>
                      <p className="text-xs text-white/90 max-w-lg mt-1 leading-relaxed font-sans">
                        Get the latest AI startup valuations, symmetric micro-checks, research blueprints, and private investor allocations delivered securely to your briefing room.
                      </p>
                    </div>
                    <form onSubmit={handleNewsletterSubscribe} className="flex gap-2 w-full md:w-auto shrink-0">
                      <input
                        id="newsletter-email-input"
                        type="email"
                        placeholder="Enter security email"
                        required
                        className="bg-white/10 placeholder-white/60 text-white text-xs px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 transition-all font-sans font-medium w-full md:w-60"
                      />
                      <button id="btn-newsletter-submit" type="submit" className="px-5 py-2.5 bg-white text-[#ff3b4e] text-xs font-bold leading-none rounded-xl hover:bg-gray-50 shadow-sm transition-colors cursor-pointer">
                        Brief me
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* PERSPECTIVE 2: GLOBAL HEATMAP */}
              {activeHomePlatform === "heatmap" && (
                <div id="sub-page-heatmap" className="space-y-6 animate-[fadeIn_0.15s_ease-out]">
                  <AIHeatmap />
                </div>
              )}

              {/* PERSPECTIVE 3: ECOSYSTEM NETWORK CONNECTIONS */}
              {activeHomePlatform === "network" && (
                <div id="sub-page-network" className="space-y-6 animate-[fadeIn_0.15s_ease-out]">
                  <NetworkGraph />
                </div>
              )}

              {/* PERSPECTIVE 4: TREND CATALYST & SENTIMENT */}
              {activeHomePlatform === "momentum" && (
                <div id="sub-page-momentum" className="space-y-6 animate-[fadeIn_0.15s_ease-out]">
                  <MarketSentiment />
                  <FundingOpportunityRadar />
                </div>
              )}

              {/* PERSPECTIVE 5: PREDICTIVE FORECASTS & UNICORN ANALYTICS */}
              {activeHomePlatform === "forecast" && (
                <div id="sub-page-forecast" className="space-y-6 animate-[fadeIn_0.15s_ease-out]">
                  <FundingForecast />
                </div>
              )}

              {/* PERSPECTIVE 6: VENTURE TIMELINES SCHEDULER & EVENT PIPELINES */}
              {activeHomePlatform === "calendar" && (
                <div id="sub-page-calendar" className="space-y-6 animate-[fadeIn_0.15s_ease-out]">
                  <FundingCalendar />
                </div>
              )}

            </div>
          )}

          {/* DEDICATED PAGE: ADVANCED FUNDING HUB */}
          {globalSearch === "" && activeTab === "funding" && (
            <FundingPage />
          )}

          {/* DEDICATED PAGE: STARTUPS DIRECTORY & FILTER ENGINE */}
          {globalSearch === "" && activeTab === "startups" && (
            <div id="startups-platform-page" className="space-y-8 animate-[fadeIn_0.2s_ease-out] text-left">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-5">
                <div>
                  <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-950 leading-tight">Venture Index Explorer</h1>
                  <p className="text-xs text-gray-500 mt-1">Sovereign real-time index of active enterprise AI companies.</p>
                </div>
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="px-4 py-2 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold font-display rounded-xl shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Submit Early-Stage Node
                </button>
              </div>

              {/* Dynamic Filtering Panel */}
              <div className="bg-white p-6 rounded-3xl shadow-[0_4px_25px_rgba(0,0,0,0.025)] space-y-4">
                {/* 1. Category filter pills */}
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Primary Category Focus</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "Generative AI", "AI Search", "AI Coding", "Voice AI", "Foundation Models"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategoryFilter(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                          selectedCategoryFilter === cat
                            ? 'bg-gray-900 text-white shadow-sm font-bold'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-500'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Numeric Valuations slider filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1">Benchmark valuation floor</span>
                    <div className="flex items-center gap-3">
                      <select 
                        value={minValuation} 
                        onChange={(e) => setMinValuation(parseInt(e.target.value))}
                        className="bg-gray-50 p-2.5 rounded-xl text-xs text-gray-700 font-semibold focus:outline-none"
                      >
                        <option value={0}>Show all valuations (Floor: None)</option>
                        <option value={100}>Valuation: &gt;$100M USD</option>
                        <option value={1000}>Valuation: &gt;$1.0B USD (Unicorn Nodes)</option>
                        <option value={10000}>Valuation: &gt;$10.0B USD (Decacorn Nodes)</option>
                      </select>
                      <span className="text-[11px] text-gray-400 font-medium">Currently screening tracked models</span>
                    </div>
                  </div>
                  <div className="flex items-end justify-start md:justify-end">
                    <button 
                      onClick={() => {
                        setSelectedCategoryFilter("All");
                        setMinValuation(0);
                      }}
                      className="text-xs text-[#ff3b4e] hover:underline font-bold"
                    >
                      Reset active filters
                    </button>
                  </div>
                </div>
              </div>

               {/* Dynamic Submitter's Local Sandbox Registry */}
              {customStartups.length > 0 && (
                <div id="startups-user-sandbox" className="bg-emerald-50/15 p-6 rounded-3xl space-y-4">
                  <div>
                    <span className="text-[9px] font-bold tracking-widest uppercase bg-emerald-500 text-white rounded-full px-2 py-0.5 inline-block">Early stage sandbox</span>
                    <h3 className="text-sm font-bold text-gray-950 mt-1">Your Registered Entities ({customStartups.length})</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {customStartups.map((cs) => (
                      <div key={cs.id} className="bg-white p-4.5 rounded-2xl shadow-[0_4px_15px_rgba(16,185,129,0.02)] flex justify-between items-start hover:-translate-y-0.5 transition-transform animate-fadeIn">
                        <div>
                          <h4 className="font-bold text-sm text-gray-950 flex items-center gap-1.5">
                            <span className="text-base">{cs.logo}</span> {cs.name}
                          </h4>
                          <p className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">{cs.description}</p>
                          <span className="text-[10px] text-gray-400 mt-2.5 inline-block font-mono">Headquarters: {cs.headquarters}</span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono font-bold text-emerald-600 block">${cs.fundingRaised}M Raised</span>
                          <span className="text-[9px] text-gray-400 mt-1 block">Valuation: ${cs.valuation}M</span>
                          <button 
                            onClick={() => setCustomStartups(prev => prev.filter(s => s.id !== cs.id))}
                            className="text-[9px] text-rose-600 hover:underline mt-2.5 font-bold cursor-pointer block text-right w-full"
                          >
                            Purge Record
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Startups Catalog Grid */}
              <div className="bg-white rounded-3xl p-6 shadow-[0_4px_30px_rgba(0,0,0,0.02)] space-y-6">
                <div className="flex justify-between items-center pb-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active System Registrations</h3>
                  <span className="text-xs text-gray-400 font-bold">Showing curated listing from master node</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[...STARTUPS, ...customStartups]
                    .filter(s => selectedCategoryFilter === "All" || s.category === selectedCategoryFilter)
                    .filter(s => s.valuation >= minValuation)
                    .map((rawStartup) => {
                      const startup = getStartupRichData(rawStartup);
                      const formattedRaised = startup.fundingRaised >= 1000 
                        ? `$${(startup.fundingRaised / 1000).toFixed(1)}B` 
                        : `$${startup.fundingRaised}M`;

                      return (
                        <div
                          key={startup.id}
                          onClick={() => setInspectedStartup(startup)}
                          className="group bg-white rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.015)] hover:shadow-[0_15px_35px_rgba(255,59,78,0.04)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between relative text-left"
                        >
                          <div>
                            {/* Top row with Logo and category pill */}
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl shrink-0">
                                  {startup.logo}
                                </div>
                                <div className="min-w-0">
                                  <h4 className="text-sm font-black font-sans text-gray-955 truncate leading-tight group-hover:text-[#ff3b4e] transition-colors">
                                    {startup.name}
                                  </h4>
                                  <p className="text-[10px] text-gray-400 font-bold tracking-tight truncate mt-0.5">
                                    {startup.subcategory}
                                  </p>
                                </div>
                              </div>
                              <span className="text-[9px] bg-rose-50 text-[#ff3b4e] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg whitespace-nowrap">
                                {startup.category}
                              </span>
                            </div>

                            {/* Description brief */}
                            <p className="text-xs text-gray-500 mt-4 line-clamp-2 leading-relaxed h-10 font-sans font-medium">
                              {startup.description}
                            </p>

                            {/* Key data line: Revenue Growth ARR & Active Users */}
                            <div className="mt-4 flex items-center justify-between gap-2 bg-rose-50/20 p-2.5 rounded-2xl">
                              <span className="text-[10px] text-gray-700 font-extrabold truncate">
                                📊 {startup.revenueGrowthMetric}
                              </span>
                              <span className="text-[9px] text-[#ff3b4e] font-black uppercase tracking-wider bg-white px-2 py-0.5 rounded-lg shadow-3xs whitespace-nowrap">
                                {startup.monthlyActiveUsers}
                              </span>
                            </div>

                            {/* Grid of micro indicators (More rich data!) */}
                            <div className="mt-3.5 grid grid-cols-2 gap-2 text-[10px] font-sans">
                              <div className="bg-gray-50/50 p-2 rounded-xl">
                                <span className="text-gray-400 block font-semibold leading-none mb-1">Monitored Endpoints</span>
                                <strong className="text-gray-950 font-bold">{startup.monitoredEndpoints?.toLocaleString()} APIs</strong>
                              </div>
                              <div className="bg-gray-50/50 p-2 rounded-xl">
                                <span className="text-gray-400 block font-semibold leading-none mb-1">Talent Migration Index</span>
                                <strong className="text-emerald-600 font-bold">{startup.talentMigrationIndex}</strong>
                              </div>
                            </div>

                            {/* Benchmarks status details */}
                            <div className="mt-3 space-y-1 bg-gray-50/50 p-3 rounded-2xl text-[11px] font-sans">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400 font-semibold">Valuation Benchmark</span>
                                <span className="text-gray-900 font-black">${startup.valuation >= 1000 ? `${(startup.valuation / 1000).toFixed(1)}B` : `${startup.valuation}M`} USD</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400 font-semibold">Vetting Score</span>
                                <span className="text-gray-950 font-black">{startup.fundingScore}/100</span>
                              </div>
                              <div className="flex justify-between items-center pt-0.5">
                                <span className="text-gray-400 font-semibold">Investor Confidence</span>
                                <span className="text-[#ff3b4e] font-bold uppercase text-[9px] tracking-wider">{startup.investorConfidence} Option</span>
                              </div>
                            </div>

                            {/* Tech Stack tags */}
                            <div className="flex flex-wrap gap-1 mt-3">
                              {startup.coreTechStack?.slice(0, 3).map((tech, idx) => (
                                <span key={idx} className="text-[9px] font-mono font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded bg-gray-100">
                                  {tech}
                                </span>
                              ))}
                              {startup.coreTechStack && startup.coreTechStack.length > 3 && (
                                <span className="text-[9px] font-mono text-gray-400 px-1 font-semibold">+{startup.coreTechStack.length - 3}</span>
                              )}
                            </div>
                          </div>

                          {/* Footer with raising, inspect button */}
                          <div className="mt-5 pt-3.5 border-t border-gray-50 flex justify-between items-center text-xs">
                            <div>
                              <span className="text-[9px] text-gray-400 block font-semibold uppercase tracking-wider">Total Raised</span>
                              <span className="font-mono font-black text-gray-950 mt-0.5 inline-block text-sm">{formattedRaised}</span>
                            </div>
                            <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest py-1.5 px-4 bg-gray-50 group-hover:bg-[#ff3b4e] group-hover:text-white rounded-xl transition-colors shadow-3xs">
                              Inspect Data
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

            </div>
          )}

          {/* DEDICATED PAGE: FOUNDERS SPECTACULAR DIRECTORY */}
          {globalSearch === "" && activeTab === "founders" && (
            <div id="founders-platform-page" className="space-y-8 animate-[fadeIn_0.2s_ease-out] text-left">
              
              {/* Header */}
              <div className="border-b border-gray-150 pb-5">
                <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-950 leading-tight">Co-Founder Index</h1>
                <p className="text-xs text-gray-500 mt-1">Deep profile tracking for prominent AI research architects and founders.</p>
              </div>

              {/* Real-time filters */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:max-w-md">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search founders by name, previous experiences, or school..."
                    value={founderSearchQuery}
                    onChange={(e) => setFounderSearchQuery(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all font-sans font-medium"
                  />
                </div>
                {founderSearchQuery && (
                  <button 
                    onClick={() => setFounderSearchQuery("")}
                    className="text-xs text-rose-600 font-bold hover:underline shrink-0"
                  >
                    Clear search filter
                  </button>
                )}
              </div>

              {/* Profile Grid Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FOUNDERS
                  .filter(f => !founderSearchQuery || f.name.toLowerCase().includes(founderSearchQuery.toLowerCase()) || f.bio.toLowerCase().includes(founderSearchQuery.toLowerCase()))
                  .map((founder) => (
                    <div key={founder.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-6 hover:border-[#ff3b4e]/20 transition-all text-left">
                      
                      {/* Avatar block */}
                      <div className="flex flex-col items-center justify-start shrink-0">
                        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#ff3b4e] shadow-sm bg-gray-100">
                          <img src={founder.photo} alt={founder.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <span className="text-[10px] bg-red-50 text-[#ff3b4e] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest mt-3 whitespace-nowrap">
                          {founder.currentStartup} CEO
                        </span>
                      </div>

                      {/* Info core */}
                      <div className="flex-1 space-y-4">
                        <div>
                          <h3 className="text-base font-display font-bold text-gray-950 leading-tight">{founder.name}</h3>
                          <span className="text-[11px] text-gray-400 block font-semibold uppercase mt-0.5 tracking-wider">Alma Mater: {founder.education}</span>
                        </div>

                        <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100/60">
                          {founder.bio}
                        </p>

                        <div className="space-y-2">
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block">Core Professional Registry</span>
                          <div className="flex flex-wrap gap-1.5">
                            {founder.previousCompanies.map((comp, idx) => (
                              <span key={idx} className="bg-white border border-gray-100 px-2.5 py-1 rounded-lg text-[11px] text-gray-700 font-medium">
                                Ex: {comp}
                              </span>
                            ))}
                          </div>
                        </div>

                        {founder.investments.length > 0 && (
                          <div className="space-y-1.5">
                            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block">Angelic Portfolios</span>
                            <div className="flex flex-wrap gap-1 text-[10px]">
                              {founder.investments.map((invComp) => (
                                <span key={invComp} className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono font-medium">
                                  ✔ {invComp}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                          <span className="text-gray-400 font-mono text-[10px]">Secure ID: {founder.id}</span>
                          <button 
                            onClick={() => alert(`Strategic introduction request dispatched to ${founder.name}'s relations team.`)}
                            className="px-3.5 py-1.5 bg-gray-950 hover:bg-gray-800 text-white font-bold text-[11px] rounded-lg transition-colors"
                          >
                            Dispatched Briefing Introduction
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
              </div>

            </div>
          )}

          {/* DEDICATED PAGE: CAPITAL DIRECTORY & INVESTORS LEADERBOARD */}
          {globalSearch === "" && activeTab === "investors" && (
            <div id="investors-platform-page" className="space-y-8 animate-[fadeIn_0.2s_ease-out] text-left">
              
              {/* Header */}
              <div className="border-b border-gray-150 pb-5">
                <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-950 leading-tight">VC & Sovereign Leaderboard</h1>
                <p className="text-xs text-gray-500 mt-1">Sovereign check allocations, private seed funds, and infrastructure capital backing.</p>
              </div>

              {/* Geographic capital flow heat widget */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                <div className="xl:col-span-5">
                  <AIHeatmap />
                </div>
                <div className="xl:col-span-7">
                  <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Global Sourced Check sizes</h3>
                      <h2 className="text-lg font-display font-medium text-gray-950 mt-1 border-b border-gray-50 pb-2 mb-4">Capital Allocators Analytics</h2>
                      
                      <div className="space-y-4 text-xs select-none">
                        <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-base">🌲</div>
                          <div>
                            <span className="font-bold text-gray-950">Sequoia Capital</span>
                            <p className="text-gray-500 mt-0.5">Recently committed over $18.5B across active investments, lead backing xAI Series B.</p>
                          </div>
                        </div>

                        <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-base">🍊</div>
                          <div>
                            <span className="font-bold text-gray-950">Andreessen Horowitz (a16z)</span>
                            <p className="text-gray-500 mt-0.5">Focusing heavily on local offline inference stacks and devtools, managing $24.2B.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-[10px] text-gray-400 italic pt-4">Data is verified dynamically via SEC quarterly schedules and verified Crunchbase trackers.</p>
                  </div>
                </div>
              </div>

              {/* Core Investor leaderboards direct render */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <InvestorLeaderboard />
              </div>

            </div>
          )}

          {/* DEDICATED PAGE: CAREERS BOARD & INTERACTIVE STOCKS ESTIMATION WIDGET */}
          {globalSearch === "" && activeTab === "jobs" && (
            <div id="jobs-platform-page" className="space-y-8 animate-[fadeIn_0.2s_ease-out] text-left ml-auto">
              
              {/* Header */}
              <div className="border-b border-gray-150 pb-5">
                <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-950 leading-tight">ML Careers Board</h1>
                <p className="text-xs text-gray-500 mt-1">Find strategic roles inside the fastest-funded companies in the AI ecosystem.</p>
              </div>

              {/* Interactive Equity & private stock valuation estimation widget */}
              <div className="bg-gray-950 text-white rounded-3xl p-6 md:p-8 border border-gray-850 shadow-2xl space-y-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />
                <div className="absolute -left-16 -top-16 w-48 h-48 bg-[#ff3b4e]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 text-left">
                  <span className="inline-flex items-center gap-1 bg-[#ff3b4e]/20 text-[#ff596b] border border-[#ff3b4e]/30 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-2">
                    <Calculator className="w-3.5 h-3.5" /> Handcrafted Tool
                  </span>
                  
                  <h2 className="text-xl md:text-2xl font-display font-medium text-white tracking-tight">Interactive Startup Equity Appreciator</h2>
                  <p className="text-xs text-gray-300 mt-1 max-w-2xl leading-relaxed">
                    Estimate the projected worth of your job offer equity pool. Select package parameters below to calculate estimates as the company reaches subsequent scale benchmarks!
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-white/10 relative z-10 text-left">
                  {/* Left Side: Parameters sliders */}
                  <div className="lg:col-span-6 space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-gray-300 font-medium">Offered Stock Pool Grant (%)</span>
                        <strong className="text-[#ff3b4e] font-mono font-bold">{calcEquityPercent}%</strong>
                      </div>
                      <input 
                        type="range" 
                        min="0.01" 
                        max="1.50" 
                        step="0.01"
                        value={calcEquityPercent}
                        onChange={(e) => setCalcEquityPercent(parseFloat(e.target.value))}
                        className="w-full accent-[#ff3b4e] cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                        <span>Min (0.01%)</span>
                        <span>Co-Founder Level (1.50%)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1.5">Company Current Phase</label>
                        <select
                          value={calcEstimatedStage}
                          onChange={(e) => setCalcEstimatedStage(e.target.value)}
                          className="w-full bg-white/10 border border-white/10 p-2.5 rounded-xl text-xs text-white focus:outline-none"
                        >
                          <option value="Seed" className="bg-gray-900">Seed Stage (Est Val: $10M)</option>
                          <option value="Series B" className="bg-gray-900">Series B (Est Val: $200M)</option>
                          <option value="Series D" className="bg-gray-900">Series D / Growth (Est Val: $1B)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1.5">Target Acquisition ($M)</label>
                        <input
                          type="number"
                          value={calcForecastValuation}
                          onChange={(e) => setCalcForecastValuation(Math.max(0, parseInt(e.target.value) || 0))}
                          className="w-full bg-white/10 border border-white/10 p-2.5 rounded-xl text-xs text-white font-mono focus:outline-none"
                          placeholder="Target Valuation in Millions"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Calculation results */}
                  <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Calculated Projections</span>
                      
                      <div className="space-y-3 text-xs">
                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                          <span className="text-gray-400">Current Share Valuation Estimate:</span>
                          <strong className="font-mono text-white font-bold">
                            ${((calcEstimatedStage === "Seed" ? 10 : calcEstimatedStage === "Series B" ? 200 : 1000) * (calcEquityPercent / 100)).toFixed(2)}M
                          </strong>
                        </div>

                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                          <span className="text-gray-300">Projected Value at Target Acquisition:</span>
                          <strong className="font-mono text-emerald-400 text-sm font-bold">
                            ${((calcForecastValuation) * (calcEquityPercent / 100)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}M USD
                          </strong>
                        </div>

                        <div className="flex justify-between items-center py-2">
                          <span className="text-gray-400">Net Value Multiple Expansion:</span>
                          <strong className="text-[#ff3b4e] font-bold">
                            {(calcForecastValuation / (calcEstimatedStage === "Seed" ? 10 : calcEstimatedStage === "Series B" ? 200 : 1000)).toFixed(1)}x Expansion
                          </strong>
                        </div>
                      </div>
                    </div>

                    <p className="text-[10px] text-gray-500 italic mt-3">Calculations represent gross private equity values. Subject to dilution cycles, option pricing pools, and GCM structures.</p>
                  </div>
                </div>

              </div>

              {/* Main Jobs Listings module render */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                
                {/* Embedded query headers */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
                  <div className="relative w-full sm:max-w-xs">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text"
                      placeholder="Filter by company name (e.g. OpenAI)..."
                      value={jobSearchQuery}
                      onChange={(e) => setJobSearchQuery(e.target.value)}
                      className="w-full bg-white border border-gray-100 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox"
                      id="remote-only-toggle"
                      checked={jobRemoteOnly}
                      onChange={(e) => setJobRemoteOnly(e.target.checked)}
                      className="accent-[#ff3b4e]"
                    />
                    <label htmlFor="remote-only-toggle" className="text-xs text-gray-600 font-bold select-none">
                      Filter Remote-only vacancies
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  {JOBS
                    .filter(j => !jobSearchQuery || j.company.toLowerCase().includes(jobSearchQuery.toLowerCase()) || j.category.toLowerCase().includes(jobSearchQuery.toLowerCase()))
                    .filter(j => !jobRemoteOnly || j.remote === true)
                    .map((job) => (
                      <div key={job.id} className="p-4 bg-gray-50/50 hover:bg-white hover:shadow-md border border-gray-100 hover:border-[#ff3b4e]/20 transition-all rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-900 block">{job.title}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                              job.remote 
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                                : 'bg-gray-100 text-gray-400'
                            }`}>
                              {job.remote ? 'Remote' : 'On-Site'}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#ff3b4e] font-semibold mt-1 block">
                            {job.company} • <span className="text-gray-400 font-mono text-[10px]">{job.location}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                          <div className="text-right">
                            <span className="text-xs font-mono font-bold text-gray-950 block">{job.salary}</span>
                            <p className="text-[9px] text-gray-400">Experience: {job.experienceRequired}</p>
                          </div>
                          
                          <a 
                            href={job.applyUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="px-3.5 py-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-lg transition-colors"
                          >
                            Submit Brief
                          </a>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

            </div>
          )}

          {/* DEDICATED PAGE: INTELLIGENCE REPORTS & PDF STREAM DOWNLOAD */}
          {globalSearch === "" && activeTab === "research" && (
            <div id="research-platform-page" className="space-y-8 animate-[fadeIn_0.2s_ease-out] text-left">
              <ResearchTerminal />
            </div>
          )}

          {/* DEDICATED PAGE: MY PRIVATE VAULT CLOUD LEDGER */}
          {globalSearch === "" && activeTab === "vault" && (
            <section id="workspace-vault-portal" className="space-y-8 animate-[fadeIn_0.2s_ease-out]">
              <PersonalPortfolio />
            </section>
          )}

          {/* DEDICATED PAGE: SETTINGS CONFIGURATION */}
          {globalSearch === "" && activeTab === "settings" && (
            <div id="settings-mock" className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm max-w-xl mx-auto space-y-5 animate-[fadeIn_0.2s_ease-out] text-left">
              <h3 className="text-base font-display font-bold text-gray-900 border-b border-gray-50 pb-2 flex items-center gap-1.5">
                ⚙️ Platform Configuration
              </h3>
              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-gray-400 block font-semibold uppercase tracking-wider text-[9px]">Data Integration Node</span>
                  <select className="w-full bg-gray-50 border border-gray-100 p-2.5 rounded-xl font-bold text-gray-700 mt-1">
                    <option>GraphOne Server Node - US-East (Static CDN Proxy)</option>
                    <option>Sovereign API Sync Hub - Direct (Dublin Matrix)</option>
                  </select>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold uppercase tracking-wider text-[9px]">AES Key Derivation Cycles</span>
                  <p className="text-gray-500 mt-0.5 leading-relaxed font-sans font-medium">
                    PBKDF2 iteration iterations for cryptographic materials: <code className="bg-gray-100 text-[#ff3b4e] px-1 py-0.5 rounded text-[10px] font-mono">40,000 cycles</code>
                  </p>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold uppercase tracking-wider text-[9px]">Automatic Frame lock</span>
                  <select className="w-full bg-gray-50 border border-gray-100 p-2.5 rounded-xl font-bold text-gray-700 mt-1">
                    <option>Wipe memory on Lock Button click (Manual)</option>
                    <option>10 Minute Idle Auto-purge</option>
                  </select>
                </div>
              </div>
              <p className="text-[10px] text-gray-400 italic">Configure these parameters inside the source code directly or using environment variables.</p>
            </div>
          )}

          {/* DEDICATED PAGE: HELP CENTER */}
          {globalSearch === "" && activeTab === "help" && (
            <div id="support-mock" className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm max-w-xl mx-auto space-y-4 animate-[fadeIn_0.2s_ease-out] text-center">
              <div className="w-12 h-12 bg-[#ff3b4e]/10 text-[#ff3b4e] rounded-full flex items-center justify-center mx-auto text-lg">💡</div>
              <h3 className="text-sm font-display font-bold text-gray-900 uppercase">GraphOne Help Center</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                Connect your workspace to the primary dataset. For Enterprise clients, we provide direct private API channels. Email standard queries to <strong className="text-gray-950 font-semibold font-sans">support@graphone.ai</strong>.
              </p>
              <button onClick={() => setActiveTab("home")} className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-xl mt-2 transition-all cursor-pointer">
                Return to Home
              </button>
            </div>
          )}

        </main>

        {/* COMPREHENSIVE FOOTER COMPONENT */}
        <footer id="graphone-global-footer" className="bg-white border-t border-gray-100 py-12 px-6 md:px-8 text-xs select-none mt-auto">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 items-start">
            
            {/* Column 1: Brand details */}
            <div className="space-y-4 col-span-2 md:col-span-1 text-left">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#ff3b4e] rounded-lg flex items-center justify-center text-white font-display font-bold text-sm shadow-xs">
                  G
                </div>
                <span className="font-display font-bold text-gray-900 tracking-tight text-sm">GraphOne</span>
              </div>
              <p className="text-xs text-gray-450 leading-relaxed">
                The intelligence platform for the frontier AI ecosystem. Track valuations, employee counts, private sovereign holdings, and model updates.
              </p>
              <div className="flex gap-3 text-gray-400">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition-colors"><ExporterIcon1 /></a>
                <a href="mailto:support@graphone.ai" className="hover:text-gray-900 transition-colors"><ExporterIcon2 /></a>
              </div>
            </div>

            {/* Column 2: Platform links */}
            <div className="text-left">
              <h4 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] mb-3">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setActiveTab("home")} className="hover:text-gray-950">Market Board</button></li>
                <li><button onClick={() => setActiveTab("startups")} className="hover:text-gray-950">Startups Directory</button></li>
                <li><button onClick={() => setActiveTab("founders")} className="hover:text-gray-950">Founders Spotlight</button></li>
                <li><button onClick={() => setActiveTab("investors")} className="hover:text-gray-950">VC Leaderboard</button></li>
                <li><button onClick={() => setActiveTab("jobs")} className="hover:text-gray-950">ML Careers Board</button></li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div className="text-left">
              <h4 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] mb-3">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-left">
                <li><button onClick={() => setActiveTab("research")} className="hover:text-gray-950">Research Library</button></li>
                <li><button onClick={() => setIsUpgradeModalOpen(true)} className="hover:text-gray-950">Developer API</button></li>
                <li><a href="#" className="hover:text-gray-950">Data Stream Node</a></li>
                <li><button onClick={() => setIsUpgradeModalOpen(true)} className="hover:text-gray-950">Premium Pricing</button></li>
              </ul>
            </div>

            {/* Column 4: Company details */}
            <div className="text-left">
              <h4 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] mb-3">Company</h4>
              <ul className="space-y-2 text-gray-400 text-left">
                <li><a href="#" className="hover:text-gray-950">About GraphOne</a></li>
                <li><a href="#" className="hover:text-gray-950">Careers (We're hiring!)</a></li>
                <li><a href="#" className="hover:text-gray-950">Press Bulletin</a></li>
                <li><button onClick={() => setActiveTab("help")} className="hover:text-gray-900">Technical Contact</button></li>
              </ul>
            </div>

            {/* Column 5: Legal policies */}
            <div className="text-left">
              <h4 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] mb-3">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-left">
                <li><a href="#" className="hover:text-gray-950">Privacy Guidelines</a></li>
                <li><a href="#" className="hover:text-gray-950">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gray-950">SEC Data Disclaimer</a></li>
                <li><a href="#" className="hover:text-gray-950">Cookie Analytics Policy</a></li>
              </ul>
            </div>

          </div>

          <div className="max-w-7xl mx-auto border-t border-gray-100 pt-6 mt-10 text-gray-400 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
            <span>© 2026 GraphOne Platform Inc. All rights reserved.</span>
            <span>Crafted with ❤️ for the global AI startup community</span>
          </div>
        </footer>

      </div>

      {/* STARTUPS MODAL COMPONENT (SLIDEOUT DRAWER) */}
      {inspectedStartup && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-end z-50 animate-[fadeIn_0.2s_ease-out]">
          <div className="w-full max-w-md bg-white h-screen shadow-2xl flex flex-col justify-between p-6 animate-[slideLeft_0.25s_ease-out] relative">
            
            {/* Close */}
            <button 
              id="details-modal-close"
              onClick={() => setInspectedStartup(null)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            <div className="space-y-6 pt-6 overflow-y-auto flex-1 pr-1 text-left">
              <div className="flex items-center gap-3 border-b border-gray-50 pb-5">
                <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
                  {inspectedStartup.logo}
                </div>
                <div>
                  <h3 className="text-xl font-display font-medium text-gray-900 leading-tight">{inspectedStartup.name}</h3>
                  <p className="text-xs text-[#ff3b4e] font-semibold">{inspectedStartup.category} • {inspectedStartup.subcategory}</p>
                </div>
              </div>

              {/* Grid Metadata */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/70">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Headquarters</span>
                  <p className="text-xs font-semibold text-gray-800 mt-1 flex items-center gap-1.5 font-sans">
                    <Building2 className="w-3.5 h-3.5 text-gray-500" /> {inspectedStartup.headquarters}
                  </p>
                </div>
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/70">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Founding Year</span>
                  <p className="text-xs font-semibold text-gray-800 mt-1 flex items-center gap-1.5 font-sans">
                    <Calendar className="w-3.5 h-3.5 text-gray-500" /> {inspectedStartup.foundingYear}
                  </p>
                </div>
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/70">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Team Size</span>
                  <p className="text-xs font-semibold text-gray-800 mt-1 flex items-center gap-1.5 font-sans">
                    <Users className="w-3.5 h-3.5 text-gray-500" /> {inspectedStartup.employeeCount ? `${inspectedStartup.employeeCount}+` : '1-10'} Employees
                  </p>
                </div>
                <div className="p-3 bg-gray-50/60 rounded-xl border border-gray-100/70">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Estimate Valuation</span>
                  <p className="text-xs font-mono font-bold text-gray-900 mt-1">
                    ${inspectedStartup.valuation >= 1000 ? `${(inspectedStartup.valuation / 1000).toFixed(1)}B` : `${inspectedStartup.valuation}M`} USD
                  </p>
                </div>
              </div>

              {/* Bio summary */}
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Company Briefing</h4>
                <p className="text-xs text-gray-650 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100/50 font-sans font-medium">
                  {inspectedStartup.description}
                </p>
              </div>

              {/* Investors list */}
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Capital Backers ({inspectedStartup.investors.length})</h4>
                <div className="flex flex-wrap gap-1.5">
                  {inspectedStartup.investors.map((inv, idx) => (
                    <span key={idx} className="bg-white border border-gray-100 p-1.5 px-3 rounded-xl text-xs font-semibold text-gray-800 shadow-sm">
                      ✨ {inv}
                    </span>
                  ))}
                </div>
              </div>

              {/* Funding rounds history */}
              {inspectedStartup.fundingHistory && (
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Funding Rounds History</h4>
                  <div className="space-y-2">
                    {inspectedStartup.fundingHistory.map((history, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-xl border border-gray-100/70 flex justify-between items-center text-xs">
                        <div>
                          <strong className="text-gray-900 block font-bold">{history.stage}</strong>
                          <span className="text-[10px] text-gray-400">Lead: {history.leadInvestors.join(", ")}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-[#ff3b4e]">
                            ${history.amount >= 1000 ? `${(history.amount / 1000).toFixed(1)}B` : `${history.amount}M`}
                          </span>
                          <span className="text-[9px] text-gray-400 block">{history.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom website click */}
            <div className="border-t border-gray-150 pt-4 mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-mono">Reference ID: {inspectedStartup.id}</span>
              <a 
                id="btn-visit-startup-website"
                href={inspectedStartup.website}
                target="_blank"
                rel="noreferrer noopener"
                className="px-4 py-2 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold rounded-xl shadow-sm transition-all"
              >
                Visit website
              </a>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 1: SUBMIT STARTUP FORM (Early Stage verified queuing list) */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 animate-[fadeIn_0.15s_ease-out]">
          <div className="bg-white rounded-2xl border border-gray-150 p-6 md:p-8 w-full max-w-md shadow-2xl space-y-5 animate-[scaleUp_0.2s_ease-out] relative text-left">
            <button
              id="submit-modal-close"
              onClick={() => setIsSubmitModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            <div className="text-center space-y-1">
              <h3 className="text-base font-display font-bold text-gray-950">Add Early-Stage Startup Node</h3>
              <p className="text-xs text-gray-500 font-medium">Submit your target company details to the secure platform sandbox registry.</p>
            </div>

            <form onSubmit={handleSubmitStartup} className="space-y-4">
              <div>
                <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Startup Name</label>
                <input
                  id="sub-modal-name"
                  type="text"
                  required
                  placeholder="e.g. Heyscience"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-150 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all font-sans font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Company Description</label>
                <textarea
                  id="sub-modal-desc"
                  required
                  rows={2}
                  placeholder="e.g. Multi-agent strategic computing environments for sovereign research clusters."
                  value={subDesc}
                  onChange={(e) => setSubDesc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-150 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Headquarters HQ</label>
                  <input
                    id="sub-modal-hq"
                    type="text"
                    required
                    placeholder="e.g. London, UK"
                    value={subHq}
                    onChange={(e) => setSubHq(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Estimate capital raised ($M)</label>
                  <input
                    id="sub-modal-raised"
                    type="number"
                    step="0.01"
                    required
                    placeholder="e.g. 5.50"
                    value={subRaised}
                    onChange={(e) => setSubRaised(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white transition-all font-mono font-semibold text-gray-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Tech Category</label>
                <select
                  id="sub-modal-cat"
                  value={subCat}
                  onChange={(e) => setSubCat(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-150 p-2.5 rounded-xl text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white text-gray-700 font-semibold"
                >
                  <option value="Generative AI">Generative AI</option>
                  <option value="AI Agents">AI Agents</option>
                  <option value="AI Coding">AI Coding</option>
                  <option value="AI Search">AI Search</option>
                  <option value="AI Robotics">AI Robotics</option>
                </select>
              </div>

              <button
                id="btn-sub-modal-submit"
                type="submit"
                className="w-full py-2.5 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors cursor-pointer font-sans"
              >
                Log startup to Sandbox Index
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: DEVELOPER ENTERPRISE NOTIFICATION CARD */}
      {isUpgradeModalOpen && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 animate-[fadeIn_0.15s_ease-out]">
          <div className="bg-white rounded-2xl border border-gray-150 p-6 md:p-8 w-full max-w-sm shadow-2xl text-center space-y-5 animate-[scaleUp_0.2s_ease-out] relative">
            <button
              id="upgrade-modal-close"
              onClick={() => setIsUpgradeModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            <div className="w-12 h-12 bg-[#ff3b4e]/10 text-[#ff3b4e] rounded-full flex items-center justify-center mx-auto text-xl">
              🏆
            </div>

            <div className="space-y-1.5 text-left">
              <h3 className="font-display font-bold text-gray-950 text-base text-center">Provision Enterprise Credentials</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-sans font-medium">
                Unlock instantly integrated developer api endpoints, programmatic CSV reports tracking, and custom notification triggers. Enterprise contracts start from $450/month.
              </p>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100/70 text-left space-y-1.5">
              <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono font-bold">Injected Privileges</div>
              <ul className="text-xs text-gray-650 space-y-1.5">
                <li>• 12,000 Verified VC funds list index</li>
                <li>• Real-time sandbox database synchronization</li>
                <li>• Custom 40,000 cycles decryption models</li>
              </ul>
            </div>

            <button
              id="btn-upgrade-modal-submit"
              onClick={() => {
                alert("Thank you! Our technical venture relations desk has been dispatched to establish credentials for saravsarav851@gmail.com.");
                setIsUpgradeModalOpen(false);
              }}
              className="w-full py-2.5 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Initiate Enterprise Order
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

// Inline vectors
function ExporterIcon1() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  );
}

function ExporterIcon2() {
  return (
    <svg className="w-4 h-4 fill-current animate-[pulse_2s_infinite]" viewBox="0 0 24 24">
      <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l12-9.725v14.438h-24v-14.438l12 9.725z"/>
    </svg>
  );
}
