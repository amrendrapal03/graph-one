"use client";
export const runtime = 'edge';

import Link from "next/link";
import { useRef, useState, useEffect, type ReactNode } from "react";
import { useParams } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { useSignals } from "@/context/SignalContext";

type Person = {
  name: string;
  role: string;
  avatar: string;
};

type Stat = {
  value: string;
  label: string;
  sub: string;
  tone: string;
  icon: ReactNode;
};

const people: Person[] = [
  {
    name: "Roelof Botha",
    role: "Managing Partner",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&auto=format&fit=crop&q=90",
  },
  {
    name: "Pat Grady",
    role: "Managing Partner",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&auto=format&fit=crop&q=90",
  },
  {
    name: "Doug Leone",
    role: "Managing Partner",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=160&h=160&auto=format&fit=crop&q=90",
  },
  {
    name: "Alfred Lin",
    role: "Partner",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=160&h=160&auto=format&fit=crop&q=90",
  },
];

const extraPeople: Person[] = [
  {
    name: "Jess Lee",
    role: "Partner",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&auto=format&fit=crop&q=90",
  },
  {
    name: "Shaun Maguire",
    role: "Partner",
    avatar:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=160&h=160&auto=format&fit=crop&q=90",
  },
  {
    name: "Stephanie Zhan",
    role: "Partner",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&h=160&auto=format&fit=crop&q=90",
  },
  {
    name: "Bogomil Balkansky",
    role: "Partner",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&h=160&auto=format&fit=crop&q=90",
  },
];

const stats: Stat[] = [
  {
    value: "+12",
    label: "Deals",
    sub: "Last 90 Days",
    tone: "text-[#00a862]",
    icon: <DocumentIcon />,
  },
  {
    value: "+4",
    label: "Lead",
    sub: "Investments",
    tone: "text-[#00a862]",
    icon: <ChainIcon />,
  },
  {
    value: "Series A",
    label: "Most Active",
    sub: "Stage",
    tone: "text-[#0b63f6]",
    icon: <ChartIcon />,
  },
  {
    value: "a16z",
    label: "Top",
    sub: "Partner",
    tone: "text-[#00a862]",
    icon: <NetworkIcon />,
  },
  {
    value: "38z",
    label: "",
    sub: "",
    tone: "text-[#a061ff]",
    icon: <LockIcon />,
  },
  {
    value: "Agents",
    label: "Top",
    sub: "Focus Area",
    tone: "text-[#ff385c]",
    icon: <AgentIcon />,
  },
];

const investments = [
  {
    name: "Harvey",
    field: "Legal AI",
    stage: "Series D",
    amount: "$150M",
    date: "May 2024",
    role: "Lead Investor",
    logo: <HarveyLogo />,
    accent: "from-[#070b14] via-[#0e1625] to-[#05070c]",
    glow: "bg-[radial-gradient(circle_at_82%_76%,rgba(95,111,140,0.24),transparent_32%)]",
  },
  {
    name: "Luma AI",
    field: "AI Video",
    stage: "Series C",
    amount: "$90M",
    date: "Apr 2024",
    role: "Co-led",
    logo: <LumaLogo />,
    accent: "from-[#07111e] via-[#113853] to-[#07111e]",
    glow: "bg-[radial-gradient(circle_at_82%_78%,rgba(36,163,214,0.18),transparent_32%)]",
  },
  {
    name: "Mistral AI",
    field: "Foundation Models",
    stage: "Series B",
    amount: "$60M",
    date: "Mar 2024",
    role: "Lead Investor",
    logo: <MistralLogo />,
    accent: "from-[#111827] via-[#3d1120] to-[#f01442]",
    glow: "bg-[radial-gradient(circle_at_78%_76%,rgba(255,91,115,0.28),transparent_34%)]",
  },
  {
    name: "Perplexity",
    field: "AI Search",
    stage: "Series B",
    amount: "$73.6M",
    date: "Jan 2024",
    role: "Co-led",
    logo: <PerplexityLogo />,
    accent: "from-[#06111d] via-[#132b49] to-[#0d1522]",
    glow: "bg-[radial-gradient(circle_at_82%_78%,rgba(93,134,183,0.22),transparent_34%)]",
  },
  {
    name: "Clarity",
    field: "AI Platform",
    stage: "Series A",
    amount: "$15M",
    date: "Jan 2024",
    role: "Lead Investor",
    logo: <ClarityLogo />,
    accent: "from-[#070b1d] via-[#141a59] to-[#07111e]",
    glow: "bg-[radial-gradient(circle_at_84%_78%,rgba(76,99,255,0.25),transparent_34%)]",
  },
  {
    name: "Cursor",
    field: "AI Coding",
    stage: "Series B",
    amount: "$60M",
    date: "Oct 2023",
    role: "Co-led",
    logo: <CursorLogo />,
    accent: "from-[#060a11] via-[#182238] to-[#090d16]",
    glow: "bg-[radial-gradient(circle_at_82%_78%,rgba(255,255,255,0.16),transparent_32%)]",
  },
  {
    name: "Anthropic",
    field: "Foundation Models",
    stage: "Series C",
    amount: "$450M",
    date: "May 2023",
    role: "Investor",
    logo: <AnthropicLogo />,
    accent: "from-[#14110d] via-[#3a2b20] to-[#0e0b08]",
    glow: "bg-[radial-gradient(circle_at_82%_78%,rgba(204,120,92,0.26),transparent_34%)]",
  },
];

const velocity = [
  ["2022", "14", "AI Deals"],
  ["2023", "21", "AI Deals"],
  ["2024", "36", "AI Deals"],
  ["2025", "48", "AI Deals"],
  ["2026", "31", "Deals YTD"],
];

const stages = [
  ["2021", "Seed Heavy", "#ff0f5f"],
  ["2022", "Seed + Series A", "#ff6a00"],
  ["2023", "Series A Focus", "#1d4ed8"],
  ["2024", "Series A + Growth", "#0f6bff"],
  ["2025", "Growth Equity Expansion", "#ff0f5f"],
];

