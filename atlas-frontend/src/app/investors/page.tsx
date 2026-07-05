"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesColumnIncreasing,
  CircleDollarSign,
  Code2,
  Cpu,
  Crosshair,
  GraduationCap,
  HeartPulse,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
  Workflow,
} from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";

const investorCards = [
  {
    name: "a16z",
    slug: "a16z",
    focus: "AI Infrastructure",
    detail: "AI Agents Developer Tools",
    gradient: "from-[#ff7a45] via-[#ff3f6d] to-[#ff2f73]",
  },
  {
    name: "SEQUOIA",
    slug: "sequoia-capital",
    focus: "AI Infra",
    detail: "Enterprise AI Global Scale",
    gradient: "from-[#11251b] via-[#0c1714] to-[#08110f]",
  },
  {
    name: "Lightspeed",
    slug: "lightspeed-venture-partners",
    focus: "Early Stage",
    detail: "AI/ML Enterprise",
    gradient: "from-[#15366f] via-[#0d58b8] to-[#142053]",
  },
  {
    name: "Khosla Ventures",
    slug: "khosla-ventures",
    focus: "Deep Tech",
    detail: "AI Frontier",
    gradient: "from-[#232323] via-[#111827] to-[#050505]",
  },
  {
    name: "Accel",
    slug: "accel",
    focus: "Early Stage",
    detail: "Consumer AI Enterprise",
    gradient: "from-[#ff6f7b] via-[#db2b87] to-[#673ab7]",
  },
  {
    name: "General Catalyst",
    slug: "general-catalyst",
    focus: "Seed to Growth",
    detail: "AI First Platform",
    gradient: "from-[#7250b5] via-[#512c89] to-[#2a174b]",
  },
];

const collections = [
  {
    title: "Investors Backing AI Agents",
    count: "129",
    className: "md:col-span-2",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Investors Backing Indian AI Startups",
    count: "96",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Top Seed Investors",
    count: "214",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Operator Angels",
    count: "178",
    image:
      "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "OpenAI Alumni Investors",
    count: "86",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Enterprise AI Investors",
    count: "64",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Developer Tool Specialists",
    count: "92",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Healthcare AI Investors",
    count: "58",
    image:
      "https://images.unsplash.com/photo-1581093458791-9d15482442f6?auto=format&fit=crop&w=700&q=80",
  },
];

const investorTypes = [
  { label: "Seed Investors", count: "1,246", icon: Sprout, tint: "from-emerald-50 to-white", color: "text-emerald-500" },
  { label: "Series A Investors", count: "896", icon: ArrowRight, tint: "from-violet-50 to-white", color: "text-violet-500" },
  { label: "Angel Investors", count: "2,734", icon: Users, tint: "from-purple-50 to-white", color: "text-purple-500" },
  { label: "Corporate Venture Funds", count: "612", icon: Building2, tint: "from-blue-50 to-white", color: "text-blue-500" },
  { label: "Late Stage Investors", count: "432", icon: ChartNoAxesColumnIncreasing, tint: "from-rose-50 to-white", color: "text-rose-500" },
  { label: "Family Offices", count: "218", icon: BriefcaseBusiness, tint: "from-amber-50 to-white", color: "text-amber-500" },
];

const activeInvestors = [
  { name: "a16z", count: "120", companies: ["OpenAI", "Cursor", "Perplexity", "Harvey", "Anysphere"] },
  { name: "SEQUOIA", count: "98", companies: ["Anthropic", "Glean", "Decagon", "Mercor", "Pika"] },
  { name: "Lightspeed", count: "86", companies: ["Mistral AI", "Cohere", "Gamma", "Rippling", "Browserbase"] },
  { name: "Accel", count: "72", companies: ["Krutrim", "Meesho", "Snyk", "Kloud", "Razorpay"] },
  { name: "Benchmark", count: "61", companies: ["LangChain", "Sierra", "Benchling", "Elastic", "Tailscale"] },
  { name: "Greylock", count: "58", companies: ["Adept", "Inflection", "Abnormal", "Snorkel", "Coda"] },
  { name: "Bessemer", count: "54", companies: ["Canva", "DeepL", "Mistral", "Abridge", "Writer"] },
  { name: "Index Ventures", count: "49", companies: ["Scale AI", "Hebbia", "Cohere", "Datadog", "Notion"] },
];

