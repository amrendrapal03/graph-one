"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { 
  DollarSign, 
  Search, 
  TrendingUp, 
  Award, 
  Building2, 
  Activity, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  CornerDownRight, 
  Info,
  SlidersHorizontal,
  Coins,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Brain,
  Cpu,
  HelpCircle,
  RefreshCw
} from 'lucide-react';

// ==========================================
// 1. DATA TYPE DEFINITIONS (TypeScript)
// ==========================================

export interface FundingRound {
  stage: string;
  amount: number;
  date: string;
  leadInvestors: string[];
}

export interface Startup {
  id: string;
  name: string;
  logo: string;
  website: string;
  description: string;
  headquarters: string;
  foundingYear: number;
  employeeCount: number;
  fundingRaised: number;
  valuation: number;
  category: string;
  subcategory: string;
  fundingScore: number;
  growthScore: number;
  investorConfidence: 'High' | 'Medium' | 'Low';
  founders: string[];
  investors: string[];
  fundingHistory: FundingRound[];
  monitoredEndpoints?: number;
  coreTechStack?: string[];
  monthlyActiveUsers?: string;
  talentMigrationIndex?: string;
  revenueGrowthMetric?: string;
}

export interface Investor {
  id: string;
  name: string;
  fund: string;
  focus: string[];
  portfolioSize: number;
  totalInvestments: string;
  activeDeals: number;
  recentInvestments: string[];
  website: string;
  logo: string;
}

export interface LiveFundingFeedItem {
  id: string;
  company: string;
  category: string;
  amount: number;
  stage: string;
  date: string;
  leadInvestor: string;
  timestamp: string;
}

export interface MarketMetrics {
  fundedThisWeek: string;
  newFundingRounds: number;
  newInvestors: number;
  newStartupsAdded: number;
  totalFundingTracked: string;
}

// ==========================================
// 2. HARDCODED ECOSYSTEM DATASETS
// ==========================================

export const MARKET_METRICS: MarketMetrics = {
  fundedThisWeek: "$2.1B",
  newFundingRounds: 125,
  newInvestors: 34,
  newStartupsAdded: 500,
  totalFundingTracked: "$500B+"
};

export const STARTUPS: Startup[] = [
  {
    id: "openai",
    name: "OpenAI",
    logo: "🤖",
    website: "https://openai.com",
    description: "Building safe and beneficial AGI for everyone. Creators of ChatGPT, GPT-4o, and Sora.",
    headquarters: "San Francisco, CA",
    foundingYear: 2015,
    employeeCount: 4500,
    fundingRaised: 18000.0,
    valuation: 157000.0,
    category: "Generative AI",
    subcategory: "AI Research",
    fundingScore: 98,
    growthScore: 96,
    investorConfidence: "High",
    founders: ["sam-altman"],
    investors: ["Microsoft", "Thrive Capital", "Khosla Ventures", "Sequoia Capital"],
    fundingHistory: [
      { stage: "Venture Round", amount: 6600, date: "Oct 2024", leadInvestors: ["Thrive Capital"] },
      { stage: "Secondary Market", amount: 300, date: "Jan 2024", leadInvestors: ["VC Syndicate"] },
      { stage: "Debt Financing", amount: 10000, date: "Jan 2023", leadInvestors: ["Microsoft"] }
    ]
  },
  {
    id: "anthropic",
    name: "Anthropic",
    logo: "🌸",
    website: "https://www.anthropic.com",
    description: "AI systems that are helpful, honest, and harmless. Core developers of the Claude family of LLMs.",
    headquarters: "San Francisco, CA",
    foundingYear: 2021,
    employeeCount: 1300,
    fundingRaised: 7300.0,
    valuation: 40000.0,
    category: "Generative AI",
    subcategory: "AI Assistant",
    fundingScore: 96,
    growthScore: 94,
    investorConfidence: "High",
    founders: ["dario-amodei"],
    investors: ["Google", "Amazon", "Menlo Ventures", "Spark Capital"],
    fundingHistory: [
      { stage: "Series E", amount: 3500, date: "Mar 2026", leadInvestors: ["Amazon"] },
      { stage: "Series D", amount: 2000, date: "Sep 2024", leadInvestors: ["Google"] }
    ]
  },
  {
    id: "perplexity",
    name: "Perplexity",
    logo: "🔍",
    website: "https://www.perplexity.ai",
    description: "Answering anything with real-time information. A conversational search engine offering direct source-cited answers.",
    headquarters: "San Francisco, CA",
    foundingYear: 2022,
    employeeCount: 250,
    fundingRaised: 1000.0,
    valuation: 8000.0,
    category: "AI Search",
    subcategory: "Search Engine",
    fundingScore: 94,
    growthScore: 92,
    investorConfidence: "High",
    founders: ["aravind-srinivas"],
    investors: ["Jeff Bezos", "NVIDIA", "NEA", "Bessemer Venture Partners"],
    fundingHistory: [
      { stage: "Series D", amount: 500, date: "Apr 2026", leadInvestors: ["NEA"] },
      { stage: "Series C", amount: 250, date: "Jan 2025", leadInvestors: ["Bessemer"] }
    ]
  },
  {
    id: "cursor",
    name: "Cursor",
    logo: "💻",
    website: "https://cursor.com",
    description: "The AI code editor built to make you extraordinary. Integrates deeply with language models to write and debug code seamlessly.",
    headquarters: "San Francisco, CA",
    foundingYear: 2022,
    employeeCount: 100,
    fundingRaised: 105.0,
    valuation: 1200.0,
    category: "AI Coding",
    subcategory: "Code Editor",
    fundingScore: 92,
    growthScore: 95,
    investorConfidence: "High",
    founders: ["michael-truell"],
    investors: ["a16z", "Stripe", "OpenAI Startup Fund"],
    fundingHistory: [
      { stage: "Series B", amount: 100, date: "Sep 2024", leadInvestors: ["a16z"] }
    ]
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    logo: "🔊",
    website: "https://elevenlabs.io",
    description: "AI voice technology for creators and businesses. Advanced text-to-speech, voice cloning, and emotional audio rendering.",
    headquarters: "New York, NY",
    foundingYear: 2022,
    employeeCount: 180,
    fundingRaised: 180.0,
    valuation: 1100.0,
    category: "Voice AI",
    subcategory: "Speech Synthesis",
    fundingScore: 91,
    growthScore: 89,
    investorConfidence: "High",
    founders: ["piotr-dabkowski", "mati-staniszewski"],
    investors: ["Andreessen Horowitz", "Sequoia Capital", "SV Angel"],
    fundingHistory: [
      { stage: "Series B", amount: 80, date: "Jan 2024", leadInvestors: ["Andreessen Horowitz"] }
    ]
  },
  {
    id: "mistral-ai",
    name: "Mistral AI",
    logo: "🪁",
    website: "https://mistral.ai",
    description: "Frontier AI models for developers and enterprises. Elegant, open-weight, and highly efficient European infrastructure LLMs.",
    headquarters: "Paris, France",
    foundingYear: 2023,
    employeeCount: 300,
    fundingRaised: 645.0,
    valuation: 6200.0,
    category: "Generative AI",
    subcategory: "Foundation Models",
    fundingScore: 90,
    growthScore: 91,
    investorConfidence: "High",
    founders: ["arthur-mensch"],
    investors: ["Lightspeed Venture Partners", "Microsoft", "Andreessen Horowitz", "NVIDIA"],
    fundingHistory: [
      { stage: "Series B", amount: 645, date: "Jun 2024", leadInvestors: ["General Catalyst"] }
    ]
  },
  {
    id: "xai",
    name: "xAI",
    logo: "🌌",
    website: "https://x.ai",
    description: "Building artificial intelligence to accelerate human scientific discovery. Creators of Grok and the Colossus supercomputing cluster.",
    headquarters: "San Francisco, CA",
    foundingYear: 2023,
    employeeCount: 400,
    fundingRaised: 6000.0,
    valuation: 24000.0,
    category: "Generative AI",
    subcategory: "AGI Research",
    fundingScore: 97,
    growthScore: 95,
    investorConfidence: "High",
    founders: ["elon-musk"],
    investors: ["Sequoia Capital", "Valor Equity Partners", "Fidelity", "a16z"],
    fundingHistory: [
      { stage: "Series B", amount: 6000, date: "May 2024", leadInvestors: ["Sequoia Capital"] }
    ]
  },
  {
    id: "cognition",
    name: "Cognition Labs",
    logo: "🧑‍💻",
    website: "https://www.cognition.ai",
    description: "An applied AI lab focused on reasoning. Creators of Devin, the world's first fully autonomous AI software engineer.",
    headquarters: "San Francisco, CA",
    foundingYear: 2023,
    employeeCount: 45,
    fundingRaised: 196.0,
    valuation: 2000.0,
    category: "AI Coding",
    subcategory: "Autonomous Agent",
    fundingScore: 93,
    growthScore: 97,
    investorConfidence: "High",
    founders: ["scott-wu"],
    investors: ["Founders Fund", "Neal Khosla", "Patrick Collison", "John Collison"],
    fundingHistory: [
      { stage: "Series B", amount: 175, date: "Apr 2024", leadInvestors: ["Founders Fund"] },
      { stage: "Series A", amount: 21, date: "Jan 2024", leadInvestors: [" Founders Fund"] }
    ]
  },
  {
    id: "glean",
    name: "Glean",
    logo: "💡",
    website: "https://www.glean.com",
    description: "The enterprise AI search and knowledge management assistant that connected to all secure corporate systems.",
    headquarters: "Palo Alto, CA",
    foundingYear: 2019,
    employeeCount: 650,
    fundingRaised: 360.0,
    valuation: 4600.0,
    category: "AI Search",
    subcategory: "Enterprise Search",
    fundingScore: 89,
    growthScore: 92,
    investorConfidence: "High",
    founders: ["arvind-jain"],
    investors: ["Lightspeed Venture Partners", "Kleiner Perkins", "General Catalyst", "Sequoia Capital"],
    fundingHistory: [
      { stage: "Series D", amount: 200, date: "Feb 2024", leadInvestors: ["Kleiner Perkins"] }
    ]
  },
  {
    id: "harvey",
    name: "Harvey AI",
    logo: "⚖️",
    website: "https://www.harvey.ai",
    description: "Custom generative AI tools designed specifically for professional legal workflows and compliance checking.",
    headquarters: "San Francisco, CA",
    foundingYear: 2022,
    employeeCount: 150,
    fundingRaised: 106.0,
    valuation: 1500.0,
    category: "Generative AI",
    subcategory: "Legal Assistant",
    fundingScore: 88,
    growthScore: 90,
    investorConfidence: "High",
    founders: ["winston-weinberg"],
    investors: ["OpenAI Startup Fund", "Sequoia Capital", "Kleiner Perkins"],
    fundingHistory: [
      { stage: "Series B", amount: 80, date: "Dec 2023", leadInvestors: ["Elad Gil", "Kleiner Perkins"] }
    ]
  },
  {
    id: "physical-intelligence",
    name: "Physical Intelligence",
    logo: "🤖",
    website: "https://www.physicalintelligence.company",
    description: "Building universal foundational robotics brains and controls to bring advanced cognition into actual machine hands.",
    headquarters: "San Francisco, CA",
    foundingYear: 2024,
    employeeCount: 30,
    fundingRaised: 400.0,
    valuation: 2400.0,
    category: "Generative AI",
    subcategory: "AI Robotics",
    fundingScore: 95,
    growthScore: 98,
    investorConfidence: "High",
    founders: ["karol-hausman"],
    investors: ["Jeff Bezos", "Thrive Capital", "Sequoia Capital", "OpenAI"],
    fundingHistory: [
      { stage: "Series A", amount: 400, date: "Nov 2024", leadInvestors: ["Jeff Bezos"] }
    ]
  },
  {
    id: "synthesia",
    name: "Synthesia",
    logo: "🎭",
    website: "https://www.synthesia.io",
    description: "The AI video generator that transforms standard scripts into high-quality digital avatar simulations.",
    headquarters: "London, UK",
    foundingYear: 2017,
    employeeCount: 400,
    fundingRaised: 156.0,
    valuation: 1000.0,
    category: "Voice AI",
    subcategory: "Synthetic Video",
    fundingScore: 86,
    growthScore: 88,
    investorConfidence: "Medium",
    founders: ["victor-riparbelli"],
    investors: ["Accel", "NVIDIA", "KPCB", "FirstMark"],
    fundingHistory: [
      { stage: "Series C", amount: 90, date: "Jun 2023", leadInvestors: ["Accel"] }
    ]
  },
  {
    id: "ssi",
    name: "Safe Superintelligence",
    logo: "🛡️",
    website: "https://ssi.inc",
    description: "Developing safe superintelligence as the ultimate technical challenge. Pure research focus.",
    headquarters: "Palo Alto, CA",
    foundingYear: 2024,
    employeeCount: 25,
    fundingRaised: 1000.0,
    valuation: 5000.0,
    category: "Generative AI",
    subcategory: "AGI Research",
    fundingScore: 98,
    growthScore: 93,
    investorConfidence: "High",
    founders: ["ilya-sutskever"],
    investors: ["Sequoia Capital", "Andreessen Horowitz", "SV Angel", "NFDG"],
    fundingHistory: [
      { stage: "Series A", amount: 1000, date: "Sep 2024", leadInvestors: ["Sequoia Capital"] }
    ]
  },
  {
    id: "poolside",
    name: "Poolside AI",
    logo: "🏊",
    website: "https://poolside.ai",
    description: "Building the world's most capable AI for software development. Autonomous development agent.",
    headquarters: "Paris, France",
    foundingYear: 2023,
    employeeCount: 120,
    fundingRaised: 626.0,
    valuation: 3000.0,
    category: "AI Coding",
    subcategory: "Autonomous Agent",
    fundingScore: 93,
    growthScore: 95,
    investorConfidence: "High",
    founders: ["jason-warner"],
    investors: ["BC Partners", "DST Global", "Redpoint Ventures", "Felicis Ventures"],
    fundingHistory: [
      { stage: "Series B", amount: 500, date: "Sep 2024", leadInvestors: ["BC Partners"] },
      { stage: "Seed Stage", amount: 126, date: "Aug 2023", leadInvestors: ["Redpoint Ventures"] }
    ]
  },
  {
    id: "coreweave",
    name: "CoreWeave",
    logo: "☁️",
    website: "https://www.coreweave.com",
    description: "Providing high-performance GPU cloud infrastructure engineered specifically for large-scale AI requirements.",
    headquarters: "Roseland, NJ",
    foundingYear: 2017,
    employeeCount: 550,
    fundingRaised: 12100.0,
    valuation: 19000.0,
    category: "AI Infrastructure",
    subcategory: "GPU Cloud Infrastructure",
    fundingScore: 96,
    growthScore: 98,
    investorConfidence: "High",
    founders: ["michael-intrator"],
    investors: ["Coatue Management", "Blackstone Group", "Magnetar Capital", "NVIDIA"],
    fundingHistory: [
      { stage: "Series C", amount: 1100, date: "May 2026", leadInvestors: ["Coatue Management"] },
      { stage: "Debt Financing", amount: 7500, date: "May 2024", leadInvestors: ["Blackstone Group"] }
    ]
  },
  {
    id: "scaleai",
    name: "Scale AI",
    logo: "⚖️",
    website: "https://scale.com",
    description: "The premier data annotation engine for AI model development, delivering high-quality training datasets.",
    headquarters: "San Francisco, CA",
    foundingYear: 2016,
    employeeCount: 1200,
    fundingRaised: 1600.0,
    valuation: 13800.0,
    category: "AI Infrastructure",
    subcategory: "Data Labeling Engine",
    fundingScore: 95,
    growthScore: 94,
    investorConfidence: "High",
    founders: ["alexandr-wang"],
    investors: ["Accel", "Y Combinator", "Founders Fund", "Thrive Capital", "Spark Capital"],
    fundingHistory: [
      { stage: "Series F", amount: 1000, date: "Jun 2026", leadInvestors: ["Accel"] },
      { stage: "Series E", amount: 325, date: "Apr 2021", leadInvestors: ["Dragoneer Investment Group"] }
    ]
  }
];