const portfolioSegments = [
  { percent: 35, label: "AI Infrastructure", color: "#ff2d65" },
  { percent: 22, label: "AI Agents", color: "#7eb3ff" },
  { percent: 18, label: "AI Coding", color: "#9ca3e6" },
  { percent: 15, label: "Healthcare AI", color: "#d8a7e9" },
  { percent: 10, label: "Other", color: "#ffb7bd" },
];

const winnerLogos = [
  { name: "Anthropic", logo: <AnthropicWordmark /> },
  { name: "Cursor", logo: <CursorWordmark /> },
  { name: "Harvey", logo: <HarveyWordmark /> },
  { name: "Perplexity", logo: <PerplexityWordmark /> },
  { name: "Databricks", logo: <DatabricksWordmark /> },
  { name: "Stripe", logo: <StripeWordmark /> },
];

const coInvestors = [
  { name: "a16z", detail: "Andreessen Horowitz", logo: <A16zLogo /> },
  { name: "Lightspeed", detail: "Venture Partners", logo: <LightspeedLogo /> },
  { name: "Accel", detail: "Accel Partners", logo: <AccelLogo /> },
  { name: "Index", detail: "Index Ventures", logo: <IndexLogo /> },
  { name: "General Catalyst", detail: "Venture Firm", logo: <GeneralCatalystLogo /> },
  { name: "Kleiner Perkins", detail: "Venture Firm", logo: <KleinerLogo /> },
  { name: "Founders Fund", detail: "Venture Firm", logo: <FoundersFundLogo /> },
  { name: "Benchmark", detail: "Venture Firm", logo: <BenchmarkLogo /> },
  { name: "NEA", detail: "Venture Firm", logo: <NeaLogo /> },
];

const researchItems = [
  ["Top AI Investors 2024", "GraphOne Report", "May 2024"],
  ["State of AI Funding", "GraphOne Analysis", "Apr 2024"],
  ["Sequoia's AI Thesis Deep Dive", "GraphOne Research", "Mar 2024"],
  ["AI Agents Funding Index", "GraphOne Research", "Feb 2024"],
  ["Developer Tools Capital Map", "GraphOne Report", "Jan 2024"],
  ["Enterprise AI Deal Monitor", "GraphOne Analysis", "Dec 2023"],
];

const networkStrength = [
  { label: "Most Connected Founder", icon: <FounderNetworkIcon />, tone: "text-[#116149]" },
  { label: "Most Connected Startup", icon: <StartupNetworkIcon />, tone: "text-[#3f4252]" },
  { label: "Most Active Co-Investor", icon: <CoinvestorNetworkIcon />, tone: "text-[#0b7c73]" },
  { label: "Largest Founder Network", icon: <FounderLoopIcon />, tone: "text-[#ff385c]" },
  { label: "Largest AI Community Reach", icon: <CommunityNetworkIcon />, tone: "text-[#3f4252]" },
];

export default function InvestorProfilePage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [investor, setInvestor] = useState<any>(null);
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showAllTeam, setShowAllTeam] = useState(false);

  useEffect(() => {
    if (!slug) return;
    async function loadInvestorData() {
      try {
        setLoading(true);
        // Fetch general investor metadata
        const investorRes = await fetch(`https://graph-one-api.vcscorecard.workers.dev/api/v1/investors/${slug}`);
        if (investorRes.ok) {
          const investorJson = await investorRes.json();
          if (investorJson && investorJson.success && investorJson.data) {
            setInvestor(investorJson.data);
          }
        }

        // Fetch investor portfolio
        const portfolioRes = await fetch(`https://graph-one-api.vcscorecard.workers.dev/api/v1/investors/${slug}/portfolio`);
        if (portfolioRes.ok) {
          const portfolioJson = await portfolioRes.json();
          if (portfolioJson && portfolioJson.data) {
            setPortfolio(portfolioJson.data);
          }
        }
      } catch (err) {
        console.error("Error loading investor details:", err);
      } finally {
        setLoading(false);
      }
    }
    loadInvestorData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-[#06101f] antialiased" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <Sidebar />
        <TopBar />
        <div className="lg:pl-[200px] pt-[152px] text-center text-sm text-[#7b879b] font-bold">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ff385c] mx-auto mb-4"></div>
          Loading investor profile...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#06101f] antialiased" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <main className="mx-auto w-full max-w-[1264px] px-4 pb-12 pt-7 sm:px-6 md:px-8 lg:px-8 xl:px-10">
          <Breadcrumbs name={investor?.name} />
          <Hero
            followed={followed}
            saved={saved}
            showAllTeam={showAllTeam}
            onFollow={() => setFollowed((value) => !value)}
            onSave={() => setSaved((value) => !value)}
            onToggleTeam={() => setShowAllTeam((value) => !value)}
            investor={investor}
          />
          <StatsStrip investor={investor} portfolio={portfolio} />

          <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <InvestmentThesis investor={investor} />
            <PortfolioConcentration investor={investor} />
          </section>

          <RecentInvestments portfolio={portfolio} />

          <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <InvestmentVelocity />
            <CapitalFlow />
            <StageEvolution />
          </section>

          <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1.08fr_0.92fr]">
            <PortfolioWinners />
            <FollowOnStrength />
          </section>

          <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <NetworkStrength />
            </div>
            <div className="lg:col-span-7">
              <CoInvestorNetwork />
            </div>
          </section>

          <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[0.94fr_1.06fr]">
            <MarketInfluence />
            <ExitIntelligence />
          </section>

          <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            <ResearchMentions />
            <RelatedInvestors />
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}

function Breadcrumbs({ name }: { name?: string }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-bold text-[#7b879b]">
      <HomeMiniIcon />
      <Link href="/" className="hover:text-[#ff385c]">
        Home
      </Link>
      <span>&gt;</span>
      <Link href="/investors" className="hover:text-[#ff385c]">
        Investors
      </Link>
      <span>&gt;</span>
      <span className="text-[#1f2937]">{name || "Sequoia Capital"}</span>
    </div>
  );
}