const winners = [
  { name: "OpenAI", backedBy: ["Microsoft", "Thrive Capital", "Khosla Ventures", "Founders Fund"] },
  { name: "Anthropic", backedBy: ["Google Ventures", "Spark Capital", "Menlo Ventures", "Lightspeed"] },
  { name: "Perplexity", backedBy: ["a16z", "Databricks Ventures", "NEA", "IVP"] },
  { name: "Cursor", backedBy: ["Thrive Capital", "a16z", "OpenAI Startup Fund", "Stripe"] },
  { name: "Mistral AI", backedBy: ["Lightspeed", "General Catalyst", "Nvidia", "Bessemer"] },
  { name: "Hugging Face", backedBy: ["Sequoia", "Salesforce Ventures", "Lux Capital", "Coatue"] },
];

const capitalThemes = [
  { label: "AI Agents", count: "274", icon: Sparkles, color: "text-rose-500", bg: "bg-rose-50" },
  { label: "AI Coding", count: "156", icon: Code2, color: "text-indigo-500", bg: "bg-indigo-50" },
  { label: "AI Infrastructure", count: "108", icon: Cpu, color: "text-sky-500", bg: "bg-sky-50" },
  { label: "Developer Tools", count: "145", icon: Workflow, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Robotics", count: "92", icon: Crosshair, color: "text-emerald-500", bg: "bg-emerald-50" },
  { label: "Healthcare AI", count: "107", icon: HeartPulse, color: "text-green-500", bg: "bg-green-50" },
  { label: "Defense AI", count: "118", icon: ShieldCheck, color: "text-pink-500", bg: "bg-pink-50" },
  { label: "Video AI", count: "81", icon: Network, color: "text-fuchsia-500", bg: "bg-fuchsia-50" },
];

const emergingInvestors = ["Theory", "Conviction", "Radical", "NFDG", "South Park Commons"];
const research = ["Top 100 AI Investors", "Who Leads Most Seed Rounds?", "The Rise of Operator Angels", "State of AI Venture Capital", "AI Capital Flows Report"];
const searchTags = ["AI Agents", "Seed Investors", "Series A", "VC Backers", "India", "OpenAI Portfolio"];

const aiFeatures = [
  { label: "AI Investor Match", value: "92%", detail: "Best-fit funds for your stage, category and geography", icon: Sparkles, tint: "from-rose-50 to-white", color: "text-[#ff2f65]" },
  { label: "Thesis Detection", value: "18.4k", detail: "Signals parsed from portfolios, memos and public activity", icon: Search, tint: "from-indigo-50 to-white", color: "text-indigo-500" },
  { label: "Warm Path Finder", value: "4,812", detail: "Founder, operator and co-investor introduction routes", icon: Network, tint: "from-sky-50 to-white", color: "text-sky-500" },
  { label: "Deal Velocity", value: "2.8x", detail: "Capital movement across fast-rising AI categories", icon: ChartNoAxesColumnIncreasing, tint: "from-emerald-50 to-white", color: "text-emerald-500" },
];

const aiMatches = [
  { investor: "a16z", score: "98", stage: "Seed - Series B", thesis: "Agent infrastructure, devtools, compute orchestration", check: "$2M - $35M", pace: "12 AI deals / qtr" },
  { investor: "Sequoia", score: "96", stage: "Seed - Growth", thesis: "Enterprise AI, applied models, global category leaders", check: "$1M - $80M", pace: "9 AI deals / qtr" },
  { investor: "Lightspeed", score: "94", stage: "Seed - Series C", thesis: "AI apps, enterprise workflow, frontier model tooling", check: "$750K - $50M", pace: "11 AI deals / qtr" },
  { investor: "General Catalyst", score: "91", stage: "Series A - Growth", thesis: "Healthcare AI, agentic services, resilience platforms", check: "$5M - $75M", pace: "8 AI deals / qtr" },
  { investor: "Khosla Ventures", score: "89", stage: "Seed - Series A", thesis: "Deep tech, model labs, climate and robotics AI", check: "$1M - $25M", pace: "7 AI deals / qtr" },
];

const signalCards = [
  { title: "Agent Infrastructure", delta: "+42%", note: "Rising co-investor density across seed and A rounds", color: "bg-rose-50 text-rose-500" },
  { title: "Healthcare AI", delta: "+31%", note: "More follow-on activity from platform funds", color: "bg-emerald-50 text-emerald-500" },
  { title: "AI Coding", delta: "+28%", note: "Developer workflow tools are moving from seed to growth", color: "bg-indigo-50 text-indigo-500" },
  { title: "Defense AI", delta: "+23%", note: "Specialist funds entering alongside generalist firms", color: "bg-sky-50 text-sky-500" },
];

const stageMatrix = [
  ["Pre-seed", "814", "AI agents", "Operator angels"],
  ["Seed", "1,246", "Devtools", "a16z, Conviction"],
  ["Series A", "896", "Enterprise AI", "Sequoia, Lightspeed"],
  ["Series B+", "432", "Model infra", "GC, Accel"],
];

const coInvestors = [
  { lead: "Sequoia", partners: ["a16z", "Lightspeed", "Greylock"], strength: "Very high" },
  { lead: "a16z", partners: ["Thrive", "Khosla", "Founders Fund"], strength: "High" },
  { lead: "Accel", partners: ["Bessemer", "Index", "Lightspeed"], strength: "Medium" },
  { lead: "General Catalyst", partners: ["Nvidia", "GV", "Coatue"], strength: "High" },
];

function SectionTitle({ number, title, action = true }: { number: string; title: string; action?: boolean }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <span className="text-sm font-black text-[#ff2f65]">{number}</span>
        <h2 className="text-lg font-extrabold tracking-tight text-[#11182a]">{title}</h2>
      </div>
      {action && (
        <button className="flex items-center gap-2 text-xs font-extrabold text-[#11182a] transition hover:text-[#ff2f65]">
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

function FloatingLogo({ className, name, subtitle }: { className: string; name: string; subtitle: string }) {
  return (
    <div className={`absolute rounded-2xl border border-slate-200/70 bg-white/90 px-7 py-5 shadow-[0_24px_70px_rgba(19,24,42,0.10)] backdrop-blur ${className}`}>
      <strong className="block text-2xl font-black tracking-tight text-[#11182a]">{name}</strong>
      <span className="text-xs font-bold text-slate-500">{subtitle}</span>
    </div>
  );
}

function InvestorFooter() {
  const platform = ["For founders", "For investors", "AI News", "AI Products", "AI Jobs"];
  const resources = ["Blog", "Research", "Reports", "API", "Help Center"];
  const company = ["About", "Careers", "Contact", "Privacy", "Terms"];

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-9 px-6 py-9 md:grid-cols-[1.25fr_0.7fr_0.7fr_0.7fr_1.15fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 grid-cols-3 gap-1">
              {Array.from({ length: 7 }).map((_, index) => (
                <span
                  key={index}
                  className="h-2.5 w-2.5 rounded-full bg-[#ff2f65]"
                  style={{ gridColumnStart: [2, 1, 3, 2, 1, 3, 2][index] }}
                />
              ))}
            </div>
            <div>
              <strong className="block text-base font-black leading-none text-[#11182a]">GraphOne</strong>
              <span className="text-[11px] font-bold text-slate-400">Intelligence Layer for the AI Economy</span>
            </div>
          </div>
          <div className="mt-6 flex gap-3 text-xs font-black text-slate-400">
            <span>in</span>
            <span>X</span>
            <span>@</span>
          </div>
        </div>
        {[
          ["Platform", platform],
          ["Resources", resources],
          ["Company", company],
        ].map(([heading, links]) => (
          <div key={heading as string}>
            <h3 className="text-xs font-black text-[#11182a]">{heading as string}</h3>
            <div className="mt-3 space-y-2">
              {(links as string[]).map((link) => (
                <a key={link} className="block text-[11px] font-bold text-slate-400 transition hover:text-[#ff2f65]">
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
          <h3 className="text-sm font-black text-[#11182a]">Stay ahead in the AI economy</h3>
          <p className="mt-2 text-xs font-bold leading-5 text-slate-400">Get the latest investor insights and capital trends in your inbox.</p>
          <div className="mt-4 flex items-center rounded-full bg-white p-1 pl-4 shadow-sm">
            <input className="min-w-0 flex-1 bg-transparent text-xs font-bold outline-none placeholder:text-slate-400" placeholder="Enter your email" />
            <button className="grid h-8 w-8 place-items-center rounded-full bg-[#ff2f65] text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
      <div className="pb-6 text-center text-[11px] font-bold text-slate-400">© 2026 GraphOne. All rights reserved.</div>
    </footer>
  );
}

export default function InvestorsPage() {
  const [apiInvestors, setApiInvestors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadInvestors() {
      try {
        const res = await fetch("https://graph-one-api.vcscorecard.workers.dev/api/v1/investors");
        if (!res.ok) throw new Error("API failed");
        const json = await res.json();
        if (json && json.success && Array.isArray(json.data)) {
          setApiInvestors(json.data);
        }
      } catch (err) {
        console.error("Error fetching live investors:", err);
      } finally {
        setLoading(false);
      }
    }
    loadInvestors();
  }, []);

  const GRADIENTS = [
    "from-[#ff7a45] via-[#ff3f6d] to-[#ff2f73]",
    "from-[#11251b] via-[#0c1714] to-[#08110f]",
    "from-[#15366f] via-[#0d58b8] to-[#142053]",
    "from-[#232323] via-[#111827] to-[#050505]",
    "from-[#ff6f7b] via-[#db2b87] to-[#673ab7]",
    "from-[#7250b5] via-[#512c89] to-[#2a174b]",
    "from-[#0ea5e9] via-[#2563eb] to-[#1d4ed8]",
    "from-[#10b981] via-[#059669] to-[#047857]",
  ];

  const getInvestorSlug = (name: string) => {
    const found = apiInvestors.find(
      (inv) => inv.name.toLowerCase() === name.toLowerCase() || inv.slug.replace(/-/g, ' ').toLowerCase() === name.toLowerCase()
    );
    return found ? found.slug : "sequoia-capital";
  };

  const mappedInvestors = apiInvestors.length > 0 
    ? apiInvestors.map((inv: any, idx: number) => {
        const focus = Array.isArray(inv.focusCategories) && inv.focusCategories.length > 0
          ? inv.focusCategories.map((c: string) => c.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())).slice(0, 2).join(", ")
          : (inv.investorType || "VC Firm").replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase());
        
        const detail = inv.description 
          ? (inv.description.length > 65 ? inv.description.slice(0, 62) + "..." : inv.description)
          : (inv.hqLocation ? `${inv.hqLocation.city}, ${inv.hqLocation.country}` : "Global Investor");

        return {
          name: inv.name,
          slug: inv.slug,
          focus,
          detail,
          gradient: GRADIENTS[idx % GRADIENTS.length],
        };
      })
    : investorCards;

  const filteredInvestors = mappedInvestors.filter((inv) =>
    inv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.focus.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.detail.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fffefe] font-['Plus_Jakarta_Sans'] text-[#11182a]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <main className="lg:pl-[200px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <section className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_69%_48%,rgba(255,47,101,0.22),transparent_18%),radial-gradient(circle_at_76%_47%,rgba(128,77,255,0.22),transparent_20%),linear-gradient(180deg,#fff,#fbfcff)]" />
        <div className="mx-auto grid min-h-[610px] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="relative z-10">
            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-[#152033] md:text-6xl">
              Discover Investors
              <br />
              Building the AI Economy
            </h1>
            <p className="mt-7 max-w-lg text-lg font-medium leading-8 text-slate-500">
              Find VCs, angels, operators, corporate funds and emerging managers backing the next generation of AI companies.
            </p>
            <div className="mt-10 flex max-w-xl items-center gap-3 rounded-full border border-slate-100 bg-white p-2 pl-7 shadow-[0_22px_70px_rgba(15,23,42,0.08)]">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                 className="min-w-0 flex-1 bg-transparent text-sm font-bold outline-none placeholder:text-slate-400"
                 placeholder="Search investors, funds, firms..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="grid h-12 w-12 place-items-center rounded-full bg-[#ff2f65] text-white shadow-[0_12px_28px_rgba(255,47,101,0.28)]">
                <Search className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-7">
              <span className="text-xs font-black text-slate-800">Popular searches</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {searchTags.map((tag) => (
                  <button 
                    key={tag} 
                    onClick={() => setSearchQuery(tag)}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 transition hover:border-[#ff2f65] hover:text-[#ff2f65]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 hidden min-h-[500px] lg:block">
            <div className="absolute left-[8%] top-[20%] h-[330px] w-[620px] rounded-[48%] border border-dashed border-indigo-200/80" />
            <div className="absolute left-[14%] top-[12%] h-2.5 w-2.5 rounded-full bg-indigo-500" />
            <div className="absolute right-[11%] top-[17%] h-3 w-3 rounded-full bg-[#ff2f65]" />
            <div className="absolute bottom-[30%] right-[4%] h-3.5 w-3.5 rounded-full bg-blue-500" />
            <div className="absolute bottom-[19%] left-[37%] h-2.5 w-2.5 rounded-full bg-[#ff2f65]" />
            <FloatingLogo className="left-[32%] top-[3%]" name="a16z" subtitle="Andreessen Horowitz" />
            <FloatingLogo className="left-[20%] top-[34%]" name="General Catalyst" subtitle="General Catalyst" />
            <Link href="/investors/sequoia-capital">
              <FloatingLogo className="left-[42%] top-[24%] cursor-pointer hover:scale-105 hover:border-[#ff2f65] transition-all" name="SEQUOIA" subtitle="Sequoia Capital" />
            </Link>
            <FloatingLogo className="right-[1%] top-[20%]" name="Lightspeed" subtitle="Lightspeed Venture Partners" />
            <FloatingLogo className="right-[21%] top-[46%]" name="Accel" subtitle="Accel Partners" />
            <FloatingLogo className="left-[51%] bottom-[3%]" name="Khosla Ventures" subtitle="Khosla Ventures" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-14">
        <section>
          <SectionTitle number="01" title="Trending Investors" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {filteredInvestors.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-400 font-semibold text-sm">
                No investors found matching "{searchQuery}"
              </div>
            ) : (
              filteredInvestors.map((card) => {
                const CardContent = (
                  <article className={`flex min-h-52 h-full flex-col justify-between rounded-xl bg-gradient-to-br ${card.gradient} p-6 text-white shadow-[0_18px_42px_rgba(15,23,42,0.12)] transition duration-200 hover:scale-[1.02]`}>
                    <div>
                      <h3 className="text-2xl font-black tracking-tight">{card.name}</h3>
                      <p className="mt-7 text-sm font-extrabold leading-6">{card.focus}<br />{card.detail}</p>
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-sm font-black">
                      View portfolio
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </article>
                );

                return (
                  <Link key={card.name} href={`/investors/${card.slug || "sequoia-capital"}`} className="block h-full">
                    {CardContent}
                  </Link>
                );
              })
            )}
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle number="02" title="AI Investor Intelligence" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {aiFeatures.map(({ label, value, detail, icon: Icon, tint, color }) => (
              <article key={label} className={`rounded-xl border border-slate-100 bg-gradient-to-br ${tint} p-6 shadow-[0_16px_38px_rgba(15,23,42,0.05)]`}>
                <div className="flex items-center justify-between gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-white shadow-sm">
                    <Icon className={`h-5 w-5 ${color}`} />
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-black text-slate-400 shadow-sm">AI</span>
                </div>
                <strong className="mt-6 block text-3xl font-black tracking-tight text-[#11182a]">{value}</strong>
                <h3 className="mt-2 text-sm font-black text-[#11182a]">{label}</h3>
                <p className="mt-2 text-xs font-bold leading-5 text-slate-400">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle number="03" title="AI Matchmaker" />
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.05)]">
            <div className="grid grid-cols-[0.8fr_0.7fr_1.45fr_0.7fr_0.7fr] gap-4 border-b border-slate-100 bg-slate-50 px-5 py-4 text-[11px] font-black uppercase text-slate-400 max-lg:hidden">
              <span>Investor</span>
              <span>Fit score</span>
              <span>AI thesis</span>
              <span>Check size</span>
              <span>Velocity</span>
            </div>
            <div className="divide-y divide-slate-100">
              {aiMatches.map((match) => {
                const targetSlug = getInvestorSlug(match.investor);
                const RowContent = (
                  <article className="grid grid-cols-1 gap-4 px-5 py-5 lg:grid-cols-[0.8fr_0.7fr_1.45fr_0.7fr_0.7fr] lg:items-center transition hover:bg-[#fff5f7] cursor-pointer">
                    <div>
                      <h3 className="text-lg font-black tracking-tight text-[#11182a]">{match.investor}</h3>
                      <p className="mt-1 text-xs font-bold text-slate-400">{match.stage}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-[#ff2f65]" style={{ width: `${match.score}%` }} />
                      </div>
                      <span className="text-sm font-black text-[#ff2f65]">{match.score}</span>
                    </div>
                    <p className="text-sm font-bold leading-6 text-slate-600">{match.thesis}</p>
                    <p className="text-xs font-black text-[#11182a]">{match.check}</p>
                    <p className="text-xs font-black text-emerald-500">{match.pace}</p>
                  </article>
                );

                return (
                  <Link key={match.investor} href={`/investors/${targetSlug}`} className="block">
                    {RowContent}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle number="04" title="Investor Collections" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {collections.map((collection) => (
              <article
                key={collection.title}
                className={`relative min-h-44 overflow-hidden rounded-xl bg-slate-900 p-6 text-white shadow-[0_18px_48px_rgba(15,23,42,0.10)] ${collection.className ?? ""}`}
              >
                <img src={collection.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#101827]/80 via-[#101827]/35 to-transparent" />
                <div className="relative z-10 flex h-full min-h-32 flex-col justify-between">
                  <div>
                    <h3 className="max-w-64 text-2xl font-black leading-tight tracking-tight">{collection.title}</h3>
                    <p className="mt-3 text-sm font-extrabold">{collection.count} Investors</p>
                  </div>
                  <button className="mt-6 grid h-10 w-10 place-items-center rounded-full bg-white/25 text-white backdrop-blur">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle number="05" title="Browse by Investor Type" action={false} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {investorTypes.map(({ label, count, icon: Icon, tint, color }) => (
              <article key={label} className={`flex items-center gap-5 rounded-xl border border-slate-100 bg-gradient-to-br ${tint} p-7 shadow-[0_14px_34px_rgba(15,23,42,0.04)]`}>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-white shadow-sm">
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <div>
                  <h3 className="text-base font-black tracking-tight">{label}</h3>
                  <p className="mt-1 text-xs font-bold text-slate-400">{count} Investors</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle number="06" title="Most Active Investors" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            {activeInvestors.map((investor) => {
              const targetSlug = getInvestorSlug(investor.name);
              const CardContent = (
                <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_16px_42px_rgba(15,23,42,0.04)] h-full flex flex-col justify-between transition hover:border-[#ff2f65]">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">{investor.name}</h3>
                    <p className="mt-2 text-xs font-bold text-slate-400">{investor.count} portfolio companies</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      {investor.companies.map((company) => (
                        <span key={company} className="rounded-full bg-slate-50 px-3 py-2 text-xs font-extrabold text-slate-700">
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex items-center gap-2 text-xs font-black text-[#ff2f65]">
                    View portfolio
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </article>
              );

              return (
                <Link key={investor.name} href={`/investors/${targetSlug}`} className="block h-full">
                  {CardContent}
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionTitle number="07" title="AI Market Signals" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {signalCards.map((signal) => (
                <article key={signal.title} className="rounded-xl border border-slate-100 bg-white p-5 shadow-[0_16px_38px_rgba(15,23,42,0.05)]">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-black tracking-tight text-[#11182a]">{signal.title}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-black ${signal.color}`}>{signal.delta}</span>
                  </div>
                  <p className="mt-4 text-xs font-bold leading-5 text-slate-400">{signal.note}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle number="08" title="Stage Intelligence" />
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_16px_38px_rgba(15,23,42,0.05)]">
              {stageMatrix.map(([stage, count, theme, leads]) => (
                <div key={stage} className="grid grid-cols-2 gap-4 border-b border-slate-100 px-5 py-4 last:border-b-0 md:grid-cols-[0.7fr_0.45fr_0.8fr_1fr]">
                  <div>
                    <h3 className="text-sm font-black text-[#11182a]">{stage}</h3>
                    <p className="mt-1 text-[11px] font-bold text-slate-400">Funding stage</p>
                  </div>
                  <div>
                    <strong className="text-sm font-black text-[#ff2f65]">{count}</strong>
                    <p className="mt-1 text-[11px] font-bold text-slate-400">Investors</p>
                  </div>
                  <div>
                    <strong className="text-sm font-black text-[#11182a]">{theme}</strong>
                    <p className="mt-1 text-[11px] font-bold text-slate-400">Hot thesis</p>
                  </div>
                  <div>
                    <strong className="text-sm font-black text-[#11182a]">{leads}</strong>
                    <p className="mt-1 text-[11px] font-bold text-slate-400">Active leads</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <SectionTitle number="09" title="Investors Backing Winners" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {winners.map((winner) => (
                <article key={winner.name} className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
                  <h3 className="text-xl font-black">{winner.name}</h3>
                  <p className="mt-4 text-xs font-bold text-slate-400">Backed by</p>
                  <div className="mt-3 space-y-3">
                    {winner.backedBy.map((backer) => (
                      <div key={backer} className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                        <span className="grid h-5 w-5 place-items-center rounded bg-[#11182a] text-[9px] text-white">AI</span>
                        {backer}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle number="10" title="Capital Themes" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {capitalThemes.map(({ label, count, icon: Icon, color, bg }) => (
                <article key={label} className={`rounded-xl ${bg} p-5`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                  <h3 className="mt-4 text-sm font-black">{label}</h3>
                  <p className="mt-1 text-[11px] font-bold text-slate-400">{count} Investors</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle number="11" title="Co-Investor Graph Signals" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {coInvestors.map((item) => (
              <article key={item.lead} className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_16px_38px_rgba(15,23,42,0.05)]">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black tracking-tight text-[#11182a]">{item.lead}</h3>
                  <Network className="h-5 w-5 text-[#ff2f65]" />
                </div>
                <p className="mt-2 text-[11px] font-black uppercase text-slate-400">Connection strength</p>
                <strong className="mt-1 block text-sm font-black text-emerald-500">{item.strength}</strong>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.partners.map((partner) => (
                    <span key={partner} className="rounded-full bg-slate-50 px-3 py-2 text-[11px] font-black text-slate-600">{partner}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.3fr]">
          <div>
            <SectionTitle number="12" title="Emerging Investors" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 lg:grid-cols-5">
              {emergingInvestors.map((name) => (
                <article key={name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_14px_32px_rgba(15,23,42,0.04)]">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[#11182a] text-xs font-black text-white">{name.slice(0, 2)}</div>
                  <h3 className="mt-5 text-sm font-black">{name}</h3>
                  <p className="mt-2 text-[11px] font-bold leading-5 text-slate-400">Early-stage AI first</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle number="13" title="Investor Research" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
              {research.map((title, index) => (
                <article key={title} className="min-h-40 rounded-xl bg-gradient-to-br from-slate-100 via-white to-pink-50 p-5 shadow-[0_14px_32px_rgba(15,23,42,0.05)]">
                  <span className="text-[11px] font-black text-[#ff2f65]">200{index + 5}</span>
                  <h3 className="mt-5 text-sm font-black leading-5">{title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 overflow-hidden rounded-xl bg-[#0b0625] p-8 text-white shadow-[0_28px_80px_rgba(15,23,42,0.18)] md:p-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="text-sm font-black text-[#ff2f65]">14</span>
                <span className="text-sm font-black">Explore the Capital Graph</span>
              </div>
              <h2 className="text-3xl font-black leading-tight tracking-tight">Visualize How Capital Moves in the AI Economy</h2>
              <p className="mt-4 max-w-md text-sm font-semibold leading-6 text-white/70">
                Explore relationships between investors, founders, companies, funding rounds and products.
              </p>
              <button className="mt-7 rounded-lg bg-[#ff2f65] px-6 py-3 text-sm font-black text-white">
                Explore Capital Graph
              </button>
            </div>
            <div className="grid grid-cols-5 gap-4">
              {[
                ["Investor", Users, "bg-[#ff2f65]"],
                ["Founder", GraduationCap, "bg-violet-500"],
                ["Company", ShieldCheck, "bg-blue-500"],
                ["Funding Round", CircleDollarSign, "bg-cyan-500"],
                ["Product", Sprout, "bg-emerald-500"],
              ].map(([label, Icon, color]) => {
                const TypedIcon = Icon as typeof Users;
                return (
                  <div key={label as string} className="text-center">
                    <div className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${color as string} shadow-[0_0_34px_rgba(255,255,255,0.18)]`}>
                      <TypedIcon className="h-7 w-7" />
                    </div>
                    <p className="mt-4 text-xs font-black">{label as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-center gap-5">
              <span className="text-sm font-black text-[#ff2f65]">15</span>
              <span className="text-sm font-black">Join the GraphOne Investor Network</span>
            </div>
            <h2 className="text-xl font-black tracking-tight">Unlock better opportunities. Build what's next.</h2>
            <div className="flex gap-3">
              <button className="rounded-lg border border-slate-200 px-5 py-3 text-xs font-black">Log in</button>
              <button className="rounded-lg bg-[#ff2f65] px-5 py-3 text-xs font-black text-white">Sign up for free</button>
            </div>
          </div>
        </section>
      </div>
      <InvestorFooter />
      </main>
    </div>
  );
}