export const INVESTORS: Investor[] = [
  {
    id: "sequoia",
    name: "Sequoia Capital",
    fund: "Sequoia Core Fund",
    focus: ["Generative AI", "AI Infrastructure", "SaaS", "Enterprise Tech"],
    portfolioSize: 320,
    totalInvestments: "$18.5B",
    activeDeals: 42,
    recentInvestments: ["OpenAI", "xAI", "ElevenLabs", "Harvey", "Linear", "Stripe"],
    website: "https://www.sequoiacap.com",
    logo: "🌲"
  },
  {
    id: "a16z",
    name: "a16z",
    fund: "Andreessen Horowitz AI Fund",
    focus: ["Generative AI", "AI Agents", "Bio AI", "Crypto", "Consumer"],
    portfolioSize: 450,
    totalInvestments: "$24.2B",
    activeDeals: 58,
    recentInvestments: ["Perplexity", "Cursor", "ElevenLabs", "Mistral AI", "Character.ai", "Replit"],
    website: "https://a16z.com",
    logo: "🍊"
  },
  {
    id: "lightspeed",
    name: "Lightspeed",
    fund: "Lightspeed Venture Partners",
    focus: ["AI DevTools", "Enterprise SaaS", "Foundation Models", "Fintech"],
    portfolioSize: 280,
    totalInvestments: "$14.1B",
    activeDeals: 31,
    recentInvestments: ["Mistral AI", "Anthropic", "Poolside AI", "Cresta", "Snorkel AI"],
    website: "https://lsvp.com",
    logo: "⚡"
  },
  {
    id: "ycombinator",
    name: "Y Combinator",
    fund: "YC W26",
    focus: ["Early Stage AI", "AI Agents", "Automated Workflows", "DevTools"],
    portfolioSize: 4000,
    totalInvestments: "$8.9B",
    activeDeals: 215,
    recentInvestments: ["Glean", "Klu", "Heyscience", "PromptLayer", "Decagon"],
    website: "https://www.ycombinator.com",
    logo: "🍊"
  },
  {
    id: "accel",
    name: "Accel",
    fund: "Accel Growth Fund VI",
    focus: ["Enterprise SaaS", "Cybersecurity", "AI Workflows", "Data Platforms"],
    portfolioSize: 290,
    totalInvestments: "$12.8B",
    activeDeals: 28,
    recentInvestments: ["AssemblyAI", "Sentry", "Scale AI", "Synthesia", "Celonis"],
    website: "https://www.accel.com",
    logo: "🟢"
  },
  {
    id: "founders-fund",
    name: "Founders Fund",
    fund: "Founders Fund VIII",
    focus: ["Defense Tech", "Aerospace", "Frontier Science", "Sovereign AI"],
    portfolioSize: 180,
    totalInvestments: "$11.2B",
    activeDeals: 22,
    recentInvestments: ["Anduril", "SpaceX", "Palantir", "Scale AI", "Cognition Labs"],
    website: "https://www.foundersfund.com",
    logo: "🛡️"
  },
  {
    id: "benchmark",
    name: "Benchmark Capital",
    fund: "Benchmark X",
    focus: ["Early-Stage SaaS", "DevTools", "Open Source", "Social Networks"],
    portfolioSize: 95,
    totalInvestments: "$4.5B",
    activeDeals: 12,
    recentInvestments: ["LangChain", "Linear", "MindsDB", "Heptabase", "Warp"],
    website: "https://benchmark.com",
    logo: "🎯"
  },
  {
    id: "bessemer",
    name: "Bessemer",
    fund: "BVP XII",
    focus: ["Cloud Security", "Enterprise Systems", "AI Tools", "Developer Platforms"],
    portfolioSize: 340,
    totalInvestments: "$20.1B",
    activeDeals: 39,
    recentInvestments: ["Jasper", "DeepL", "Zapier", "LaunchDarkly", "Auth0"],
    website: "https://www.bvp.com",
    logo: "🛡️"
  },
  {
    id: "greylock",
    name: "Greylock Partners",
    fund: "Greylock XVI",
    focus: ["Enterprise Security", "Databases", "Generative AI", "Consumer SaaS"],
    portfolioSize: 210,
    totalInvestments: "$10.5B",
    activeDeals: 19,
    recentInvestments: ["Inflection AI", "Abnormal Security", "Figma", "Coda", "Glean"],
    website: "https://www.greylock.com",
    logo: "🗝️"
  },
  {
    id: "kleiner-perkins",
    name: "Kleiner Perkins",
    fund: "KP XX",
    focus: ["Enterprise Software", "Hard Tech", "Generative Applications", "Developer Tools"],
    portfolioSize: 310,
    totalInvestments: "$15.6B",
    activeDeals: 27,
    recentInvestments: ["Glean", "Harvey", "Physical Intelligence", "Figma", "Vercel"],
    website: "https://www.kleinerperkins.com",
    logo: "🦅"
  },
  {
    id: "general-catalyst",
    name: "General Catalyst",
    fund: "GC Growth II",
    focus: ["Health Tech AI", "Climate Engines", "Resilience systems", "FinTech"],
    portfolioSize: 350,
    totalInvestments: "$25.0B",
    activeDeals: 46,
    recentInvestments: ["Mistral AI", "Applied Intuition", "Adequate Labs", "Helsing", "Vercel"],
    website: "https://www.generalcatalyst.com",
    logo: "🧪"
  },
  {
    id: "nea",
    name: "NEA",
    fund: "New Enterprise Associates 18",
    focus: ["Global Enterprise", "Consumer AI", "Healthcare", "Database Infra"],
    portfolioSize: 420,
    totalInvestments: "$26.5B",
    activeDeals: 51,
    recentInvestments: ["Perplexity", "Databricks", "Chime", "Plaid", "Abridge"],
    website: "https://www.nea.com",
    logo: "🌐"
  },
  {
    id: "khosla",
    name: "Khosla Ventures",
    fund: "KV Opportunity Fund",
    focus: ["Frontier AI", "Fusion Energy", "Robotics", "BioTech", "Enterprise"],
    portfolioSize: 260,
    totalInvestments: "$15.4B",
    activeDeals: 34,
    recentInvestments: ["OpenAI", "Replit", "Radical Ventures", "Atomos Space", "Presto"],
    website: "https://www.khoslaventures.com",
    logo: "☕"
  },
  {
    id: "index",
    name: "Index Ventures",
    fund: "Index Growth IX",
    focus: ["Developer Platforms", "FinTech", "SaaS Marketplace", "Secure Networks"],
    portfolioSize: 220,
    totalInvestments: "$11.8B",
    activeDeals: 25,
    recentInvestments: ["DeepL", "Scale AI", "Cursor", "Synthesia", "Figma", "Snyk"],
    website: "https://www.indexventures.com",
    logo: "🧭"
  },
  {
    id: "ivp",
    name: "IVP",
    fund: "Institutional Venture Partners XVII",
    focus: ["Growth Stage AI", "Enterprise Clouds", "Cybersecurity", "Consumer Platforms"],
    portfolioSize: 140,
    totalInvestments: "$10.2B",
    activeDeals: 16,
    recentInvestments: ["Perplexity", "Pigment", "DeepL", "CrowdStrike", "HashiCorp"],
    website: "https://www.ivp.com",
    logo: "📈"
  },
  {
    id: "thrive",
    name: "Thrive Capital",
    fund: "Thrive Partners VIII",
    focus: ["High-Conviction Tech", "Core AI Research", "Payments", "Creative Media"],
    portfolioSize: 110,
    totalInvestments: "$16.2B",
    activeDeals: 21,
    recentInvestments: ["OpenAI", "Stripe", "Github", "Slack", "Skims"],
    website: "https://thrivecapital.com",
    logo: "🌱"
  },
  {
    id: "redpoint",
    name: "Redpoint",
    fund: "Redpoint Omega IV",
    focus: ["Infrastructure Tools", "Data Warehousing", "AI Systems", "Security Platforms"],
    portfolioSize: 190,
    totalInvestments: "$7.2B",
    activeDeals: 18,
    recentInvestments: ["Ramp", "Snowflake", "Looker", "DraftKings", "Supabase"],
    website: "https://www.redpoint.com",
    logo: "🔴"
  },
  {
    id: "spark",
    name: "Spark Capital",
    fund: "Spark Growth V",
    focus: ["Creative Systems", "Generative Video", "Consumer Crypto", "DevTools"],
    portfolioSize: 160,
    totalInvestments: "$8.1B",
    activeDeals: 20,
    recentInvestments: ["Anthropic", "Scale AI", "Discord", "Twitter", "Pika Labs"],
    website: "https://www.sparkcapital.com",
    logo: "✨"
  },
  {
    id: "coatue",
    name: "Coatue Management",
    fund: "Coatue Tech Fund",
    focus: ["Public/Private Tech", "AI Computing", "Semiconductors", "Fintech scale"],
    portfolioSize: 130,
    totalInvestments: "$22.5B",
    activeDeals: 14,
    recentInvestments: ["Scale AI", "Hugging Face", "Instacart", "ByteDance", "OpenAI"],
    website: "https://www.coatue.com",
    logo: "🧥"
  },
  {
    id: "tiger-global",
    name: "Tiger Global",
    fund: "Tiger Global Pip XV",
    focus: ["Late-Stage scale", "FinTech Software", "Hyper-growth AI", "E-commerce"],
    portfolioSize: 380,
    totalInvestments: "$36.0B",
    activeDeals: 11,
    recentInvestments: ["OpenAI", "Databricks", "Stripe", "SentinelOne", "Anyscale"],
    website: "https://www.tigerglobal.com",
    logo: "🐯"
  },
  {
    id: "sv-angel",
    name: "SV Angel",
    fund: "SV Angel VIII",
    focus: ["Seed Microchecks", "AI Agents", "Automated workflows", "B2B SaaS"],
    portfolioSize: 850,
    totalInvestments: "$3.1B",
    activeDeals: 95,
    recentInvestments: ["OpenAI", "Cursor", "ElevenLabs", "Linear", "Retool"],
    website: "https://svangel.com",
    logo: "👼"
  },
  {
    id: "first-round",
    name: "First Round Capital",
    fund: "First Round IX",
    focus: ["Pre-Seed", "Co-Founder Sprints", "Early Product Engineering", "SaaS Platforms"],
    portfolioSize: 320,
    totalInvestments: "$4.1B",
    activeDeals: 45,
    recentInvestments: ["Loom", "Notion", "Looker", "Roblox", "Retool"],
    website: "https://firstround.com",
    logo: "🔔"
  },
  {
    id: "usv",
    name: "Union Square Ventures",
    fund: "USV Core 2026",
    focus: ["Web3 / Networks", "Climate Ledger", "Access-to-Capital", "Developer Infrastructure"],
    portfolioSize: 140,
    totalInvestments: "$3.9B",
    activeDeals: 13,
    recentInvestments: ["Duolingo", "Cloudflare", "MongoDB", "Hugging Face", "Protocol Labs"],
    website: "https://www.usv.com",
    logo: "🗽"
  },
  {
    id: "menlo-ventures",
    name: "Menlo Ventures",
    fund: "Menlo XVI",
    focus: ["Generative Platforms", "Information Retrieval", "B2B Infrastructure", "FinTech"],
    portfolioSize: 240,
    totalInvestments: "$9.5B",
    activeDeals: 26,
    recentInvestments: ["Anthropic", "Cleanlab", "Pinecone", "Abnormal Security", "Harness"],
    website: "https://www.menloventures.com",
    logo: "Bridge"
  },
  {
    id: "felicis",
    name: "Felicis Ventures",
    fund: "Felicis IX",
    focus: ["Non-consensus bets", "Autonomous systems", "Enterprise Clouds", "Security Stack"],
    portfolioSize: 260,
    totalInvestments: "$5.8B",
    activeDeals: 30,
    recentInvestments: ["Glean", "Define AI", "Unstructured", "Snyk", "Canva"],
    website: "https://www.felicis.com",
    logo: "🍀"
  },
  {
    id: "lux",
    name: "Lux Capital",
    fund: "Lux Venture VIII",
    focus: ["Silicon AI", "Quantum Processing", "Spatial Computing", "Bio-Electronics"],
    portfolioSize: 170,
    totalInvestments: "$6.2B",
    activeDeals: 23,
    recentInvestments: ["Hugging Face", "Runway Gen-2", "Boom Supersonic", "Rabbit R1", "Eikon Therapeutics"],
    website: "https://luxcapital.com",
    logo: "🔮"
  },
  {
    id: "radical",
    name: "Radical Ventures",
    fund: "Radical Partners III",
    focus: ["Foundation Research", "Medical Diagnostics AI", "Material Discovery", "Autonomy"],
    portfolioSize: 85,
    totalInvestments: "$4.8B",
    activeDeals: 18,
    recentInvestments: ["Cohere", "Covariant", "Pocketbanter", "Leka Robotics", "Waabi"],
    website: "https://radical.vc",
    logo: "⚡"
  },
  {
    id: "bain-cap",
    name: "Bain Capital Ventures",
    fund: "BCV X",
    focus: ["SaaS Business Systems", "Data Lakes", "Security Layer", "AI-driven Supply Chains"],
    portfolioSize: 270,
    totalInvestments: "$11.0B",
    activeDeals: 22,
    recentInvestments: ["Redis Labs", "Docker", "Fly.io", "Sysdig", "Wiliot"],
    website: "https://www.baincapitalventures.com",
    logo: "🔵"
  },
  {
    id: "battery",
    name: "Battery Ventures",
    fund: "Battery XIV",
    focus: ["Global ERP Software", "Data Automation", "Infrastructure monitoring", "Security"],
    portfolioSize: 280,
    totalInvestments: "$13.9B",
    activeDeals: 24,
    recentInvestments: ["Databricks", "Collibra", "Gong.io", "Postman", "JFrog"],
    website: "https://www.battery.com",
    logo: "🔋"
  },
  {
    id: "crv",
    name: "CRV",
    fund: "Charles River Venture XIX",
    focus: ["Developer Toolkits", "Open Source Systems", "Enterprise API", "High Security"],
    portfolioSize: 130,
    totalInvestments: "$5.1B",
    activeDeals: 15,
    recentInvestments: ["Vercel", "Airtable", "Kong", "Gatsby", "Tailscale"],
    website: "https://www.crv.com",
    logo: "🦅"
  },
  {
    id: "matrix-partners",
    name: "Matrix Partners",
    fund: "Matrix Tech XII",
    focus: ["Semiconductor design AI", "Network architectures", "Mobile tooling", "Database Core"],
    portfolioSize: 190,
    totalInvestments: "$6.8B",
    activeDeals: 16,
    recentInvestments: ["Canva", "HubSpot", "Zendesk", "TaskUs", "Yugabyte"],
    website: "https://www.matrixpartners.com",
    logo: "📊"
  },
  {
    id: "elad-gil",
    name: "Elad Gil Syndicate",
    fund: "Private Allocator Pool",
    focus: ["Solo super-angels", "Large Language platforms", "Foundational bio", "Compute nodes"],
    portfolioSize: 120,
    totalInvestments: "$2.5B",
    activeDeals: 14,
    recentInvestments: ["OpenAI", "Cohere", "Character.ai", "Perplexity", "Anduril"],
    website: "https://eladgil.com",
    logo: "🧑‍💻"
  },
  {
    id: "nat-daniel",
    name: "Friedman Gross",
    fund: "Andromeda Syndication Hub",
    focus: ["Supercompute credits", "GPU grants", "Early open source cores", "AI DevTools"],
    portfolioSize: 140,
    totalInvestments: "$3.5B",
    activeDeals: 32,
    recentInvestments: ["ElevenLabs", "Cursor", "Midjourney", "Pika Labs", "Anysphere"],
    website: "https://aigrant.com",
    logo: "🧬"
  },
  {
    id: "lachy-groom",
    name: "Lachy Groom Solo",
    fund: "LG Ventures II",
    focus: ["Developer APIs", "Fast local databases", "Payment networks", "Autonomous software"],
    portfolioSize: 65,
    totalInvestments: "$1.8B",
    activeDeals: 9,
    recentInvestments: ["Stripe", "Linear", "Cursor", "Loom", "Figma"],
    website: "https://lachygroom.com",
    logo: "🐆"
  },
  {
    id: "greycroft",
    name: "Greycroft",
    fund: "Greycroft VII",
    focus: ["Consumer Brands AI", "Micro-SaaS tools", "Media distribution networks", "FinTech"],
    portfolioSize: 220,
    totalInvestments: "$5.2B",
    activeDeals: 21,
    recentInvestments: ["Bumble", "Venmo", "Plated", "Flutterwave", "Aero"],
    website: "https://greycroft.com",
    logo: "💼"
  }
];