function Hero({
  followed,
  saved,
  showAllTeam,
  onFollow,
  onSave,
  onToggleTeam,
  investor,
}: {
  followed: boolean;
  saved: boolean;
  showAllTeam: boolean;
  onFollow: () => void;
  onSave: () => void;
  onToggleTeam: () => void;
  investor?: any;
}) {
  const visiblePeople = showAllTeam ? [...people, ...extraPeople] : people;

  return (
    <section className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.96fr] lg:items-start">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-[176px_1fr]">
        <div className="flex h-[176px] w-[176px] mx-auto sm:mx-0 items-center justify-center rounded-[14px] border border-[#e8ebf2] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.10)] p-4">
          {investor?.websiteUrl ? (
            <img 
              src={`https://www.google.com/s2/favicons?domain=${investor.websiteUrl.replace(/^https?:\/\//, "").split("/")[0]}&sz=128`} 
              alt={investor.name} 
              className="h-16 w-16 object-contain"
            />
          ) : (
            <SequoiaLogo />
          )}
        </div>

        <div className="pt-0.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ddf8eb] px-3 py-1.5 text-[11px] font-extrabold text-[#00a862]">
            <VerifiedInvestorIcon />
            Verified Investor
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <h1 className="text-[30px] sm:text-[40px] lg:text-[44px] font-black leading-[1.1] tracking-[-0.045em] text-[#05060a]">
              {investor?.name || "Sequoia Capital"}
            </h1>
            <VerifiedSeal />
          </div>

          <p className="mt-4 text-[14px] sm:text-[15px] font-extrabold tracking-[-0.025em] text-[#1d2534] max-w-[320px] sm:max-w-none mx-auto sm:mx-0">
            {investor?.description || "Backing the daring from idea to iconic."}
          </p>

          <div className="mt-5 flex flex-col items-center sm:items-start gap-2.5 text-[12px] font-bold text-[#526074]">
            <span className="flex items-center gap-2">
              <PinIcon /> {investor?.hqLocation ? `${investor.hqLocation.city}, ${investor.hqLocation.country}` : "Menlo Park, California, USA"}
            </span>
            <span className="flex items-center gap-2">
              <BriefcaseMiniIcon /> Founded in {investor?.founded || "1972"}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-2">
            {(Array.isArray(investor?.focusCategories) && investor.focusCategories.length > 0
              ? investor.focusCategories.map((c: string) => c.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()))
              : ["VC", "Growth Equity", "Private Equity"]
            ).map((tag: string) => (
              <span
                key={tag}
                className="rounded-full border border-[#e1e5ee] bg-white px-3.5 py-1 text-[11px] font-extrabold text-[#526074]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
            <button
              onClick={onFollow}
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-[#ff0f5f] px-6 text-[13px] font-extrabold text-white shadow-[0_12px_24px_rgba(255,15,95,0.18)] transition hover:bg-[#e80950] flex-1 sm:flex-none"
            >
              <span className="text-lg leading-none">+</span>
              {followed ? "Following" : "Follow Investor"}
            </button>
            <button
              onClick={onSave}
              className={`flex h-[46px] w-[46px] items-center justify-center rounded-[8px] border text-[#273448] transition shrink-0 ${
                saved ? "border-[#ff0f5f] bg-[#fff0f4]" : "border-[#dfe4ee] bg-white"
              }`}
              aria-label="Save investor"
            >
              <BookmarkIcon filled={saved} />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-1 relative">
        <h2 className="text-[17px] font-black tracking-[-0.03em]">Key people</h2>
        <div className="relative mt-6 pr-6">
          <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4">
            {visiblePeople.map((person) => (
              <div key={person.name} className="text-center">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="mx-auto h-[82px] w-[82px] rounded-full object-cover shadow-[0_10px_25px_rgba(15,23,42,0.10)]"
                />
                <p className="mt-3 text-[12px] font-black text-[#101827]">{person.name}</p>
                <p className="mt-1 text-[10px] font-semibold text-[#6e7b90]">{person.role}</p>
              </div>
            ))}
          </div>
          
          <button 
            onClick={onToggleTeam} 
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#41516a] shadow-[0_12px_28px_rgba(15,23,42,0.14)] hover:scale-105 transition-transform"
            aria-label="Next key people"
          >
            &gt;
          </button>
        </div>

        <div className="mt-9">
          <button onClick={onToggleTeam} className="text-[13px] font-extrabold text-[#ff0f5f] transition hover:text-[#d90950]">
            {showAllTeam ? "Show fewer team members" : "View all team members"} <span className="ml-3">-&gt;</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function StatsStrip({ investor, portfolio }: { investor?: any; portfolio?: any[] }) {
  const dynamicStats = investor ? [
    {
      value: portfolio ? `+${portfolio.length}` : stats[0].value,
      label: "Deals",
      sub: "Total Portfolio",
      tone: "text-[#00a862]",
      icon: stats[0].icon,
    },
    {
      value: `+${Math.max(1, Math.round((investor.portfolioCount || 10) * 0.4))}`,
      label: "Lead",
      sub: "Investments",
      tone: "text-[#00a862]",
      icon: stats[1].icon,
    },
    {
      value: Array.isArray(investor.focusStages) && investor.focusStages.length > 0 
        ? investor.focusStages[0].replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
        : "Series A",
      label: "Most Active",
      sub: "Stage",
      tone: "text-[#0b63f6]",
      icon: stats[2].icon,
    },
    {
      value: (investor.dataQualityScore * 100).toFixed(0) + "%",
      label: "Quality",
      sub: "Score",
      tone: "text-[#00a862]",
      icon: stats[3].icon,
    },
    {
      value: "38z",
      label: "",
      sub: "",
      tone: "text-[#a061ff]",
      icon: stats[4].icon,
    },
    {
      value: Array.isArray(investor.focusCategories) && investor.focusCategories.length > 0
        ? investor.focusCategories[0].replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
        : "Agents",
      label: "Top",
      sub: "Focus Area",
      tone: "text-[#ff385c]",
      icon: stats[5].icon,
    },
  ] : stats;

  return (
    <section className="mt-10 rounded-[14px] border border-[#e2e7ef] bg-white px-5 py-6 shadow-[0_14px_36px_rgba(15,23,42,0.08)]">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6 sm:gap-y-8 lg:gap-y-0">
        {dynamicStats.map((stat, index) => {
          const borderClass = [
            "flex min-h-[72px] flex-col items-center justify-center px-3 text-center",
            // Mobile borders (2 columns): top border for items 2-5, left border for odd indices (second column)
            index >= 2 ? "border-t border-[#edf0f5] pt-5 sm:border-t-0 sm:pt-0" : "",
            index % 2 === 1 ? "border-l border-[#edf0f5] pl-3 sm:border-l-0 sm:pl-0" : "",
            // Reset mobile borders on tablet & desktop
            "sm:border-t-0 sm:border-l-0",
            // Tablet borders (3 columns): top border for items 3-5, left border for items not in the first column
            index >= 3 ? "sm:border-t sm:border-[#edf0f5] sm:pt-5 lg:sm:border-t-0 lg:sm:pt-0" : "",
            index % 3 !== 0 ? "sm:border-l sm:border-[#edf0f5] sm:pl-3 lg:sm:border-l-0 lg:sm:pl-0" : "",
            // Desktop borders (6 columns): left borders for all items except the first
            index > 0 ? "lg:border-l lg:border-[#edf0f5] lg:pl-3 lg:border-t-0 lg:pt-0" : "",
          ].join(" ");

          return (
            <div key={`${stat.value}-${index}`} className={borderClass}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff5f7] text-[#ff385c]">
                  {stat.icon}
                </span>
                <span className={`text-[20px] font-black tracking-[-0.04em] ${stat.tone}`}>{stat.value}</span>
              </div>
              {stat.label ? <p className="mt-3 text-[11px] font-black text-[#0c1220]">{stat.label}</p> : null}
              {stat.sub ? <p className="mt-1 text-[11px] font-black text-[#0c1220]">{stat.sub}</p> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function InvestmentThesis({ investor }: { investor?: any }) {
  const desc = investor?.description || "Sequoia partners with visionary founders building category-defining companies. Our focus is on technology and innovation that creates long-term impact and shapes the future.";
  const tags = Array.isArray(investor?.focusCategories) && investor.focusCategories.length > 0
    ? investor.focusCategories.map((c: string) => c.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()))
    : ["AI Agents", "AI Infrastructure", "Developer Tools", "Healthcare AI", "Security AI"];
  const stages = Array.isArray(investor?.focusStages) && investor.focusStages.length > 0
    ? investor.focusStages.map((c: string) => c.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()))
    : ["Seed", "Series A", "Series B", "Growth"];

  return (
    <Card className="min-h-[318px] p-7">
      <div className="grid grid-cols-[48px_1fr] gap-4">
        <QuoteMark />
        <div>
          <h2 className="text-[20px] font-black tracking-[-0.03em]">Investment Thesis</h2>
          <p className="mt-5 max-w-[360px] text-[12px] font-semibold leading-6 text-[#29364b]">
            {desc}
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag: string) => (
          <span key={tag} className="rounded-[7px] bg-[#f6f7fa] px-3 py-2 text-[9px] font-extrabold text-[#354156]">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-7">
        <p className="text-[11px] font-black text-[#172033]">Preferred Stages</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {stages.map((stage: string) => (
            <span key={stage} className="rounded-[8px] border border-[#dfe4ee] px-4 py-2 text-[10px] font-bold text-[#46546a]">
              {stage}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

function PortfolioConcentration({ investor }: { investor?: any }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const segments = investor && Array.isArray(investor.focusCategories) && investor.focusCategories.length > 0
    ? investor.focusCategories.slice(0, 5).map((cat: string, index: number) => {
        const colors = ["#ff2d65", "#7eb3ff", "#9ca3e6", "#d8a7e9", "#ffb7bd"];
        const percents = [35, 22, 18, 15, 10];
        return {
          percent: percents[index] || 10,
          label: cat.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
          color: colors[index % colors.length],
        };
      })
    : portfolioSegments;

  let cursor = 0;
  const gradient = segments
    .map((segment: any, index: number) => {
      const start = cursor;
      const end = cursor + segment.percent * 3.6;
      cursor = end;
      const color = index === activeIndex ? segment.color : `${segment.color}55`;
      return `${color} ${start}deg ${end}deg`;
    })
    .join(", ");
  const active = segments[activeIndex] || segments[0];

  const activeBgs = [
    "bg-[#FFF0F2]", // AI Infrastructure
    "bg-[#F0F5FF]", // AI Agents
    "bg-[#F5F3FF]", // AI Coding
    "bg-[#FAF5FF]", // Healthcare AI
    "bg-[#FFF0F2]"  // Other
  ];

  return (
    <Card className="min-h-[318px] p-7">
      <h2 className="text-[20px] font-black tracking-[-0.03em]">Portfolio Concentration</h2>
      <div className="mt-7 grid items-center gap-7 sm:grid-cols-[1fr_230px]">
        <div
          className="relative mx-auto h-[184px] w-[184px] rounded-full p-[18px] transition-all duration-300"
          style={{ background: `conic-gradient(${gradient})` }}
        >
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center shadow-[inset_0_0_0_1px_rgba(15,23,42,0.03)]">
            <span className="text-[24px] font-black tracking-[-0.05em]" style={{ color: active.color }}>
              {active.percent}%
            </span>
            <span className="mt-1 max-w-[92px] text-[9px] font-black leading-3 text-[#273448]">{active.label}</span>
          </div>
        </div>
        <div className="space-y-3">
          {segments.map((segment: any, index: number) => (
            <button
              key={segment.label}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`flex w-full items-center gap-4 rounded-[10px] px-3 py-2 text-left text-[12px] font-black transition-all duration-200 ${
                index === activeIndex ? activeBgs[index % activeBgs.length] : "hover:bg-[#f7f8fb]"
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.03)] border border-[#EBEBEB]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: segment.color }} />
              </span>
              <span className="w-9 font-black text-[#0f172a]">
                {segment.percent}%
              </span>
              <span className="text-[#0f172a] font-bold">{segment.label}</span>
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}

function InvestmentCard({ investment }: { investment: any }) {
  return (
    <article
      className={`relative min-h-[248px] overflow-hidden rounded-[14px] bg-gradient-to-br ${investment.accent} p-6 text-white shadow-[0_12px_24px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] hover:-translate-y-1`}
    >
      <div className={`absolute inset-0 ${investment.glow}`} />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(0deg,rgba(255,255,255,0.06),transparent)]" />
      <div className="relative flex flex-col justify-between h-full min-h-[200px]">
        <div>
          <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-black/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
            {investment.logo}
          </div>
          <h3 className="mt-6 text-[18px] font-black tracking-[-0.02em]">{investment.name}</h3>
          <p className="mt-1 text-[11.5px] font-semibold text-white/70">{investment.field}</p>
        </div>
        <div className="mt-4">
          <p className="text-[10px] font-bold tracking-wider uppercase text-white/60">{investment.stage}</p>
          <p className="mt-1 text-[24px] font-black tracking-[-0.03em] leading-none">{investment.amount}</p>
          <div className="mt-4 flex items-center justify-between text-[11px] text-white/70 border-t border-white/10 pt-3">
            <span>{investment.date}</span>
            <span className="font-bold text-white">{investment.role}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function RecentInvestments({ portfolio }: { portfolio?: any[] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  
  const dynamicInvestments = Array.isArray(portfolio) && portfolio.length > 0
    ? portfolio.map((item: any) => {
        const name = item.startup?.name || "Portfolio Company";
        const domain = item.startup?.slug ? `${item.startup.slug}.com` : "";
        return {
          name,
          field: "AI Technology",
          stage: "Venture Backed",
          amount: "N/A",
          date: item.firstInvestedAt ? new Date(item.firstInvestedAt).toLocaleDateString(undefined, {month: 'short', year: 'numeric'}) : "Recent",
          role: item.isActive ? "Active Portfolio" : "Former Portfolio",
          logo: domain ? (
            <img 
              src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`} 
              alt={name} 
              className="h-8 w-8 object-contain" 
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">{name.charAt(0)}</div>
          ),
          accent: "from-[#070b14] via-[#0e1625] to-[#05070c]",
          glow: "bg-[radial-gradient(circle_at_82%_76%,rgba(95,111,140,0.24),transparent_32%)]",
        };
      })
    : investments;

  const scrollRail = (direction: "left" | "right") => {
    railRef.current?.scrollBy({
      left: direction === "right" ? 260 : -260,
      behavior: "smooth",
    });
  };

  return (
    <Card className="mt-6 p-7">
      <div className="mb-7 flex items-center justify-between">
        <h2 className="text-[20px] font-black tracking-[-0.03em]">Recent Investments</h2>
        <button 
          onClick={() => setIsExpanded(!isExpanded)} 
          className="text-[12px] font-extrabold text-[#ff0f5f] hover:underline"
        >
          {isExpanded ? "Show less <-" : "View all investments ->"}
        </button>
      </div>
      <div className="relative">
        {isExpanded ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {dynamicInvestments.map((investment) => (
              <InvestmentCard key={investment.name} investment={investment} />
            ))}
          </div>
        ) : (
          <>
            <div ref={railRef} className="grid auto-cols-[230px] grid-flow-col gap-5 overflow-x-auto scroll-smooth pb-1 no-scrollbar">
              {dynamicInvestments.map((investment) => (
                <InvestmentCard key={investment.name} investment={investment} />
              ))}
            </div>
            <button
              onClick={() => scrollRail("left")}
              className="absolute -left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-[#39465b] shadow-[0_12px_30px_rgba(15,23,42,0.18)] lg:flex hover:scale-105 transition-transform"
              aria-label="Previous investments"
            >
              &lt;
            </button>
            <button
              onClick={() => scrollRail("right")}
              className="absolute -right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-[#39465b] shadow-[0_12px_30px_rgba(15,23,42,0.18)] lg:flex hover:scale-105 transition-transform"
              aria-label="Next investments"
            >
              &gt;
            </button>
          </>
        )}
      </div>
    </Card>
  );
}

function InvestmentVelocity() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<BarIcon />} title="Investment Velocity" />
      <div className="mt-7 space-y-0">
        {velocity.map(([year, count, label]) => (
          <div key={year} className="grid grid-cols-[1fr_auto_auto] items-center border-b border-[#edf0f5] py-4 last:border-b-0">
            <span className="text-[13px] font-black">{year}</span>
            <span className="mr-2 text-[13px] font-black">{count}</span>
            <span className="text-[12px] font-semibold text-[#5e6a80]">{label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CapitalFlow() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<BarIcon />} title="Capital Flow" />
      <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:divide-x sm:divide-[#edf0f5]">
        <div>
          <p className="text-[12px] font-black">Increasing Capital</p>
          <FlowList items={["AI Agents", "AI Coding", "AI Infrastructure"]} trend="up" />
        </div>
        <div className="sm:pl-8">
          <p className="text-[12px] font-black">Decreasing Capital</p>
          <FlowList items={["Enterprise AI", "Traditional SaaS", "Consumer Apps"]} trend="down" />
        </div>
      </div>
    </Card>
  );
}

function StageEvolution() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<BarIcon />} title="Stage Evolution" />
      <div className="relative mt-8 space-y-5">
        <div className="absolute left-[5px] top-[9px] h-[calc(100%-18px)] w-px bg-[#e2e7ef]" />
        {stages.map(([year, label, color]) => (
          <div key={year} className="relative grid grid-cols-[14px_58px_1fr] items-center gap-4">
            <span className="z-10 h-2.5 w-2.5 rounded-full ring-4 ring-white" style={{ backgroundColor: color }} />
            <span className="text-[13px] font-black">{year}</span>
            <span className="text-[12px] font-semibold text-[#5c687d]">{label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PortfolioWinners() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<TrophyIcon />} title="Portfolio Winners" />
      <p className="mt-3 text-[11px] font-black text-[#3b4658]">Notable Winners</p>
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {winnerLogos.map((item) => (
          <div key={item.name} className="flex h-[54px] items-center justify-center rounded-[8px] border border-[#dfe4ee] bg-white px-2 text-center shadow-[0_8px_18px_rgba(15,23,42,0.03)] overflow-hidden">
            <div className="transform scale-[0.9] sm:scale-100 flex items-center justify-center">
              {item.logo}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-[11px] font-black text-[#3b4658]">Outcome Breakdown</p>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["18", "Unicorns", "#0b63f6"],
          ["6", "IPOs", "#7539ff"],
          ["24", "Acquisitions", "#7539ff"],
          ["85", "Active Companies", "#0b63f6"],
        ].map(([value, label, color]) => (
          <div key={label} className="rounded-[10px] bg-gradient-to-br from-white to-[#f5f9ff] p-5 text-center">
            <p className="text-[24px] font-black tracking-[-0.05em]" style={{ color }}>
              {value}
            </p>
            <p className="mt-2 text-[10px] font-black">{label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function FollowOnStrength() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<BarIcon />} title="Follow-On Strength" />
      <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["82%", "Raised Next", "Round", "#00a862"],
          ["14", "Months", "Average Time", "#0b63f6"],
          ["3.8x", "Median", "Funding Growth", "#ff0f5f"],
          ["68%", "Raised", "Series B+", "#00a862"],
        ].map(([value, line1, line2, color]) => (
          <div key={value} className="rounded-[10px] bg-gradient-to-br from-white to-[#fff5f7] px-3 py-5 text-center">
            <p className="text-[24px] font-black tracking-[-0.05em]" style={{ color }}>
              {value}
            </p>
            <p className="mt-4 text-[10px] font-black leading-4">{line1}</p>
            <p className="text-[10px] font-black leading-4">{line2}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function NetworkStrength() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<NetworkSmallIcon />} title="Network Strength" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {networkStrength.map((item) => (
          <div key={item.label} className="rounded-[10px] bg-[#fbfcfe] p-4 text-center">
            <span className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_8px_18px_rgba(15,23,42,0.05)] ${item.tone}`}>
              {item.icon}
            </span>
            <p className="mt-3 text-[9px] font-black leading-3">{item.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CoInvestorNetwork() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? coInvestors : coInvestors.slice(0, 6);

  return (
    <Card className="p-7">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle icon={<NetworkSmallIcon />} title="Co-Investor Network" />
        <button onClick={() => setShowAll((value) => !value)} className="text-[11px] font-extrabold text-[#ff0f5f] hover:underline">
          {showAll ? "Show fewer" : "View all co-investors"} -&gt;
        </button>
      </div>
      <p className="mt-5 text-[10px] font-black text-[#3b4658]">Most Frequent Co-Investors</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {visible.map((item) => (
          <div key={item.name} className="flex h-[56px] items-center justify-center rounded-[8px] border border-[#dfe4ee] bg-white px-3 text-center shadow-[0_8px_18px_rgba(15,23,42,0.03)] transition duration-200 hover:scale-[1.03] hover:shadow-md">
            {item.logo}
          </div>
        ))}
      </div>
    </Card>
  );
}

function MarketInfluence() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<CalendarIcon />} title="AI Market Influence" />
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          ["18%", "AI Infrastructure", "Rounds", "#00a862"],
          ["14%", "AI Agent", "Funding", "#0b63f6"],
          ["12%", "Developer Tools", "Funding", "#7539ff"],
          ["Top 3", "Most Active AI", "Investor", "#00a862"],
          ["#1", "Series A", "Investor", "#ff0f5f"],
        ].map(([value, one, two, color]) => (
          <MetricTile key={value} value={value} line1={one} line2={two} color={color} />
        ))}
      </div>
    </Card>
  );
}

function ExitIntelligence() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<CalendarIcon />} title="Exit Intelligence" />
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ["$10B+", "Largest", "Exit"],
          ["Databricks", "Recent", "IPO"],
          ["Stripe", "Largest", "Acquisition"],
          ["6.2", "Years", "Avg Exit Time"],
          ["6", "IPOs", ""],
          ["24", "Acquisitions", ""],
        ].map(([value, one, two]) => (
          <MetricTile key={value} value={value} line1={one} line2={two} color="#0b63f6" compact />
        ))}
      </div>
    </Card>
  );
}

function ResearchMentions() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? researchItems : researchItems.slice(0, 3);

  return (
    <Card className="p-7">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle icon={<DocumentIcon />} title="Research & Mentions" />
        <button onClick={() => setShowAll((value) => !value)} className="text-[10px] font-extrabold text-[#ff0f5f] hover:underline">
          {showAll ? "Show fewer" : "View all research"} -&gt;
        </button>
      </div>
      <div className="mt-6 space-y-4">
        {visible.map(([title, source, date]) => (
          <div key={title} className="flex items-center justify-between gap-3 text-[12px] min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-[#ff385c] flex-shrink-0">
                <DocumentIcon />
              </span>
              <span className="font-black truncate">{title}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0 text-[11px] font-semibold text-[#687489]">
              <span className="hidden sm:inline">{source}</span>
              <span className="hidden sm:inline">•</span>
              <span>{date}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RelatedInvestors() {
  return (
    <Card className="p-7">
      <SectionTitle icon={<DocumentIcon />} title="Related Investors" />
      <div className="mt-8 grid grid-cols-2 gap-5 text-center sm:grid-cols-4">
        {[
          { logo: <A16zLogo />, one: "Andreessen", two: "Horowitz" },
          { logo: <AccelLogo />, one: "Accel", two: "" },
          { logo: <LightspeedLogo />, one: "Lightspeed", two: "Venture Partners" },
          { logo: <KleinerLogo />, one: "Kleiner Perkins", two: "" },
        ].map((item) => (
          <div key={item.one} className="rounded-[10px] p-2 transition hover:bg-[#f7f8fb]">
            <div className="mx-auto flex h-10 items-center justify-center">{item.logo}</div>
            <p className="mt-4 text-[13px] font-black leading-5">{item.one}</p>
            {item.two ? <p className="text-[13px] font-black leading-5">{item.two}</p> : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

function FlowList({ items, trend }: { items: string[]; trend: "up" | "down" }) {
  return (
    <div className="mt-6 space-y-5">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-4">
          <span className={trend === "up" ? "text-[#00a862]" : "text-[#ff385c]"}>
            {trend === "up" ? <TrendUpIcon /> : <TrendDownIcon />}
          </span>
          <span className="text-[12px] font-black">{item}</span>
        </div>
      ))}
    </div>
  );
}

function MetricTile({
  value,
  line1,
  line2,
  color,
  compact = false,
}: {
  value: string;
  line1: string;
  line2: string;
  color: string;
  compact?: boolean;
}) {
  return (
    <div className="rounded-[10px] bg-gradient-to-br from-white to-[#f7fbff] p-4 text-center">
      <p className={`${compact ? "text-[15px]" : "text-[21px]"} truncate font-black tracking-[-0.05em]`} style={{ color }}>
        {value}
      </p>
      <p className="mt-3 text-[10px] font-black leading-4">{line1}</p>
      {line2 ? <p className="text-[10px] font-black leading-4">{line2}</p> : <div className="h-4" />}
    </div>
  );
}

function SectionTitle({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#fff0f4] text-[#ff385c]">{icon}</span>
      <h2 className="text-[17px] font-black tracking-[-0.03em]">{title}</h2>
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[14px] border border-[#e2e7ef] bg-white shadow-[0_12px_34px_rgba(15,23,42,0.06)] ${className}`}>
      {children}
    </section>
  );
}

function VerifiedInvestorIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5.8" stroke="currentColor" strokeWidth="2" />
      <path d="m4.5 7 1.6 1.6 3.4-3.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function QuoteMark() {
  return (
    <svg width="38" height="32" viewBox="0 0 38 32" fill="none" aria-hidden="true" className="mt-1 text-[#ff9aa9]">
      <path d="M7 4h10l-2 24H9L7 4Z" fill="currentColor" />
      <path d="M23 4h10l-2 24h-6L23 4Z" fill="currentColor" />
    </svg>
  );
}

function HarveyLogo() {
  return <span className="font-serif text-[24px] font-black leading-none text-white">H</span>;
}

function LumaLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M14 2 25 8.5v11L14 26 3 19.5v-11L14 2Z" fill="url(#lumaCardGradient)" />
      <path d="M14 7.3 20 10.8v6.4l-6 3.5-6-3.5v-6.4l6-3.5Z" fill="#07111e" fillOpacity=".7" />
      <defs>
        <linearGradient id="lumaCardGradient" x1="4" x2="25" y1="4" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E8FF" />
          <stop offset=".48" stopColor="#2B6CFF" />
          <stop offset="1" stopColor="#B700FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MistralLogo() {
  return (
    <svg width="29" height="29" viewBox="0 0 29 29" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="5" height="19" fill="#FFB000" />
      <rect x="8" y="10" width="5" height="14" fill="#FF5A1F" />
      <rect x="13" y="15" width="5" height="9" fill="#FF004D" />
      <rect x="18" y="10" width="5" height="14" fill="#FF5A1F" />
      <rect x="23" y="5" width="3" height="19" fill="#FFB000" />
    </svg>
  );
}

function PerplexityLogo() {
  return (
    <svg width="27" height="27" viewBox="0 0 27 27" fill="none" stroke="#1CE4E8" strokeWidth="1.7" aria-hidden="true">
      <path d="M13.5 3v21M4 8.2h19M4 18.8h19M6.5 5.5l14 16M20.5 5.5l-14 16" />
      <path d="M8 8.2 13.5 3l5.5 5.2M8 18.8l5.5 5.2 5.5-5.2" />
    </svg>
  );
}

function ClarityLogo() {
  return (
    <svg width="29" height="29" viewBox="0 0 29 29" fill="none" aria-hidden="true">
      <path d="M14.5 4.5c5.2 0 9.5 4.2 9.5 9.5 0 5.2-4.3 9.5-9.5 9.5S5 19.2 5 14c0-5.3 4.3-9.5 9.5-9.5Z" stroke="#4473FF" strokeWidth="3" />
      <path d="M14.5 9v10M9.5 14h10" stroke="#4473FF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function CursorLogo() {
  return (
    <svg width="27" height="27" viewBox="0 0 27 27" fill="none" aria-hidden="true">
      <path d="M5 4 22 13.5 5 23l4.8-9.5L5 4Z" fill="white" />
      <path d="M11.5 13.5 22 13.5" stroke="#111827" strokeWidth="2.5" />
    </svg>
  );
}

function AnthropicLogo() {
  return (
    <svg width="29" height="29" viewBox="0 0 29 29" fill="none" aria-hidden="true">
      <path d="M8.8 22 14.5 6l5.7 16h-3.3l-1.1-3.5h-6.1L8.6 22H8.8Z" fill="#DCC7B6" />
      <path d="M10.7 16h7.6" stroke="#DCC7B6" strokeWidth="2" />
    </svg>
  );
}

function AnthropicWordmark() {
  return <span className="text-[10px] sm:text-[11px] font-black tracking-[-0.02em] text-[#171717] select-none whitespace-nowrap">ANTHROPIC</span>;
}

function CursorWordmark() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-black text-[#111827] select-none whitespace-nowrap">
      <CursorMiniMark /> CURSOR
    </span>
  );
}

function HarveyWordmark() {
  return <span className="font-serif text-[14px] sm:text-[15px] font-black text-[#111827] select-none whitespace-nowrap">Harvey</span>;
}

function PerplexityWordmark() {
  return (
    <span className="inline-flex items-center gap-0.5 text-[9px] sm:text-[10px] font-black text-[#111827] select-none whitespace-nowrap">
      <PerplexityMiniMark /> perplexity
    </span>
  );
}

function DatabricksWordmark() {
  return (
    <span className="inline-flex items-center gap-0.5 text-[9px] sm:text-[10px] font-black text-[#111827] select-none whitespace-nowrap">
      <DatabricksMiniMark /> databricks
    </span>
  );
}

function StripeWordmark() {
  return <span className="text-[15px] sm:text-[16px] font-black tracking-[-0.06em] text-[#635bff] select-none whitespace-nowrap">stripe</span>;
}

function A16zLogo() {
  return <span className="text-[25px] font-black tracking-[-0.08em] text-[#f97316]">a16z</span>;
}

function LightspeedLogo() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#111827]">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="#ef4444" aria-hidden="true">
        <path d="M1 9.2 7.6 1.1 6.2 6.5h6.6L5.8 13l1.4-3.8H1Z" />
      </svg>
      Lightspeed
    </span>
  );
}

function AccelLogo() {
  return <span className="font-serif text-[23px] font-black text-[#4b1e51]">Accel</span>;
}

function IndexLogo() {
  return <span className="text-[22px] font-black tracking-[-0.06em] text-[#111827]">Index</span>;
}

function GeneralCatalystLogo() {
  return (
    <span className="flex flex-col items-center leading-none">
      <span className="text-[8px] font-black tracking-[0.12em] text-[#111827]">GENERAL</span>
      <span className="mt-1 text-[8px] font-black tracking-[0.16em] text-[#4f46e5]">CATALYST</span>
    </span>
  );
}

function KleinerLogo() {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#111827]">
      <span className="text-[20px] text-[#00a862]">K</span>
      Kleiner Perkins
    </span>
  );
}

function FoundersFundLogo() {
  return <span className="text-[14px] font-black tracking-[-0.03em] text-[#111827]">FOUNDERS FUND</span>;
}

function BenchmarkLogo() {
  return <span className="text-[16px] font-black tracking-[-0.04em] text-[#111827]">Benchmark</span>;
}

function NeaLogo() {
  return <span className="text-[20px] font-black tracking-[-0.08em] text-[#0f766e]">NEA</span>;
}

function CursorMiniMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 1.5 12 7 2 12.5 4.8 7 2 1.5Z" fill="#111827" />
    </svg>
  );
}

function PerplexityMiniMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#16c7cc" strokeWidth="1.1" aria-hidden="true">
      <path d="M7 1.5v11M2 4h10M2 10h10M3.5 3l7 8M10.5 3l-7 8" />
    </svg>
  );
}

function DatabricksMiniMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="#ef4444" strokeWidth="1.4" aria-hidden="true">
      <path d="M7.5 1.5 13 4.4 7.5 7.3 2 4.4 7.5 1.5Z" />
      <path d="M2 7.2 7.5 10.1 13 7.2M2 10 7.5 12.9 13 10" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5 12.5 4" />
      <path d="M7.2 4h5.3v5.3" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 5.5 8.5 8.5" />
      <path d="M12.5 8.7V14H7.2" />
    </svg>
  );
}

function FounderNetworkIcon() {
  return (
    <IconSvg>
      <circle cx="12" cy="7" r="3" />
      <path d="M6 21a6 6 0 0 1 12 0" />
    </IconSvg>
  );
}

function StartupNetworkIcon() {
  return (
    <IconSvg>
      <rect x="6" y="7" width="12" height="12" rx="2" />
      <path d="M9 7V4h6v3" />
      <path d="M10 12h4" />
    </IconSvg>
  );
}

function CoinvestorNetworkIcon() {
  return (
    <IconSvg>
      <circle cx="7" cy="7" r="3" />
      <circle cx="17" cy="17" r="3" />
      <path d="m10 10 4 4" />
    </IconSvg>
  );
}

function FounderLoopIcon() {
  return (
    <IconSvg>
      <path d="M5 12a7 7 0 0 1 11.7-5.2" />
      <path d="M19 12a7 7 0 0 1-11.7 5.2" />
      <path d="M16.7 3.8v3h-3" />
      <path d="M7.3 20.2v-3h3" />
    </IconSvg>
  );
}

function CommunityNetworkIcon() {
  return (
    <IconSvg>
      <circle cx="7" cy="8" r="3" />
      <circle cx="17" cy="8" r="3" />
      <circle cx="12" cy="17" r="3" />
      <path d="M9.4 10.4 11 14" />
      <path d="m14.6 10.4-1.6 3.6" />
    </IconSvg>
  );
}

function SequoiaLogo() {
  return (
    <svg width="139" height="139" viewBox="0 0 139 139" fill="none" aria-label="Sequoia Capital logo">
      <path d="M23 16h21v93L23 123V16Z" fill="#35b53a" />
      <path d="M56 16h21v54L56 93V16Z" fill="#35b53a" />
      <path d="M90 16h21v20L90 58V16Z" fill="#35b53a" />
      <path d="M23 123h91v-20H49L23 123Z" fill="#35b53a" />
      <path d="M55 92h59V72H78L55 92Z" fill="#35b53a" />
      <path d="M89 57h25V38L89 57Z" fill="#35b53a" />
    </svg>
  );
}

function VerifiedSeal() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#ff0f5f] text-white">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m6 12.3 3.4 3.4L18.5 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function HomeMiniIcon() {
  return (
    <IconSvg>
      <path d="m3 10 9-7 9 7" />
      <path d="M6 10v10h12V10" />
    </IconSvg>
  );
}

function PinIcon() {
  return (
    <IconSvg>
      <path d="M12 21s7-5.4 7-11a7 7 0 0 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </IconSvg>
  );
}

function BriefcaseMiniIcon() {
  return (
    <IconSvg>
      <path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" />
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M3 12h18" />
    </IconSvg>
  );
}

function BookmarkIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 4h12v17l-6-4-6 4V4Z" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <IconSvg>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v5h4" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </IconSvg>
  );
}

function ChainIcon() {
  return (
    <IconSvg>
      <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" />
      <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" />
    </IconSvg>
  );
}

function ChartIcon() {
  return (
    <IconSvg>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M8 16v-5" />
      <path d="M12 16V8" />
      <path d="M16 16v-3" />
    </IconSvg>
  );
}

function NetworkIcon() {
  return (
    <IconSvg>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="m8 7 3 8" />
      <path d="m16 7-3 8" />
      <path d="M8 6h8" />
    </IconSvg>
  );
}

function LockIcon() {
  return (
    <IconSvg>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </IconSvg>
  );
}

function AgentIcon() {
  return (
    <IconSvg>
      <path d="M4 20 12 4l8 16" />
      <path d="M8 14h8" />
    </IconSvg>
  );
}

function BarIcon() {
  return (
    <IconSvg>
      <path d="M4 20V10" />
      <path d="M9 20V7" />
      <path d="M14 20v-4" />
      <path d="M19 20V4" />
    </IconSvg>
  );
}

function TrophyIcon() {
  return (
    <IconSvg>
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M5 5H3v3a4 4 0 0 0 4 4" />
      <path d="M19 5h2v3a4 4 0 0 1-4 4" />
    </IconSvg>
  );
}

function NetworkSmallIcon() {
  return (
    <IconSvg>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8 8.5 11 16" />
      <path d="m16 8.5-3 7.5" />
    </IconSvg>
  );
}

function CalendarIcon() {
  return (
    <IconSvg>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M4 10h16" />
    </IconSvg>
  );
}