export const LIVE_FUNDING_FEED: LiveFundingFeedItem[] = [
  {
    id: "feed-coreweave",
    company: "CoreWeave",
    category: "AI Infrastructure",
    amount: 1100.0,
    stage: "Series C",
    date: "Jun 2026",
    leadInvestor: "Coatue Management",
    timestamp: "Just Now"
  },
  {
    id: "feed-scaleai",
    company: "Scale AI",
    category: "AI Infrastructure",
    amount: 1000.0,
    stage: "Series F",
    date: "Jun 2026",
    leadInvestor: "Accel",
    timestamp: "45 mins ago"
  },
  {
    id: "feed-ssi",
    company: "Safe Superintelligence",
    category: "Generative AI",
    amount: 1000.0,
    stage: "Series A",
    date: "Jun 2026",
    leadInvestor: "Sequoia Capital",
    timestamp: "Just Now"
  },
  {
    id: "feed-poolside",
    company: "Poolside AI",
    category: "AI Coding",
    amount: 500.0,
    stage: "Series B",
    date: "Jun 2026",
    leadInvestor: "BC Partners",
    timestamp: "2 hours ago"
  },
  {
    id: "feed-suno",
    company: "Suno AI",
    category: "Voice AI",
    amount: 125.0,
    stage: "Series B",
    date: "May 2026",
    leadInvestor: "Lightspeed Venture Partners",
    timestamp: "5 hours ago"
  },
  {
    id: "feed-pika",
    company: "Pika Labs",
    category: "Generative AI",
    amount: 80.0,
    stage: "Series B",
    date: "May 2026",
    leadInvestor: "Spark Capital",
    timestamp: "1 day ago"
  },
  {
    id: "feed-1",
    company: "Anthropic",
    category: "AI Assistant",
    amount: 3500.0,
    stage: "Series E",
    date: "Jun 2026",
    leadInvestor: "Amazon",
    timestamp: "2 days ago"
  },
  {
    id: "feed-2",
    company: "OpenAI",
    category: "AI Research",
    amount: 6600.0,
    stage: "Series F",
    date: "May 2026",
    leadInvestor: "Thrive Capital",
    timestamp: "2 hours ago"
  },
  {
    id: "feed-3",
    company: "Perplexity",
    category: "AI Search",
    amount: 500.0,
    stage: "Series D",
    date: "May 2026",
    leadInvestor: "NEA",
    timestamp: "1 day ago"
  },
  {
    id: "feed-4",
    company: "Cursor (Anysphere)",
    category: "AI Coding",
    amount: 100.0,
    stage: "Series B",
    date: "Apr 2026",
    leadInvestor: "a16z",
    timestamp: "3 days ago"
  },
  {
    id: "feed-5",
    company: "xAI",
    category: "Generative AI",
    amount: 6000.0,
    stage: "Series B",
    date: "Mar 2026",
    leadInvestor: "Sequoia Capital",
    timestamp: "1 week ago"
  },
  {
    id: "feed-6",
    company: "Mistral AI",
    category: "Generative AI",
    amount: 645.0,
    stage: "Series B",
    date: "Feb 2026",
    leadInvestor: "General Catalyst",
    timestamp: "2 weeks ago"
  },
  {
    id: "feed-7",
    company: "ElevenLabs",
    category: "Voice AI",
    amount: 80.0,
    stage: "Series B",
    date: "Feb 2026",
    leadInvestor: "Andreessen Horowitz",
    timestamp: "3 weeks ago"
  }
];

// ==========================================
// 3. BRAND LOGOS COMPONENT (Inlined SVGs)
// ==========================================

interface CompanyLogoProps {
  companyId?: string;
  companyName?: string;
  fallbackEmoji?: string;
  className?: string;
}

export function CompanyLogo({ companyId, companyName, fallbackEmoji, className = "w-5 h-5 text-gray-800" }: CompanyLogoProps) {
  const key = (companyId || companyName || "").toLowerCase().trim().replace(/[\s\-_()]+/g, "");

  switch (key) {
    case "openai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
          <path d="M12 21.5C10.12 21.5 8.35 20.75 7.02 19.43L7.73 18.72C8.87 19.86 10.38 20.5 12 20.5C16.69 20.5 20.5 16.69 20.5 12C20.5 10.38 19.86 8.87 18.72 7.73L19.43 7.02C20.75 8.35 21.5 10.12 21.5 12C21.5 17.25 17.25 21.5 12 21.5Z" fill="currentColor" opacity="0.1" />
          <path d="M16.5 10c.8-.5 1.5-1.3 1.5-2.2 0-1.7-1.3-3-3-3-.7 0-1.4.3-1.8.8C12.7 5.1 11.9 4.8 11 4.8c-1.7 0-3 1.3-3 3 0 .7.3 1.4.8 1.8C8.3 10.1 8 10.9 8 11.8c0 1.7 1.3 3 3 3 .7 0 1.4-.3 1.8-.8.5.5 1.3.8 2.2.8 1.7 0 3-1.3 3-3 0-.7-.3-1.4-.8-1.8z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.2" />
          <path d="M16.2 13.9c-.3-.2-.5-.1-.7.1-.6.7-1.5 1.2-2.5 1.2-1.3 0-2.4-.8-2.8-2l-.1-.3h4.6c.3 0 .6-.2.6-.5 0-.4-.3-.7-.6-.7h-4.7l.1-.3c.4-1.2 1.5-2 2.8-2 1 0 1.9.5 2.5 1.2.2.2.4.3.7.1.3-.2.3-.5.1-.7-.8-1-2.1-1.6-3.4-1.6-1.9 0-3.5 1.2-4.1 2.9l-.1.4H7.2c-.3 0-.5.2-.5.5s.2.5.5.5h4.4l.1.4c.6 1.7 2.2 2.9 4.1 2.9 1.3 0 2.6-.6 3.4-1.6.2-.2.2-.5-.1-.7z" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case "anthropic":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.68 15h-3.36l-.92 2.5H7.54l3.96-10.5h1l3.96 10.5h-1.86l-.92-2.5zm-1.68-4.57L10.87 15h2.26L12 12.43z" />
        </svg>
      );
    case "perplexity":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={className}>
          <circle cx="12" cy="12" r="10" strokeWidth="1.5" stroke="currentColor" strokeDasharray="3 3" className="text-gray-200" />
          <path d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M6.34 18.36L17.66 7.04" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case "cursor":
    case "anysphere":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M5.5 3c-.27 0-.5.18-.56.44-.06.26.06.53.28.67l14 9c.2.13.46.12.65-.03.19-.15.26-.4.18-.62l-4-11C15.97 2.18 15.68 2 15.38 2c-.17 0-.34.06-.48.17l-9 7c-.23.18-.28.5-.11.73s.5.28.73.11l8.36-6.51 3.2 8.8L5.5 3z" opacity="0.3" />
          <path d="M4 2v14.5l4-4 3 6 2.5-1.25-3-6 5.5-.25L4 2z" />
        </svg>
      );
    case "elevenlabs":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <rect x="6.5" y="4" width="3.5" height="16" rx="1.75" transform="rotate(-15 8.25 12)" />
          <rect x="14" y="4" width="3.5" height="16" rx="1.75" transform="rotate(-15 15.75 12)" />
        </svg>
      );
    case "mistralai":
    case "mistral":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <defs>
            <linearGradient id="mistral-grad-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF5A5F" />
              <stop offset="100%" stopColor="#FF7E40" />
            </linearGradient>
            <linearGradient id="mistral-grad-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E02D3E" />
              <stop offset="100%" stopColor="#FF5A5F" />
            </linearGradient>
          </defs>
          <path d="M12 2L4 9l8 7 8-7-8-7z" fill="url(#mistral-grad-a)" />
          <path d="M12 16L4 9l8 13V16z" fill="url(#mistral-grad-b)" />
          <path d="M12 16l8-7-8 13V16z" fill="url(#mistral-grad-b)" opacity="0.8" />
        </svg>
      );
    case "xai":
    case "grok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M18.254 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "cognition":
    case "cognitionlabs":
    case "devin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <polyline points="4 17 10 11 4 5" className="text-blue-600" />
          <line x1="12" y1="19" x2="20" y2="19" className="text-teal-500" strokeWidth="3" />
        </svg>
      );
    case "glean":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
          <circle cx="12" cy="12" r="9" className="text-teal-100" strokeWidth="1.5" />
          <path d="M12 7c0 2.2-1.8 4-4 4 2.2 0 4 1.8 4 4 0-2.2 1.8-4 4-4-2.2 0-4-1.8-4-4z" fill="#0D9488" stroke="none" />
        </svg>
      );
    case "harvey":
    case "harveyai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
          <line x1="12" y1="3" x2="12" y2="21" className="text-amber-800" />
          <line x1="5" y1="7" x2="19" y2="7" strokeWidth="2.5" className="text-amber-600" />
          <path d="M5 7l-2 7h4l-2-7zm14 0l-2 7h4l-2-7z" fill="currentColor" className="text-amber-500" stroke="none" />
          <line x1="8" y1="21" x2="16" y2="21" strokeWidth="3" className="text-amber-900" />
        </svg>
      );
    case "physicalintelligence":
    case "physical":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <rect width="24" height="24" rx="6" className="text-gray-950" />
          <path d="M7 8h10m-8 0v8m6-8v7c0 .5.5 1 1 1" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "synthesia":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <defs>
            <linearGradient id="synth-grad-x" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <circle cx="9" cy="12" r="6" fill="url(#synth-grad-x)" opacity="0.85" />
          <circle cx="15" cy="12" r="6" fill="url(#synth-grad-x)" opacity="0.6" style={{ mixBlendMode: 'multiply' }} />
        </svg>
      );
    case "scaleai":
    case "scale":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className={className}>
          <line x1="4" y1="12" x2="15" y2="12" className="text-gray-900" />
          <circle cx="18" cy="12" r="3" fill="currentColor" className="text-emerald-500" stroke="none" />
        </svg>
      );
    case "microsoft":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
          <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
          <rect x="2" y="12.5" width="9.5" height="9.5" fill="#01A6F0" />
          <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
        </svg>
      );
    case "google":
    case "deepmind":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 1.56-1.56 2.95-3.24 3.5v2.9h5.13c3-2.76 4.77-6.84 4.77-11.64c0-.73-.08-1.5-.22-2.1c-.2.01-.2.01-.2 0z" fill="#4285F4" />
          <path d="M12.18 21.43c2.75 0 5.06-.92 6.75-2.5l-5.13-2.9c-1.39.95-3.17 1.5-4.99 1.5c-3.84 0-7.09-2.59-8.25-6.08H.3v3c1.73 3.45 5.3 5.98 9.88 5.98z" fill="#34A853" />
          <path d="M3.93 11.45c-.29-.88-.45-1.82-.45-2.8s.16-1.92.45-2.8v-3H.3C.19 4.3.09 5.86.09 8.65c0 2.79.1 4.35.21 5.8l3.63-3z" fill="#FBBC05" />
          <path d="M12.18.25c2.4 0 4.54.83 6.24 2.45l4.64-4.64C20.25-4.14 16.58-5 12.18-5C7.6-5 4.03-2.47 2.3.98l3.63 3c1.16-3.49 4.41-6.08 8.25-6.08z" fill="#EA4335" />
        </svg>
      );
    case "amazon":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M15.4 12c-1.3-.2-3.1-.3-4.4-.3-1.6 0-3.3.4-3.3 2.1 0 1.2.9 1.8 2.1 1.8 1.4 0 2.8-.7 3.5-1.7V17c-.7.6-2.1 1-3.4 1-2.4 0-4-1.3-4-3.7 0-2.6 2.1-3.4 4.8-3.4 1.1 0 2.2.1 3.2.3v-.8c0-1.2-.7-1.9-2.2-1.9-1.2 0-2.6.4-3.5 1L5 8c1.3-1 3.2-1.5 5.1-1.5 3.5 0 5.3 1.7 5.3 4.9V15c0 1 .5 1.5 1 1.5.3 0 .6-.1 1-.3l.7 1.3c-.6.6-1.5 1-2.5 1-1.6 0-2.1-1.2-2.1-2.5H15.4z" />
          <path d="M4 19.5c4 2.5 12 2.5 16 0 .5-.3 1-.7.5-1.2-.4-.4-1-.2-1.4 0-3.5 2-10.5 2-14 0-.4-.2-1-.4-1.4 0-.5.5 0 .9.3 1.2z" fill="#FF9900" />
        </svg>
      );
    case "meta":
    case "metaai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <defs>
            <linearGradient id="meta-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0081FB" />
              <stop offset="100%" stopColor="#5B51D8" />
            </linearGradient>
          </defs>
          <path d="M7.5 14.5c2.5 0 4.5-2.5 4.5-5s-2-5-4.5-5S3 7 3 9.5s2 5 4.5 5zm9 0c2.5 0 4.5-2.5 4.5-5s-2-5-4.5-5-4.5 2.5-4.5 5 2 5 4.5 5z" stroke="url(#meta-grad)" />
        </svg>
      );
    case "huggingface":
    case "hf":
      return (
        <span className="text-xl shrink-0 select-none">🤗</span>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M24 22.525H0L12 1.475L24 22.525Z" />
        </svg>
      );
    default:
      const letter = companyName ? companyName.charAt(0).toUpperCase() : (companyId ? companyId.charAt(0).toUpperCase() : "?");
      return (
        <div className={`flex items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500/10 to-amber-500/5 border border-rose-500/10 shrink-0 font-sans font-black text-rose-500 text-xs text-center select-none ${className}`}>
          {letter}
        </div>
      );
  }
}

// ==========================================
// 4. MAIN ANALYTICS CONTAINER
// ==========================================

export function FundingAnalytics() {
  const [investorsState, setInvestorsState] = useState<Investor[]>(INVESTORS);
  const [startupsState, setStartupsState] = useState<Startup[]>(STARTUPS);
  const [marketMetricsState, setMarketMetricsState] = useState(MARKET_METRICS);
  const [isLiveLoading, setIsLiveLoading] = useState(false);

  // Sync with Live API endpoints if configured
  useEffect(() => {
    async function fetchLiveData() {
      try {
        setIsLiveLoading(true);
        const res = await fetch('/api/funding-analytics');
        if (res.ok) {
          const json = await res.json();
          if (json.investors && Array.isArray(json.investors)) {
            setInvestorsState(json.investors);
          }
          if (json.startups && Array.isArray(json.startups)) {
            setStartupsState(json.startups);
          }
          if (json.marketMetrics) {
            setMarketMetricsState(json.marketMetrics);
          }
        }
      } catch (err) {
        console.warn("Cloudflare Live API fallback triggered.", err);
      } finally {
        setIsLiveLoading(false);
      }
    }
    fetchLiveData();
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFocus, setSelectedFocus] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All');
  const [selectedInvestorId, setSelectedInvestorId] = useState<string | null>('sequoia');

  // Simulator Engine Values
  const [simValuation, setSimValuation] = useState<number>(500);
  const [simPctRound, setSimPctRound] = useState<number>(15);
  const [simLeadShare, setSimLeadShare] = useState<number>(40);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  // AI Capital Allocation Engine
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiSimulationVer, setAiSimulationVer] = useState(0);
  const [showAiReasoning, setShowAiReasoning] = useState(false);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);

  // GraphOne Capital Intelligence Engine
  const [isGraphOneSimulating, setIsGraphOneSimulating] = useState(false);
  const [graphOneSimCycle, setGraphOneSimCycle] = useState(0);
  const [showGraphOneThesis, setShowGraphOneThesis] = useState(false);
  const [isHoveredRing, setIsHoveredRing] = useState(false);

  const handleAiSimulation = () => {
    setIsAiAnalyzing(true);
    setTimeout(() => {
      setIsAiAnalyzing(false);
      setAiSimulationVer((prev) => (prev + 1) % 3);
    }, 1300);
  };

  const handleGraphOneSimulation = () => {
    setIsGraphOneSimulating(true);
    setTimeout(() => {
      setIsGraphOneSimulating(false);
      setGraphOneSimCycle((prev) => (prev + 1) % 3);
    }, 1200);
  };

  const aiSectorsData = [
    { 
      id: 'infra', 
      name: 'AI Infrastructure', 
      scores: [94, 97, 95], 
      reasoning: 'Surging demand for multi-cluster high-density liquid-cooled computing configurations and physical-layer interconnect routing interfaces. Multi-modal training scale is demanding substantial direct equity commitments.' 
    },
    { 
      id: 'agents', 
      name: 'Enterprise Agents', 
      scores: [89, 93, 91], 
      reasoning: 'Rapid enterprise adoption of autonomous developer machines (e.g. Devin) and automated strategic workflow agents. Substantial efficiency gains are driving immediate syndications.' 
    },
    { 
      id: 'cyber', 
      name: 'Cybersecurity', 
      scores: [86, 84, 88], 
      reasoning: 'AI-infused defense networks, threat mitigation models, and high-speed telemetry monitoring nodes. Corporate partners are screening assets for immediate strategic positioning.' 
    },
    { 
      id: 'fintech', 
      name: 'FinTech Automation', 
      scores: [81, 85, 83], 
      reasoning: 'AI-driven financial ledger indexing, high-velocity ledger reconciliation rails, and automated accounting workflows. High ARR-to-headcount metrics of target firms represent huge margin potentials.' 
    }
  ];

  const aiInsightsData = [
    "Funding velocity for AI Agent startups increased 37% compared to the previous funding cycle.",
    "Multi-cluster hardware scale-outs and clean energy power integrations are capturing 48% of modern tier-1 allocator pools.",
    "Autonomous developer agent metrics show standard coding cycle times cut by 67%, driving immediate early Series attention."
  ];

  const aiEngineMetrics = [
    { label: "Startups Analyzed", values: ["4,184", "4,302", "4,245"] },
    { label: "Capital Signals Tracked", values: ["12,490", "13,105", "12,850"] },
    { label: "Market Momentum Score", values: ["92.4", "94.8", "93.1"] },
    { label: "Risk Exposure Index", values: ["18%", "14%", "16%"] }
  ];

  const allFocusAreas = useMemo(() => {
    const set = new Set<string>();
    investorsState.forEach(inv => {
      inv.focus?.forEach(f => set.add(f));
    });
    return ['All', ...Array.from(set)];
  }, [investorsState]);

  const filteredInvestors = useMemo(() => {
    return investorsState.filter(inv => {
      const matchesSearch = inv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            inv.fund.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFocus = selectedFocus === 'All' || inv.focus.includes(selectedFocus);
      const numericVal = parseFloat(inv.totalInvestments.replace(/[^0-9.]/g, ''));
      const matchesTier = selectedTier === 'All' ||
        (selectedTier === 'tier-1' && numericVal >= 10) ||
        (selectedTier === 'tier-2' && numericVal >= 5 && numericVal < 10) ||
        (selectedTier === 'tier-3' && numericVal < 5);
      return matchesSearch && matchesFocus && matchesTier;
    });
  }, [investorsState, searchQuery, selectedFocus, selectedTier]);

  const activeInvestor = useMemo(() => {
    return investorsState.find(inv => inv.id === selectedInvestorId) || investorsState[0];
  }, [investorsState, selectedInvestorId]);

  const backedStartups = useMemo(() => {
    if (!activeInvestor) return [];
    return startupsState.filter(start => {
      return start.investors.some(invName => 
        invName.toLowerCase().indexOf(activeInvestor.name.toLowerCase()) !== -1 ||
        activeInvestor.name.toLowerCase().indexOf(invName.toLowerCase()) !== -1
      );
    });
  }, [startupsState, activeInvestor]);

  const runSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInvestor) return;

    const roundTotal = (simValuation * (simPctRound / 100));
    const proposedLeadCheck = (roundTotal * (simLeadShare / 100));
    const proposedEquityRetained = (simPctRound * (simLeadShare / 100));

    const fundCapitalMaxStr = activeInvestor.totalInvestments.replace(/[^0-9.]/g, '');
    const fundCapitalMax = parseFloat(fundCapitalMaxStr) * 1000;
    const ratioDepleted = (proposedLeadCheck / fundCapitalMax) * 100;

    let commentary = '';
    if (activeInvestor.totalInvestments.includes('B') && parseFloat(fundCapitalMaxStr) > 15) {
      commentary = `${activeInvestor.name} holds high sovereign liquidity reserves. A proposed check of $${proposedLeadCheck.toFixed(1)}M fits comfortably within their top-bracket single commitment margin limits with low dilution penalties.`;
    } else if (proposedLeadCheck > 150) {
      commentary = `Notice: A $${proposedLeadCheck.toFixed(1)}M check represents a high capacity load for ${activeInvestor.name}. This would require co-syndication with sovereign wealth modules or private equity houses to buffer capital reserve frameworks.`;
    } else {
      commentary = `${activeInvestor.name} typically backs multiple dynamic early-stage sprint nodes. This $${proposedLeadCheck.toFixed(1)}M round aligns seamlessly with their active deployment timeline and capital allocation thresholds.`;
    }

    setSimulationResult({
      roundTotal: roundTotal.toFixed(1),
      leadCheck: proposedLeadCheck.toFixed(1),
      equityOwnership: proposedEquityRetained.toFixed(2),
      depletionIndex: ratioDepleted.toFixed(3),
      commentary
    });
  };

  useEffect(() => {
    if (activeInvestor) {
      const e = { preventDefault: () => {} } as React.FormEvent;
      runSimulation(e);
    }
  }, [activeInvestor, simValuation, simPctRound, simLeadShare]);

  return (
    <div id="investor-funding-analytics" className="space-y-6 text-left">
      
      {/* SECTION 1: Page Header */}
      <div className="border-b border-gray-150 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-sans font-bold text-gray-950 leading-tight">Investors Deployed Funding & Allocation</h1>
            <p className="text-xs text-gray-500 mt-1">Sovereign commitment logs, target check simulations, and detailed dealflow portfolios across high-intelligence hubs.</p>
          </div>
          <div className="flex items-center gap-2 self-start py-1 px-3.5 bg-[#ff3b4e]/5 text-[#ff3b4e] rounded-full border border-[#ff3b4e]/10 text-xs font-semibold">
            <Activity className="w-4.5 h-4.5 animate-pulse" />
            <span>Tracked: {marketMetricsState.totalFundingTracked} Total Deployed</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: Key Capital Deployed Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs hover:shadow-sm transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ff3b4e]/5 text-[#ff3b4e] flex items-center justify-center font-bold">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Total Capital Logged</span>
            <strong className="text-lg font-sans text-gray-950 block">{marketMetricsState.totalFundingTracked}</strong>
            <span className="text-[10px] text-emerald-600 font-medium">Sovereign & Syndicates</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs hover:shadow-sm transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/5 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Deployed This Week</span>
            <strong className="text-lg font-sans text-gray-950 block">{marketMetricsState.fundedThisWeek}</strong>
            <span className="text-[10px] text-emerald-600 font-medium">+15.3% Volume Speed</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs hover:shadow-sm transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/5 text-indigo-600 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Active Capital Pools</span>
            <strong className="text-lg font-sans text-gray-950 block">{investorsState.length} Venture Firms</strong>
            <span className="text-[10px] text-gray-500 font-medium">Over 4,000+ Startups</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs hover:shadow-sm transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/5 text-amber-600 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Mean Committed Capital</span>
            <strong className="text-lg font-sans text-gray-950 block">$11.45 Billion</strong>
            <span className="text-[10px] text-indigo-600 font-medium font-semibold">Super-Seed to Giant</span>
          </div>
        </div>
      </div>

      {/* SECTION 3: Allocation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (7/12 width) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* AI ALLOCATION ENG */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-50">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-900 font-sans uppercase tracking-wider">AI Capital Allocation Engine</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="flex items-center gap-1 bg-[#ff3b4e]/10 text-[#ff3b4e] text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                      <Brain className="w-3 h-3 animate-pulse" /> ENGINE
                    </span>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Real-time AI analysis of startup momentum, funding velocity, founder quality, and market demand.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">Recommended Capital Deployment Today</span>
                {isAiAnalyzing && (
                  <span className="text-[11px] text-[#ff3b4e] font-semibold animate-pulse flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Analyzing 4,184 startups...
                  </span>
                )}
              </div>

              <div className="space-y-3.5">
                {aiSectorsData.map((sec) => {
                  const score = sec.scores[aiSimulationVer];
                  const isHovered = hoveredSector === sec.id;
                  return (
                    <div 
                      key={sec.id}
                      onMouseEnter={() => setHoveredSector(sec.id)}
                      onMouseLeave={() => setHoveredSector(null)}
                      className={`group p-3 rounded-xl transition-all border ${
                        isHovered 
                          ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/20 shadow-xs' 
                          : 'bg-gray-50/50 border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between items-center text-xs mb-1.5 font-semibold">
                        <span className="text-gray-950 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#ff3b4e] transition-colors" />
                          {sec.name}
                        </span>
                        <span className="text-[#ff3b4e] text-xs font-mono font-bold">
                          {isAiAnalyzing ? '---%' : `${score}%`}
                        </span>
                      </div>

                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#ff3b4e] transition-all duration-700 ease-out rounded-full"
                          style={{ width: isAiAnalyzing ? '0%' : `${score}%` }}
                        ></div>
                      </div>

                      <div className={`mt-2 text-[11px] text-gray-600 border-t border-gray-105 pt-1.5 transition-all duration-300 ${
                        isHovered ? 'block opacity-100 max-h-[100px]' : 'hidden opacity-0 max-h-0'
                      }`}>
                        <div className="flex items-start gap-1.5 text-left text-xs">
                          <Info className="w-4 h-4 text-[#ff3b4e] shrink-0 mt-0.5" />
                          <p>{sec.reasoning}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {!hoveredSector && !isAiAnalyzing && (
                <div className="text-center py-0.5">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                    💡 Hover onto any deployment lane above to reveal real-time reasoning parameters
                  </span>
                </div>
              )}
            </div>

            <div className="p-4 bg-gray-50/70 border border-gray-150 rounded-xl space-y-1">
              <span className="text-[9px] text-[#ff3b4e] font-extrabold uppercase tracking-widest block">AI Insight</span>
              <div className="flex items-start gap-2">
                <span className="text-base text-[#ff3b4e] leading-none mt-0.5">↗</span>
                <p className="text-xs text-gray-700 font-semibold leading-relaxed text-left font-sans">
                  {isAiAnalyzing ? (
                    <span className="text-gray-400">Synthesizing modern syndicate transaction ledgers...</span>
                  ) : (
                    `"${aiInsightsData[aiSimulationVer]}"`
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50/20 p-3 rounded-xl border border-gray-100">
              {aiEngineMetrics.map((met, idx) => {
                const displayVal = isAiAnalyzing ? '...' : met.values[aiSimulationVer];
                return (
                  <div key={idx} className="text-left">
                    <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">{met.label}</span>
                    <strong className="text-sm font-sans text-gray-950 font-bold block mt-0.5 transition-all">{displayVal}</strong>
                  </div>
                );
              })}
            </div>

            {showAiReasoning && (
              <div className="p-4 bg-amber-50/30 border border-amber-500/10 rounded-xl text-xs text-gray-700 text-left space-y-2">
                <h4 className="font-bold text-gray-900 flex items-center gap-1">
                  🔍 Core Allocation Thesis & Strategic Framework
                </h4>
                <p className="leading-relaxed">
                  GraphOne allocates ratings based on <strong>Funding Velocity Acceleration</strong>, <strong>Talent Migration Index</strong>, and <strong>Capital Surplus Pools</strong> globally. 
                  Our real-time network indexed {aiEngineMetrics[0].values[aiSimulationVer]} individual start-ups, cross-referencing SEC filings and private ledger stakes.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAiSimulation}
                disabled={isAiAnalyzing}
                className="flex-1 py-1.5 text-center bg-gray-900 hover:bg-gray-950 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed shadow-xs"
              >
                {isAiAnalyzing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Analyzing 4,000 startups...
                  </>
                ) : (
                  <>🛠️ Run AI Simulation</>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowAiReasoning(!showAiReasoning)}
                className={`py-1.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                  showAiReasoning 
                    ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/20 text-[#ff3b4e]' 
                    : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showAiReasoning ? 'Hide' : 'View'} Reasoning</span>
              </button>
            </div>
          </div>

          {/* ACTIVE CAPITAL METERS */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-50">
              <div>
                <h3 className="text-sm font-bold text-gray-900 font-sans">Active Venture Fund Pools</h3>
                <p className="text-xs text-gray-500 mt-0.5">Comparing relative capital reserves deployed across the AI ecosystem.</p>
              </div>
              <span className="text-[9px] text-[#ff3b4e] font-bold font-mono tracking-wide bg-[#ff3b4e]/5 px-2.5 py-0.5 rounded-full uppercase">Sovereign Stack</span>
            </div>

            <div className="space-y-3.5">
              {investorsState.slice(0, 6).map((item) => {
                const valueNum = parseFloat(item.totalInvestments.replace(/[^0-9.]/g, ''));
                const percentShare = (valueNum / 27.0) * 100;
                const isSelected = item.id === selectedInvestorId;

                return (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedInvestorId(item.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer select-none ${
                      isSelected 
                        ? 'bg-[#ff3b4e]/5 border-[#ff3b4e]/30 shadow-xs' 
                        : 'bg-gray-50 hover:bg-gray-100/75 border-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5 font-medium text-gray-800">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 flex items-center justify-center shrink-0">
                          <CompanyLogo companyId={item.id} companyName={item.name} fallbackEmoji={item.logo} className="w-4 h-4 text-gray-900" />
                        </div>
                        <strong className="text-gray-900 font-bold block">{item.name}</strong>
                        <span className="text-[10px] text-gray-400 font-mono">({item.fund})</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <strong className="text-[#ff3b4e] font-bold">{item.totalInvestments}</strong>
                        <span className="text-gray-400 text-[10px]">deployed</span>
                      </div>
                    </div>

                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          isSelected ? 'bg-[#ff3b4e]' : 'bg-gray-800'
                        }`}
                        style={{ width: `${percentShare}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between mt-1.5 text-[9px] text-gray-400 uppercase font-bold tracking-wider">
                      <span>{item.portfolioSize} Deals logged</span>
                      <span>{item.activeDeals} Active rounds</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ALLOCATORS HUB SEARCH */}
          <div className="bg-transparent py-4 space-y-4">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-gray-950 font-sans uppercase tracking-wider">Capital Allocators Directory</h3>
                <p className="text-xs text-gray-500 mt-0.5">Complete audited records of elite venture institutions and local seed funds.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div id="allocator-search-wrapper" className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-0 top-2.5" />
                  <input
                    id="allocator-search-input"
                    type="text"
                    placeholder="Search allocation hubs by name or tag..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-6 pr-4 py-2 text-xs bg-transparent border-b border-gray-250 focus:outline-hidden focus:border-[#ff3b4e] transition-all"
                  />
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <div className="relative flex items-center border-b border-gray-200 py-1 px-1">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400 mr-2" />
                    <select
                      id="allocator-focus-select"
                      value={selectedFocus}
                      onChange={(e) => setSelectedFocus(e.target.value)}
                      className="text-xs font-semibold text-gray-700 bg-transparent pr-4 border-none focus:outline-hidden cursor-pointer"
                    >
                      <option value="All">All Sectors</option>
                      {allFocusAreas.filter(f => f !== 'All').map(focus => (
                        <option key={focus} value={focus}>{focus}</option>
                      ))}
                    </select>
                  </div>

                  <select
                    id="allocator-tier-select"
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                    className="text-xs font-semibold text-gray-700 bg-transparent border-b border-gray-200 py-2 cursor-pointer focus:outline-hidden focus:border-[#ff3b4e]"
                  >
                    <option value="All">All Tiers</option>
                    <option value="tier-1">Sovereign Tier (&gt;$10B)</option>
                    <option value="tier-2">Growth Tier ($5B-$10B)</option>
                    <option value="tier-3">Early/Seed Tier (&lt;$5B)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col max-h-[380px] overflow-y-auto pr-1 space-y-1.5 border border-gray-100 rounded-2xl p-2 bg-white">
              {filteredInvestors.length === 0 ? (
                <div className="text-center py-12 bg-transparent">
                  <span className="text-sm text-gray-400">No capital allocators matched your selected search filters.</span>
                </div>
              ) : (
                filteredInvestors.map((item) => {
                  const isSelected = item.id === selectedInvestorId;
                  return (
                    <div 
                      key={item.id}
                      onClick={() => setSelectedInvestorId(item.id)}
                      className={`py-2 px-3 text-left transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                        isSelected 
                          ? 'bg-[#ff3b4e]/5 text-gray-950 rounded-xl border border-[#ff3b4e]/10' 
                          : 'bg-transparent text-gray-700 hover:bg-gray-50/50 rounded-xl'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100 shrink-0 overflow-hidden">
                          <CompanyLogo companyId={item.id} companyName={item.name} fallbackEmoji={item.logo} className="w-5 h-5 text-gray-900" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <strong className={`text-sm font-sans font-semibold ${isSelected ? 'text-[#ff3b4e]' : 'text-gray-900'}`}>
                              {item.name}
                            </strong>
                            <span className="text-[10px] text-gray-400 font-mono">({item.fund})</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {item.focus.slice(0, 3).map((f, i) => (
                              <span key={i} className="text-[9px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-md">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-center shrink-0">
                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-gray-900 block">
                            {item.totalInvestments}
                          </span>
                          <span className="text-[9px] text-gray-400 block uppercase tracking-wider font-bold">
                            Total Pool
                          </span>
                        </div>
                        <span className={`text-[11px] font-semibold ${isSelected ? 'text-[#ff3b4e]' : 'text-gray-400'} flex items-center gap-0.5`}>
                          {isSelected ? 'Selected' : 'Inspect'} <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column (5/12 width) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* INTEL ENGINE PANEL */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5 transition-all duration-300 hover:shadow-md group/graphone">
            <div className="border-b border-gray-50 pb-4 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-900 font-sans uppercase tracking-wider">
                    GraphOne Capital Intelligence Engine
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A5F] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A5F]"></span>
                    </span>
                    <span className="text-[9px] font-extrabold text-[#FF5A5F] tracking-widest uppercase">AI ON</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Real-time AI analysis of venture capital deployment patterns and emerging investment opportunities.
              </p>
            </div>

            <div className="p-4 bg-gray-50/50 border border-gray-100 rounded-xl space-y-4 transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-[#FF5A5F] font-extrabold uppercase tracking-widest">
                  ★ High Conviction Opportunity
                </span>
                <span className="text-[9px] text-gray-400 font-mono font-bold">Sovereign Signal</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1.5 text-left font-sans">
                  <span className="text-xs font-bold text-gray-400 block uppercase tracking-wider">Sector</span>
                  <strong className="text-base text-gray-900 font-bold block leading-none">
                    AI Infrastructure
                  </strong>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Expected Inflow</span>
                      <strong className="text-xs font-bold text-gray-900 block font-mono">
                        {isGraphOneSimulating ? "$---" : graphOneSimCycle === 0 ? "+$2.8B" : graphOneSimCycle === 1 ? "+$3.1B" : "+$2.9B"} Next Qtr
                      </strong>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Momentum</span>
                      <strong className="text-xs font-bold text-emerald-600 block">Very Strong</strong>
                    </div>
                  </div>
                </div>

                <div 
                  onMouseEnter={() => setIsHoveredRing(true)}
                  onMouseLeave={() => setIsHoveredRing(false)}
                  className={`relative w-20 h-20 flex items-center justify-center shrink-0 rounded-full transition-all duration-300 ${
                    isHoveredRing ? 'shadow-lg shadow-[#FF5A5F]/10 scale-105' : ''
                  }`}
                >
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="40" cy="40" r="32" className="stroke-gray-100" strokeWidth="5" fill="transparent" />
                    <circle cx="40" cy="40" r="32" className="stroke-[#FF5A5F] transition-all duration-1000 ease-out" strokeWidth="5" fill="transparent" strokeDasharray={2 * Math.PI * 32} strokeDashoffset={2 * Math.PI * 32 * (1 - 0.94)} strokeLinecap="round" />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-base font-sans font-extrabold text-gray-950">94%</span>
                    <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest leading-none">Conf</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3.5">
              <span className="text-xs font-bold text-gray-800 uppercase tracking-wide block">AI Capital Flow Forecast</span>
              <div className="space-y-3">
                {[
                  { name: "AI Infrastructure", shift: 42, baseWidth: 85, color: "bg-[#FF5A5F]" },
                  { name: "AI Agents", shift: 37, baseWidth: 78, color: "bg-[#FF5A5F]/85" },
                  { name: "Cybersecurity", shift: 29, baseWidth: 65, color: "bg-gray-800" },
                  { name: "Robotics", shift: 24, baseWidth: 55, color: "bg-gray-700" },
                  { name: "FinTech", shift: 18, baseWidth: 42, color: "bg-gray-500" }
                ].map((item, idx) => {
                  const dynamicShift = isGraphOneSimulating
                    ? 0
                    : graphOneSimCycle === 0
                    ? item.shift
                    : graphOneSimCycle === 1
                    ? item.shift + (idx % 2 === 0 ? 4 : -3)
                    : item.shift + (idx % 2 === 0 ? -2 : 3);

                  const progressWidth = isGraphOneSimulating 
                    ? 0 
                    : graphOneSimCycle === 0 
                    ? item.baseWidth 
                    : Math.min(100, item.baseWidth + (idx % 2 === 0 ? 5 : -4));

                  return (
                    <div key={idx} className="space-y-1 text-left">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-900 font-bold flex items-center gap-1.5">
                          <span className="text-gray-400 font-mono text-[10px]">{idx + 1}.</span> {item.name}
                        </span>
                        <span className="font-semibold text-gray-950 flex items-center gap-1">
                          <span className="text-xs font-mono font-bold text-[#FF5A5F]">↗</span> +{dynamicShift}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} transition-all duration-750 ease-out`}
                          style={{ width: `${progressWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 bg-gray-50/75 border border-gray-100 rounded-xl space-y-1.5 text-left">
              <span className="text-[10px] text-[#FF5A5F] font-extrabold uppercase tracking-wider block">Live AI Reasoning</span>
              <p className="text-xs text-gray-700 leading-relaxed font-semibold">
                {isGraphOneSimulating ? (
                  <span className="text-gray-400 animate-pulse block font-medium">Crunching market data flows & liquidity velocity metrics...</span>
                ) : graphOneSimCycle === 0 ? (
                  `GraphOne AI detected accelerated investor concentration in AI Infrastructure due to increased enterprise adoption across 4,000+ tracked startups.`
                ) : graphOneSimCycle === 1 ? (
                  `Sovereign compute demand globally has triggered defensive overweight positions in core hardware scale-ups, driving Series B allocations 14.2% faster than last cycle.`
                ) : (
                  `High ARR-to-headcount ratios back early deployment lanes across agent networks with confidence scores peaking at 94% on enterprise syndications.`
                )}
              </p>
            </div>

            {showGraphOneThesis && (
              <div className="p-4 bg-red-50/25 border border-[#FF5A5F]/10 rounded-xl text-xs space-y-2.5 text-left antialiased">
                <h4 className="font-bold text-gray-900">🛡️ Sovereign Investment Thesis Brief</h4>
                <p className="leading-relaxed text-gray-600 font-medium">
                  Our underlying machine intelligence engine continuously parses SEC Edgar documents, venture rounds, and private equity syndicate transactions.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleGraphOneSimulation}
                disabled={isGraphOneSimulating}
                className="flex-1 py-1.5 text-center bg-gray-900 hover:bg-gray-950 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed shadow-xs"
              >
                {isGraphOneSimulating ? (
                  <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Simulating...</>
                ) : (
                  <>⚙️ Run Allocation Simulation</>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowGraphOneThesis(!showGraphOneThesis)}
                className={`py-1.5 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                  showGraphOneThesis 
                    ? 'bg-[#FF5A5F]/5 border-[#FF5A5F]/20 text-[#FF5A5F]' 
                    : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                <span>{showGraphOneThesis ? 'Hide' : 'Thesis'}</span>
              </button>
            </div>
          </div>

          {/* ACTIVE SPOTLIGHT CARD */}
          {activeInvestor && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="pb-3 border-b border-gray-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl bg-gray-50 p-2.5 rounded-xl border border-gray-100 flex items-center justify-center shrink-0 w-14 h-14 overflow-hidden">
                    <CompanyLogo companyId={activeInvestor.id} companyName={activeInvestor.name} fallbackEmoji={activeInvestor.logo} className="w-8 h-8 text-gray-900" />
                  </span>
                  <div>
                    <h3 className="font-sans font-bold text-gray-950 leading-tight">{activeInvestor.name}</h3>
                    <p className="text-[11px] text-gray-400 font-semibold mt-0.5">Active Fund: {activeInvestor.fund}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-sans font-extrabold text-[#ff3b4e] block">{activeInvestor.totalInvestments}</span>
                  <span className="text-[9px] text-gray-400 uppercase tracking-wider block font-bold">Committed Pool</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">Deployment Sectors</span>
                <div className="flex flex-wrap gap-1">
                  {activeInvestor.focus.map((f, i) => (
                    <span key={i} className="text-[10px] font-bold text-[#ff3b4e] bg-[#ff3b4e]/5 px-2.5 py-0.5 rounded-md border border-[#ff3b4e]/10">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 py-1.5">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Portfolio Total</span>
                  <strong className="text-sm text-gray-900 font-bold block mt-0.5">{activeInvestor.portfolioSize} Startups</strong>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Active Deals Room</span>
                  <strong className="text-sm text-emerald-600 font-bold block mt-0.5">{activeInvestor.activeDeals} Commitments</strong>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">System Verified Holdings ({backedStartups.length})</span>
                {backedStartups.length === 0 ? (
                  <div className="p-4 bg-gray-50 rounded-xl text-center border text-xs text-gray-400 italic">
                    Backed early stage holdings registered inside other sovereign databases.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                    {backedStartups.map(comp => (
                      <div key={comp.id} className="p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-100 flex items-center justify-between text-xs transition-colors">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-white rounded-lg border border-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
                            <CompanyLogo companyId={comp.id} companyName={comp.name} fallbackEmoji={comp.logo} className="w-4 h-4 text-gray-900" />
                          </div>
                          <div>
                            <strong className="text-gray-900 font-bold block">{comp.name}</strong>
                            <span className="text-[10px] text-[#ff3b4e] block">{comp.category}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <strong className="text-gray-900 font-bold block">${comp.valuation >= 1000 ? `${(comp.valuation/1000).toFixed(1)}B` : `${comp.valuation}M`}</strong>
                          <span className="text-[10px] text-gray-400 block">${comp.fundingRaised}M raised</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <a 
                href={activeInvestor.website}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center py-2 bg-gray-900 hover:bg-gray-950 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                Launch Venture Relations Desk <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* DYNAMIC CHECK SPECULATOR */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
              <div className="p-1 w-7 h-7 rounded-lg bg-[#ff3b4e]/10 text-[#ff3b4e] flex items-center justify-center font-bold">🔮</div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 font-sans">Capital Check Speculator</h3>
                <p className="text-[11px] text-gray-400 leading-none">Simulate live check allocations based on fund parameters.</p>
              </div>
            </div>

            <form onSubmit={runSimulation} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-gray-600 font-medium">
                  <label className="font-bold text-gray-700">Target Entity Valuation: <span className="text-[#ff3b4e] font-sans font-semibold">${simValuation}M USD</span></label>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="10000" 
                  step="5"
                  value={simValuation}
                  onChange={(e) => setSimValuation(Number(e.target.value))}
                  className="w-full accent-[#ff3b4e] bg-gray-200 h-1 rounded-lg outline-hidden cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                  <span>$5M</span>
                  <span>$5B</span>
                  <span>$10B</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-gray-600 font-medium">
                  <label className="font-bold text-gray-700">Round Allocation Dilution: <span className="text-[#ff3b4e] font-sans font-semibold">{simPctRound}% sold</span></label>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="40" 
                  step="1"
                  value={simPctRound}
                  onChange={(e) => setSimPctRound(Number(e.target.value))}
                  className="w-full accent-[#ff3b4e] bg-gray-200 h-1 rounded-lg outline-hidden cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                  <span>5% Seed</span>
                  <span>20% Growth</span>
                  <span>40% Late Series</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-gray-600 font-medium">
                  <label className="font-bold text-gray-700">Lead Syndicate Share: <span className="text-[#ff3b4e] font-sans font-semibold">{simLeadShare}% check</span></label>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  step="5"
                  value={simLeadShare}
                  onChange={(e) => setSimLeadShare(Number(e.target.value))}
                  className="w-full accent-[#ff3b4e] bg-gray-200 h-1 rounded-lg outline-hidden cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                  <span>10% Syndicate</span>
                  <span>50% Anchor</span>
                  <span>80% Solus</span>
                </div>
              </div>
            </form>

            {simulationResult && (
              <div className="p-4 bg-gray-50 border border-gray-150 rounded-xl space-y-3.5 text-xs">
                <div className="grid grid-cols-2 gap-3 pb-3 border-b border-gray-100">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Estimated Check Size</span>
                    <strong className="text-base text-gray-900 font-sans font-extrabold block mt-0.5">${simulationResult.leadCheck}M</strong>
                    <span className="text-[9px] text-gray-500">Lead commitment</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Target Equity Stake</span>
                    <strong className="text-base text-[#ff3b4e] font-sans font-extrabold block mt-0.5">{simulationResult.equityOwnership}%</strong>
                    <span className="text-[9px] text-gray-500">Allocated stock</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 py-1 text-left text-[11px] text-gray-700">
                  <div>
                    <span className="text-gray-400">Total Round Size:</span> <strong className="font-semibold text-gray-900">${simulationResult.roundTotal}M</strong>
                  </div>
                  <div>
                    <span className="text-gray-400">Depletion Rate:</span> <strong className="font-semibold text-gray-900">{simulationResult.depletionIndex}% of fund</strong>
                  </div>
                </div>

                <p className="text-[11px] text-gray-600 leading-relaxed font-medium bg-white rounded-lg p-2.5 border border-gray-100 text-left flex items-start gap-1.5">
                  <Info className="w-5 h-5 text-[#ff3b4e] shrink-0 mt-0.5" />
                  <span>{simulationResult.commentary}</span>
                </p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* SECTION 4: LIVE FEED LEDGER */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-gray-950 font-sans flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-ping"></span>
            Live Funding & Rounds Commitments Feed
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">Real-time ledger entries detailing microchecks, Series validations, and absolute lead checks.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-gray-500">
            <thead className="text-[10px] text-gray-400 uppercase tracking-widest font-bold bg-gray-50/50 rounded-lg">
              <tr>
                <th scope="col" className="px-4 py-3 rounded-l-lg border-b border-gray-100">Deal Target</th>
                <th scope="col" className="px-4 py-3 border-b border-gray-100">Category</th>
                <th scope="col" className="px-4 py-3 border-b border-gray-100">Round Stage</th>
                <th scope="col" className="px-4 py-3 border-b border-gray-100">Check Size</th>
                <th scope="col" className="px-4 py-3 border-b border-gray-100">Lead Venture Hub</th>
                <th scope="col" className="px-4 py-3 rounded-r-lg border-b border-gray-100">Time-log</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {LIVE_FUNDING_FEED.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-gray-900 flex items-center gap-1.5">
                    <span className="p-1 px-1.5 bg-gray-50 rounded-md">🏢</span>
                    {item.company}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-0.5 text-[10px] font-semibold text-gray-600 bg-gray-100 rounded-md">{item.category}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-indigo-600">{item.stage}</td>
                  <td className="px-4 py-3.5 font-sans font-bold text-gray-950">${item.amount >= 1000 ? `${(item.amount/1000).toFixed(2)}B` : `${item.amount}M`}</td>
                  <td className="px-4 py-3.5 font-medium text-gray-800">{item.leadInvestor}</td>
                  <td className="px-4 py-3.5 font-mono text-[10px] text-gray-400">{item.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3 bg-gray-50 rounded-xl border border-gray-150 flex items-center justify-between text-[11px] text-gray-500 font-mono">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 inline" /> SEC Audit Status: 200 OK / VERIFIED
          </span>
          <span>Ledger Node: DEPLOYED-INTELLIGENCE_POOL</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. DEFAULT EXPORT (Next.js entry point)
// ==========================================

export default function FundingPage() {
  return (
    <div id="funding-platform-page-container" className="w-full space-y-8 animate-[fadeIn_0.2s_ease-out]">
      <FundingAnalytics />
    </div>
  );
}
