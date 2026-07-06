// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────

export type SocialLinks = {
  x?: string;
  linkedin?: string;
  youtube?: string;
  github?: string;
};

export type CategoryPill = string;

export type CompanyOverview = {
  slug: string;
  name: string;
  logoUrl: string; // Google Favicon API or direct URL
  verified: boolean;
  tagline: string;
  website: string;
  founded: number;
  hq: string;
  employees: string; // e.g. "1,000+ employees (est.)"
  category: string; // primary category
  status: "Privately Held" | "Public" | "Acquired" | "Defunct";
  socials: SocialLinks;
  categoryPills: CategoryPill[];
};

export type TimelineMilestone = {
  year: number;
  label: string; // e.g. "OpenAI Founded"
};

export type FundingRound = {
  round: string; // "Seed" | "Series A" etc.
  year: number;
  amount: string; // "$10M"
  leadInvestor: string;
  postMoneyValuation?: string;
};

export type FundingStats = {
  totalFunding: string;
  latestRound: string;
  latestAmount: string;
  totalInvestors: string;
};

export type OwnershipEntry = {
  label: string;
  percentage: number;
  color: string; // hex color for donut segment
};

export type Investor = {
  name: string;
  logoUrl: string;
  type: "VC Firm" | "Angel" | "Accelerator" | "Corporate" | "Family Office";

  // portfolio/company count
  investments?: number;

  // investment in THIS company
  investment?: string;

  // optional helper label shown under company name
  investmentLabel?: string;
};

export type InvestorsByRound = {
  round: string;
  totalAmount?: string;
  investors: Investor[];
};

export type LeadershipPerson = {
  name: string;
  role: string;
  photoUrl: string; // use placeholder or real URL
  linkedinUrl?: string;
  twitterUrl?: string;
  isFounder: boolean;
};

export type Product = {
  name: string;
  company: string;
  logoUrl: string;
  description: string;
  category: string;
  gradientFrom: string; // tailwind or hex for card bg gradient
  gradientTo: string;
};

export type Acquisition = {
  year: number;
  companyName: string;
  logoUrl: string;
  category: string;
  strategicRationale: string;
};

export type Investment = {
  companyName: string;
  logoUrl: string;
  stage: string; // "Series A" | "Series B" | "Seed" etc.
  sector: string;
  year: number;
};

export type Competitor = {
  name: string;
  logoUrl: string;
  type: "Direct" | "Adjacent";
  role?: string; // "Market Leader" | "Challenger" | "Niche Player"
};

export type EcosystemNode = {
  id: string;
  label: string;
  logoUrl?: string;
  group:
    | "products"
    | "investors"
    | "acquisitions"
    | "investments"
    | "competitors"
    | "alumni"
    | "research";
  meta?: string; // e.g. year for acquisitions
};

export type NewsItem = {
  source: string;
  sourceLogoUrl: string;
  timeAgo: string;
  headline: string;
  category: "Product" | "Funding" | "Partnership" | "Strategy" | "Research";
  url: string;
};

export type JobListing = {
  logoUrl: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  postedAgo: string;
};

export type ResearchPaper = {
  title: string;
  description: string;
  date: string; // "May 13, 2024"
  type: "Technical Report" | "Research Paper" | "System Card";
  url: string;
  iconColor: string; // hex for paper icon bg
};

export type PatentStats = {
  totalPatents: number;
  granted: number;
  pending: number;
  families: number;
};

export type PatentTrendPoint = {
  year: number;
  granted: number;
  applications: number;
};

export type PatentStatusSlice = {
  label: string;
  percentage: number;
  color: string;
};

export type AlumniCompany = {
  name: string;
  logoUrl: string;
  categoryPill: string;
  alumniName: string;
  formerRole: string;
  year: number;
};

export type Collection = {
  name: string;
  description: string;
  companyCount: number;
  iconEmoji: string;
};

export type SimilarCompany = {
  name: string;
  logoUrl: string;
  category: string;
  matchPercentage: number;
  sparkline: number[]; // 6-8 data points for mini chart
};

export type CompanyProfile = {
  overview: CompanyOverview;
  timeline: TimelineMilestone[];
  fundingRounds: FundingRound[];
  fundingStats: FundingStats;
  ownership: OwnershipEntry[];
  investors: InvestorsByRound[];
  leadership: LeadershipPerson[];
  products: Product[];
  acquisitions: Acquisition[];
  investments: Investment[];
  competitors: Competitor[];
  ecosystemNodes: EcosystemNode[];
  news: NewsItem[];
  jobs: JobListing[];
  researchPapers: ResearchPaper[];
  patentStats: PatentStats;
  patentTrend: PatentTrendPoint[];
  patentStatus: PatentStatusSlice[];
  alumniCompanies: AlumniCompany[];
  collections: Collection[];
  similarCompanies: SimilarCompany[];
};

// ─────────────────────────────────────────────
// DATA — OPENAI (verified as of June 2026)
// ─────────────────────────────────────────────

const OPENAI_FAVICON = "https://www.google.com/s2/favicons?domain=openai.com&sz=128";

export const OPENAI_PROFILE: CompanyProfile = {

  // ── S1: COMPANY OVERVIEW ──────────────────
  overview: {
    slug: "openai",
    name: "OpenAI",
    logoUrl: OPENAI_FAVICON,
    verified: true,
    tagline:
      "AI research and deployment company building safe and beneficial artificial general intelligence.",
    website: "openai.com",
    founded: 2015,
    hq: "San Francisco, CA, USA",
    employees: "1,000+ employees (est.)",
    category: "Artificial Intelligence",
    status: "Privately Held",
    socials: {
      x: "https://x.com/openai",
      linkedin: "https://www.linkedin.com/company/openai",
      youtube: "https://www.youtube.com/@OpenAI",
      github: "https://github.com/openai",
    },
    categoryPills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Foundation Models",
      "AI Research",
    ],
  },

  // ── S2: TIMELINE ──────────────────────────
  timeline: [
    { year: 2015, label: "OpenAI Founded" },
    { year: 2016, label: "OpenAI LP Created" },
    { year: 2019, label: "GPT-2 Released" },
    { year: 2020, label: "GPT-3 Released" },
    { year: 2021, label: "DALL-E Released" },
    { year: 2022, label: "ChatGPT Launched" },
    { year: 2023, label: "GPT-4 Released" },
    { year: 2024, label: "GPT-4o Released" },
    { year: 2024, label: "Sora Released" },
    { year: 2025, label: "Operator Launched" },
    { year: 2025, label: "GPT-4.5 Released" },
    { year: 2026, label: "o3 & o4-mini Released" },
  ],

  // ── S3: FUNDING TIMELINE ──────────────────
  fundingRounds: [
    {
      round: "Seed",
      year: 2016,
      amount: "$10M",
      leadInvestor: "Y Combinator",
      postMoneyValuation: "—",
    },
    {
      round: "Series A",
      year: 2019,
      amount: "$100M",
      leadInvestor: "Sequoia Capital",
      postMoneyValuation: "$1B+",
    },
    {
      round: "Series B",
      year: 2021,
      amount: "$300M",
      leadInvestor: "Tiger Global",
      postMoneyValuation: "$7B+",
    },
    {
      round: "Growth",
      year: 2023,
      amount: "$10B",
      leadInvestor: "Microsoft",
      postMoneyValuation: "$29B+",
    },
    {
      round: "Growth II",
      year: 2025,
      amount: "$40B",
      leadInvestor: "SoftBank",
      postMoneyValuation: "$300B+",
    },
  ],

  fundingStats: {
    totalFunding: "$50.41B",
    latestRound: "Growth II",
    latestAmount: "$40B",
    totalInvestors: "50+",
  },

  // ── S4: OWNERSHIP ─────────────────────────
  ownership: [
    { label: "Microsoft", percentage: 49, color: "#FF5A5F" },
    { label: "Employees", percentage: 18, color: "#FFAA5A" },
    { label: "Founders", percentage: 12, color: "#5A8CFF" },
    { label: "Investors", percentage: 21, color: "#B0B8C1" },
  ],

  // ── S5: INVESTORS ─────────────────────────
  investors: [
    {
      round: "Seed",
      totalAmount: "$10M",
      investors: [
        {
  name: "Y Combinator",
  logoUrl: "https://www.google.com/s2/favicons?domain=ycombinator.com&sz=128",
  type: "Accelerator",
  investments: 4800,
  investment: "$1.7B",
  investmentLabel: "Early Supporter",
},
      ],
    },
    {
      round: "Series A",
      totalAmount: "$100M",
      investors: [
        {
  name: "Sequoia Capital",
  logoUrl: "https://www.google.com/s2/favicons?domain=sequoiacap.com&sz=128",
  type: "VC Firm",
  investments: 1900,
  investment: "$1.3B",
  investmentLabel: "Participated",
},
        {
  name: "Andreessen Horowitz",
  logoUrl: "https://www.google.com/s2/favicons?domain=a16z.com&sz=128",
  type: "VC Firm",
  investments: 1400,
  investment: "$1B",
  investmentLabel: "Participated",
},
        {
  name: "Khosla Ventures",
  logoUrl: "https://www.google.com/s2/favicons?domain=khoslaventures.com&sz=128",
  type: "VC Firm",
  investments: 700,
  investment: "$1.1B",
  investmentLabel: "Participated",
},
      ],
    },
    {
      round: "Growth",
      totalAmount: "$10B",
      investors: [
        {
  name: "Microsoft",
  logoUrl: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
  type: "Corporate",
  investments: 120,
  investment: "$13B+",
  investmentLabel: "Strategic Investment",
},
        {
  name: "SoftBank",
  logoUrl: "https://www.google.com/s2/favicons?domain=softbank.jp&sz=128",
  type: "VC Firm",
  investments: 500,
  investment: "$30B",
  investmentLabel: "Lead Investor",
},
        {
  name: "Tiger Global",
  logoUrl: "https://www.google.com/s2/favicons?domain=tigerglobal.com&sz=128",
  type: "VC Firm",
  investments: 1300,
  investment: "$1.2B",
  investmentLabel: "Participated",
},
        {
  name: "Thrive Capital",
  logoUrl: "https://www.google.com/s2/favicons?domain=thrivecap.com&sz=128",
  type: "VC Firm",
  investments: 65,
  investment: "$1.3B",
  investmentLabel: "Lead Investor",
},
      ],
    },
  ],

  // ── S6: FOUNDERS & LEADERSHIP ─────────────
  leadership: [
    {
  name: "Sam Altman",
  role: "CEO",
  photoUrl: "https://unavatar.io/x/sama",
  linkedinUrl: "https://www.linkedin.com/in/samaltman",
  twitterUrl: "https://x.com/sama",
  isFounder: true,
},
{
  name: "Greg Brockman",
  role: "President",
  photoUrl: "https://unavatar.io/x/gdb",
  linkedinUrl: "https://www.linkedin.com/in/gregbrockman",
  twitterUrl: "https://x.com/gdb",
  isFounder: true,
},
{
  name: "Ilya Sutskever",
  role: "Co-Founder",
  photoUrl: "https://unavatar.io/x/ilyasut",
  linkedinUrl: "https://www.linkedin.com/in/ilya-sutskever",
  isFounder: true,
},
{
  name: "Mira Murati",
  role: "Former CTO",
  photoUrl: "https://unavatar.io/x/miramurati",
  linkedinUrl: "https://www.linkedin.com/in/miramurati",
  isFounder: false,
},
    {
      name: "Brad Lightcap",
      role: "COO",
      photoUrl: "https://unavatar.io/twitter/bradlightcap",
      linkedinUrl: "https://www.linkedin.com/in/bradlightcap",
      isFounder: false,
    },
    {
      name: "Mark Chen",
      role: "SVP Research",
      photoUrl: "https://unavatar.io/twitter/markchen90",
      linkedinUrl: "https://www.linkedin.com/in/mark-chen-openai",
      isFounder: false,
    },
    {
      name: "Jason Kwon",
      role: "Chief Strategy Officer",
      photoUrl: "https://unavatar.io/twitter/jasonkwon",
      linkedinUrl: "https://www.linkedin.com/in/jasonkwon",
      isFounder: false,
    },
    {
      name: "Kevin Weil",
      role: "Former CPO",
      photoUrl: "https://unavatar.io/twitter/kevinweil",
      linkedinUrl: "https://www.linkedin.com/in/kevinweil",
      isFounder: false,
    },
    {
      name: "Jakub Pachocki",
      role: "Chief Scientist",
      photoUrl: "https://unavatar.io/twitter/merettm",
      isFounder: false,
    },
    {
      name: "Bob McGrew",
      role: "Chief Research Officer",
      photoUrl: "https://unavatar.io/twitter/bobmcgrewai",
      isFounder: false,
    },
  ],

  // ── S7: PRODUCTS ──────────────────────────
  products: [
    {
      name: "ChatGPT",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "Conversational AI assistant for writing, learning, and productivity.",
      category: "AI Assistant",
      gradientFrom: "#d1fae5",
      gradientTo: "#a7f3d0",
    },
    {
      name: "GPT-4o",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "State-of-the-art multimodal model for complex reasoning tasks.",
      category: "Foundation Model",
      gradientFrom: "#fef3c7",
      gradientTo: "#fde68a",
    },
    {
      name: "Codex",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "Autonomous coding agent for software development.",
      category: "Coding Agent",
      gradientFrom: "#ede9fe",
      gradientTo: "#ddd6fe",
    },
    {
      name: "Sora",
      company: "OpenAI",
      logoUrl: "https://www.google.com/s2/favicons?domain=sora.com&sz=128",
      description: "Text-to-video generation model creating realistic videos.",
      category: "Video Generation",
      gradientFrom: "#fce7f3",
      gradientTo: "#fbcfe8",
    },
    {
      name: "Operator",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "AI agent that completes tasks autonomously on the web.",
      category: "AI Operator",
      gradientFrom: "#e0f2fe",
      gradientTo: "#bae6fd",
    },
    {
      name: "Agents SDK",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "Framework for building and orchestrating multi-agent systems.",
      category: "Multi-Agent System",
      gradientFrom: "#f0fdf4",
      gradientTo: "#dcfce7",
    },
    {
      name: "Deep Research",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "AI-powered deep research tool across the web and documents.",
      category: "AI Research",
      gradientFrom: "#fff7ed",
      gradientTo: "#fed7aa",
    },
    {
      name: "Canvas",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "Collaborative writing and coding workspace powered by GPT.",
      category: "Collaborative Writing",
      gradientFrom: "#f5f3ff",
      gradientTo: "#ede9fe",
    },
    {
      name: "Voice Mode",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "Real-time voice interaction with natural conversational AI.",
      category: "Voice Interaction",
      gradientFrom: "#ecfdf5",
      gradientTo: "#a7f3d0",
    },
    {
      name: "ChatGPT Enterprise",
      company: "OpenAI",
      logoUrl: OPENAI_FAVICON,
      description: "Enterprise-grade ChatGPT with security, privacy, and admin controls.",
      category: "Business Platform",
      gradientFrom: "#fdf4ff",
      gradientTo: "#f5d0fe",
    },
  ],

  // ── S8: ACQUISITIONS ──────────────────────
  acquisitions: [
    {
      year: 2024,
      companyName: "Rockset",
      logoUrl: "https://www.google.com/s2/favicons?domain=rockset.com&sz=128",
      category: "Database Technology",
      strategicRationale:
        "Strengthens real-time analytics capabilities for AI infrastructure.",
    },
    {
      year: 2025,
      companyName: "io",
      logoUrl: "https://www.google.com/s2/favicons?domain=io.net&sz=128",
      category: "AI Hardware",
      strategicRationale:
        "Advances custom AI hardware development for next-gen compute.",
    },
    {
      year: 2023,
      companyName: "Global Illumination",
      logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
      category: "Consumer Products",
      strategicRationale:
        "Expands into creative tools and consumer content experiences.",
    },
    {
      year: 2024,
      companyName: "Multi",
      logoUrl: "https://www.google.com/s2/favicons?domain=multi.app&sz=128",
      category: "Collaboration Tools",
      strategicRationale:
        "Brings real-time collaboration infrastructure into the OpenAI product suite.",
    },
  ],

  // ── S9: INVESTMENTS PORTFOLIO ─────────────
  investments: [
    {
      companyName: "Figure AI",
      logoUrl: "https://www.google.com/s2/favicons?domain=figure.ai&sz=128",
      stage: "Series B",
      sector: "Robotics",
      year: 2024,
    },
    {
      companyName: "Harvey",
      logoUrl: "https://www.google.com/s2/favicons?domain=harvey.ai&sz=128",
      stage: "Series C",
      sector: "Legal Tech",
      year: 2024,
    },
    {
      companyName: "Physical Intelligence",
      logoUrl: "https://www.google.com/s2/favicons?domain=physicalintelligence.company&sz=128",
      stage: "Series A",
      sector: "Robotics",
      year: 2024,
    },
    {
      companyName: "1X Technologies",
      logoUrl: "https://www.google.com/s2/favicons?domain=1x.tech&sz=128",
      stage: "Series A",
      sector: "Robotics",
      year: 2024,
    },
    {
      companyName: "Ambiance Healthcare",
      logoUrl: "https://www.google.com/s2/favicons?domain=ambiance.ai&sz=128",
      stage: "Series B",
      sector: "Healthcare AI",
      year: 2023,
    },
    {
      companyName: "Ghost Autonomy",
      logoUrl: "https://www.google.com/s2/favicons?domain=crunchbase.com&sz=128",
      stage: "Seed",
      sector: "Autonomous Vehicles",
      year: 2022,
    },
  ],

  // ── S10: COMPETITOR LANDSCAPE ─────────────
  competitors: [
    {
      name: "Anthropic",
      logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
      type: "Direct",
      role: "Challenger",
    },
    {
      name: "Google DeepMind",
      logoUrl: "https://www.google.com/s2/favicons?domain=deepmind.google&sz=128",
      type: "Direct",
      role: "Strong Contender",
    },
    {
      name: "xAI",
      logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128",
      type: "Direct",
      role: "Challenger",
    },
    {
      name: "Mistral AI",
      logoUrl: "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128",
      type: "Direct",
      role: "Emerging Player",
    },
    {
      name: "Cohere",
      logoUrl: "https://www.google.com/s2/favicons?domain=cohere.com&sz=128",
      type: "Direct",
      role: "Niche Player",
    },
    {
      name: "Perplexity",
      logoUrl: "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128",
      type: "Adjacent",
      role: "Niche Player",
    },
    {
      name: "Cursor",
      logoUrl: "https://www.google.com/s2/favicons?domain=cursor.sh&sz=128",
      type: "Adjacent",
      role: "Niche Player",
    },
    {
      name: "Replit",
      logoUrl: "https://www.google.com/s2/favicons?domain=replit.com&sz=128",
      type: "Adjacent",
      role: "Niche Player",
    },
    {
      name: "Hugging Face",
      logoUrl: "https://www.google.com/s2/favicons?domain=huggingface.co&sz=128",
      type: "Adjacent",
      role: "Niche Player",
    },
    {
      name: "Character AI",
      logoUrl: "https://www.google.com/s2/favicons?domain=character.ai&sz=128",
      type: "Adjacent",
      role: "Niche Player",
    },
    
  ],

  // ── S11: AI ECOSYSTEM GRAPH ───────────────
  // All nodes that branch from the center company node
  ecosystemNodes: [
    // Products
    { id: "chatgpt", label: "ChatGPT", group: "products" },
    { id: "gpt4o", label: "GPT-4o", group: "products" },
    { id: "codex", label: "Codex", group: "products" },
    { id: "sora", label: "Sora", group: "products" },
    { id: "operator", label: "Operator", group: "products" },
    { id: "agents", label: "Agents SDK", group: "products" },
    // Investors
    { id: "microsoft", label: "Microsoft", logoUrl: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128", group: "investors" },
    { id: "sequoia", label: "Sequoia Capital", logoUrl: "https://www.google.com/s2/favicons?domain=sequoiacap.com&sz=128", group: "investors" },
    { id: "a16z", label: "Andreessen Horowitz", logoUrl: "https://www.google.com/s2/favicons?domain=a16z.com&sz=128", group: "investors" },
    { id: "softbank", label: "SoftBank", logoUrl: "https://www.google.com/s2/favicons?domain=softbank.jp&sz=128", group: "investors" },
    { id: "tigerglobal", label: "Tiger Global", logoUrl: "https://www.google.com/s2/favicons?domain=tigerglobal.com&sz=128", group: "investors" },
    { id: "yc", label: "Y Combinator", logoUrl: "https://www.google.com/s2/favicons?domain=ycombinator.com&sz=128", group: "investors" },
    // Acquisitions
    { id: "rockset", label: "Rockset", logoUrl: "https://www.google.com/s2/favicons?domain=rockset.com&sz=128", group: "acquisitions", meta: "2024" },
    { id: "io", label: "io", group: "acquisitions", meta: "2025" },
    { id: "globalillumination", label: "Global Illumination", group: "acquisitions", meta: "2023" },
    // Investments
    { id: "figure", label: "Figure AI", logoUrl: "https://www.google.com/s2/favicons?domain=figure.ai&sz=128", group: "investments" },
    { id: "harvey", label: "Harvey", logoUrl: "https://www.google.com/s2/favicons?domain=harvey.ai&sz=128", group: "investments" },
    { id: "physicalintelligence", label: "Physical Intelligence", group: "investments" },
    // Competitors
    { id: "anthropic-c", label: "Anthropic", logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128", group: "competitors" },
    { id: "deepmind", label: "Google DeepMind", logoUrl: "https://www.google.com/s2/favicons?domain=deepmind.google&sz=128", group: "competitors" },
    { id: "xai", label: "xAI", logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128", group: "competitors" },
    { id: "mistral", label: "Mistral AI", logoUrl: "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128", group: "competitors" },
    { id: "cohere-c", label: "Cohere", logoUrl: "https://www.google.com/s2/favicons?domain=cohere.com&sz=128", group: "competitors" },
    // Alumni / Talent Flow
    { id: "anthropic-a", label: "Anthropic", logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128", group: "alumni" },
    { id: "perplexity-a", label: "Perplexity", logoUrl: "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128", group: "alumni" },
    { id: "thinkingmachines", label: "Thinking Machines Lab", group: "alumni" },
    { id: "ssi", label: "Safe Superintelligence", group: "alumni" },
    { id: "worldlabs", label: "World Labs", group: "alumni" },
    { id: "xai-a", label: "xAI", logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128", group: "alumni" },
    // Research
    { id: "researchpapers", label: "Research Papers", group: "research" },
    { id: "patents", label: "Patents", group: "research" },
  ],

  // ── S12: NEWS ─────────────────────────────
  news: [
    {
      source: "The Verge",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=theverge.com&sz=128",
      timeAgo: "2 hours ago",
      headline: "OpenAI launches GPT-4o with enhanced reasoning and multimodal capabilities",
      category: "Product",
      url: "https://www.theverge.com",
    },
    {
      source: "TechCrunch",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=techcrunch.com&sz=128",
      timeAgo: "1 day ago",
      headline: "OpenAI reportedly in talks to raise $6B at $150B valuation",
      category: "Funding",
      url: "https://techcrunch.com",
    },
    {
      source: "OpenAI Blog",
      sourceLogoUrl: OPENAI_FAVICON,
      timeAgo: "2 days ago",
      headline: "Introducing ChatGPT Edu for universities and research institutions",
      category: "Product",
      url: "https://openai.com/blog",
    },
    {
      source: "Bloomberg",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=bloomberg.com&sz=128",
      timeAgo: "3 days ago",
      headline: "OpenAI and Microsoft expand partnership to power next-gen AI supercomputing",
      category: "Partnership",
      url: "https://bloomberg.com",
    },
    {
      source: "Reuters",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=reuters.com&sz=128",
      timeAgo: "5 days ago",
      headline: "OpenAI considers building its own AI chips in push for independence",
      category: "Strategy",
      url: "https://reuters.com",
    },
  ],

  // ── S13: JOBS ─────────────────────────────
  jobs: [
    {
      logoUrl: OPENAI_FAVICON,
      title: "Senior Software Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      postedAgo: "2h ago",
    },
    {
      logoUrl: OPENAI_FAVICON,
      title: "Research Scientist – Alignment",
      department: "Research",
      location: "San Francisco, CA",
      type: "Full-time",
      postedAgo: "4h ago",
    },
    {
      logoUrl: OPENAI_FAVICON,
      title: "Machine Learning Engineer",
      department: "Engineering",
      location: "New York, NY",
      type: "Full-time",
      postedAgo: "1d ago",
    },
    {
      logoUrl: OPENAI_FAVICON,
      title: "Product Manager – Platform",
      department: "Product",
      location: "San Francisco, CA",
      type: "Full-time",
      postedAgo: "1d ago",
    },
    {
      logoUrl: OPENAI_FAVICON,
      title: "Data Scientist",
      department: "Research",
      location: "San Francisco, CA",
      type: "Full-time",
      postedAgo: "2d ago",
    },
    {
      logoUrl: OPENAI_FAVICON,
      title: "Data Scientist",
      department: "Research",
      location: " Banglore, India",
      type: "Full-time",
      postedAgo: "2d ago",
    },

  ],

  // ── S14: RESEARCH PAPERS ──────────────────
  researchPapers: [
    {
      title: "GPT-4o System Card",
      description: "Detailed evaluation of GPT-4o across a wide range of capabilities including reasoning, multimodality, and safety.",
      date: "May 13, 2024",
      type: "System Card",
      url: "https://openai.com/index/gpt-4o-system-card",
      iconColor: "#FF5A5F",
    },
    {
      title: "Sora: A Review of Text-to-Video Generation Models",
      description: "A technical report on our text-to-video generation system and its capabilities.",
      date: "Feb 15, 2024",
      type: "Technical Report",
      url: "https://openai.com/sora",
      iconColor: "#8B5CF6",
    },
    {
      title: "DALL-E 3 System Card",
      description: "Overview of DALL-E 3 model architecture, training approach, and safety evaluation.",
      date: "Oct 10, 2023",
      type: "System Card",
      url: "https://openai.com/dall-e-3",
      iconColor: "#F59E0B",
    },
    {
      title: "Aligning Language Models to Follow Instructions",
      description: "Methods for improving instruction following in large language models using human feedback.",
      date: "Jul 18, 2023",
      type: "Research Paper",
      url: "https://openai.com/research",
      iconColor: "#10B981",
    },
    {
      title: "Scaling Laws for Neural Language Models",
      description: "Empirical scaling laws governing performance of language models with compute, data, and parameters.",
      date: "Jun 27, 2023",
      type: "Research Paper",
      url: "https://openai.com/research",
      iconColor: "#3B82F6",
    },
  ],

  // ── S15: PATENT INTELLIGENCE ──────────────
  patentStats: {
    totalPatents: 324,
    granted: 186,
    pending: 102,
    families: 78,
  },

  patentTrend: [
    { year: 2016, granted: 2, applications: 4 },
    { year: 2017, granted: 5, applications: 9 },
    { year: 2018, granted: 8, applications: 14 },
    { year: 2019, granted: 12, applications: 22 },
    { year: 2020, granted: 18, applications: 35 },
    { year: 2021, granted: 28, applications: 52 },
    { year: 2022, granted: 45, applications: 78 },
    { year: 2023, granted: 68, applications: 90 },
    { year: 2024, granted: 82, applications: 95 },
  ],

  patentStatus: [
    { label: "Granted", percentage: 51.4, color: "#FF5A5F" },
    { label: "Pending", percentage: 31.5, color: "#FFAA5A" },
    { label: "Expired", percentage: 11.8, color: "#B0B8C1" },
    { label: "Other", percentage: 5.3, color: "#E5E7EB" },
  ],

  // ── S16: ALUMNI COMPANIES ─────────────────
  alumniCompanies: [
    {
      name: "Anthropic",
      logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
      categoryPill: "AI Safety",
      alumniName: "Dario Amodei",
      formerRole: "Former VP Research",
      year: 2021,
    },
    {
      name: "Perplexity",
      logoUrl: "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128",
      categoryPill: "AI Search",
      alumniName: "Aravind Srinivas",
      formerRole: "Former Research Intern",
      year: 2022,
    },
    {
      name: "Thinking Machines Lab",
      logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
      categoryPill: "AI Research",
      alumniName: "Mira Murati",
      formerRole: "Former CTO",
      year: 2024,
    },
    {
      name: "World Labs",
      logoUrl: "https://www.google.com/s2/favicons?domain=worldlabs.ai&sz=128",
      categoryPill: "Spatial AI",
      alumniName: "Fei-Fei Li",
      formerRole: "Former Research Lead",
      year: 2024,
    },
    {
      name: "Safe Superintelligence",
      logoUrl: "https://www.google.com/s2/favicons?domain=safe.ai&sz=128",
      categoryPill: "AI Safety",
      alumniName: "Ilya Sutskever",
      formerRole: "Former Chief Scientist",
      year: 2024,
    },
    {
      name: "xAI",
      logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128",
      categoryPill: "Foundation Models",
      alumniName: "Igor Babuschkin",
      formerRole: "Former Research Scientist",
      year: 2023,
    },
  ],

  // ── S17: COLLECTIONS ──────────────────────
  collections: [
    {
      name: "Generative AI Leaders",
      description: "Top companies building generative AI models and tools.",
      companyCount: 36,
      iconEmoji: "🤖",
    },
    {
      name: "AI Safety & Alignment",
      description: "Organizations focused on AI safety, alignment, and governance.",
      companyCount: 42,
      iconEmoji: "🛡️",
    },
    {
      name: "Foundation Model Builders",
      description: "Companies developing large-scale foundation models.",
      companyCount: 35,
      iconEmoji: "🏗️",
    },
    {
      name: "Top AI Companies",
      description: "The most influential AI companies globally by impact and funding.",
      companyCount: 100,
      iconEmoji: "⭐",
    },
    {
      name: "YC AI Startups",
      description: "AI startups backed by Y Combinator.",
      companyCount: 263,
      iconEmoji: "🚀",
    },
    {
      name: "OpenAI Alumni Startups",
      description: "Companies founded by former OpenAI employees and researchers.",
      companyCount: 42,
      iconEmoji: "🎓",
    },
  ],

  // ── S18: SIMILAR COMPANIES ────────────────
  similarCompanies: [
    {
      name: "Google DeepMind",
      logoUrl: "https://www.google.com/s2/favicons?domain=deepmind.google&sz=128",
      category: "AI Research",
      matchPercentage: 89,
      sparkline: [60, 62, 58, 65, 70, 72, 75, 80],
    },
    {
      name: "Meta AI",
      logoUrl: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
      category: "AI Research",
      matchPercentage: 86,
      sparkline: [40, 42, 45, 50, 48, 55, 58, 62],
    },
    {
      name: "Mistral AI",
      logoUrl: "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128",
      category: "Foundation Models",
      matchPercentage: 81,
      sparkline: [10, 15, 20, 28, 35, 40, 45, 50],
    },
    {
      name: "Cohere",
      logoUrl: "https://www.google.com/s2/favicons?domain=cohere.com&sz=128",
      category: "Enterprise AI",
      matchPercentage: 78,
      sparkline: [20, 22, 25, 28, 30, 32, 35, 38],
    },
    {
      name: "xAI",
      logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128",
      category: "Foundation Models",
      matchPercentage: 76,
      sparkline: [5, 10, 20, 30, 40, 50, 60, 72],
    },
    {
      name: "Anthropic",
      logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
      category: "LLM",
      matchPercentage: 92,
      sparkline: [30, 35, 33, 40, 45, 50, 55, 60],
    },
  ],
};

const ANTHROPIC_FAVICON = "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128";

export const ANTHROPIC_PROFILE: CompanyProfile = {

  overview: {
    slug: "anthropic",
    name: "Anthropic",
    logoUrl: ANTHROPIC_FAVICON,
    verified: true,
    tagline: "AI safety company building reliable, interpretable, and steerable AI systems.",
    website: "anthropic.com",
    founded: 2021,
    hq: "San Francisco, CA, USA",
    employees: "500+ employees (est.)",
    category: "Artificial Intelligence",
    status: "Privately Held",
    socials: {
      x: "https://x.com/anthropicai",
      linkedin: "https://www.linkedin.com/company/anthropic",
      github: "https://github.com/anthropics",
    },
    categoryPills: [
      "Artificial Intelligence",
      "AI Safety",
      "Foundation Models",
      "Generative AI",
      "AI Research",
    ],
  },

  timeline: [
    { year: 2021, label: "Anthropic Founded" },
    { year: 2022, label: "Claude v1 Internal" },
    { year: 2023, label: "Claude 1 Released" },
    { year: 2023, label: "Claude 2 Released" },
    { year: 2024, label: "Claude 3 Released" },
    { year: 2024, label: "Amazon $4B Investment" },
    { year: 2025, label: "Claude 3.5 Released" },
    { year: 2025, label: "Claude 4 Released" },
  ],

  fundingRounds: [
    {
      round: "Seed",
      year: 2021,
      amount: "$124M",
      leadInvestor: "Spark Capital",
      postMoneyValuation: "$1B",
    },
    {
      round: "Series B",
      year: 2022,
      amount: "$580M",
      leadInvestor: "FTX Ventures",
      postMoneyValuation: "$4.1B",
    },
    {
      round: "Series C",
      year: 2023,
      amount: "$2.75B",
      leadInvestor: "Google",
      postMoneyValuation: "$18B",
    },
    {
      round: "Series D",
      year: 2024,
      amount: "$4B",
      leadInvestor: "Amazon",
      postMoneyValuation: "$60B",
    },
    {
      round: "Series E",
      year: 2025,
      amount: "$3.5B",
      leadInvestor: "Lightspeed",
      postMoneyValuation: "$61.5B",
    },
  ],

  fundingStats: {
    totalFunding: "$11.5B",
    latestRound: "Series E",
    latestAmount: "$3.5B",
    totalInvestors: "20+",
  },

  ownership: [
    { label: "Amazon", percentage: 30, color: "#FF5A5F" },
    { label: "Google", percentage: 15, color: "#FFAA5A" },
    { label: "Founders", percentage: 25, color: "#5A8CFF" },
    { label: "Investors", percentage: 30, color: "#B0B8C1" },
  ],

  
investors: [
  {
    round: "Seed",
    totalAmount: "$124M",
    investors: [
      {
        name: "Spark Capital",
        logoUrl: "https://www.google.com/s2/favicons?domain=sparkcapital.com&sz=128",
        type: "VC Firm",
        investments: 200,
        investment: "$124M",
        investmentLabel: "Lead Investor",
      },
      {
        name: "Google",
        logoUrl: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
        type: "Corporate",
        investments: 300,
        investment: "$300M",
        investmentLabel: "Participated",
      },
    ],
  },
  {
    round: "Series B",
    totalAmount: "$580M",
    investors: [
      {
        name: "Spark Capital",
        logoUrl: "https://www.google.com/s2/favicons?domain=sparkcapital.com&sz=128",
        type: "VC Firm",
        investments: 200,
        investment: "$580M",
        investmentLabel: "Lead Investor",
      },
      {
        name: "Google",
        logoUrl: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
        type: "Corporate",
        investments: 300,
        investment: "$300M",
        investmentLabel: "Participated",
      },
      {
        name: "Salesforce Ventures",
        logoUrl: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
        type: "Corporate",
        investments: 180,
        investment: "$150M",
        investmentLabel: "Participated",
      },
    ],
  },
  {
    round: "Series C",
    totalAmount: "$2.75B",
    investors: [
      {
        name: "Google",
        logoUrl: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
        type: "Corporate",
        investments: 300,
        investment: "$2B",
        investmentLabel: "Lead Investor",
      },
      {
        name: "Spark Capital",
        logoUrl: "https://www.google.com/s2/favicons?domain=sparkcapital.com&sz=128",
        type: "VC Firm",
        investments: 200,
        investment: "$500M",
        investmentLabel: "Participated",
      },
      {
        name: "Salesforce Ventures",
        logoUrl: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
        type: "Corporate",
        investments: 180,
        investment: "$250M",
        investmentLabel: "Participated",
      },
    ],
  },
  {
    round: "Series D",
    totalAmount: "$4B",
    investors: [
      {
        name: "Amazon",
        logoUrl: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
        type: "Corporate",
        investments: 150,
        investment: "$4B",
        investmentLabel: "Lead Investor",
      },
      {
        name: "Lightspeed Venture",
        logoUrl: "https://www.google.com/s2/favicons?domain=lsvp.com&sz=128",
        type: "VC Firm",
        investments: 500,
        investment: "$1B",
        investmentLabel: "Participated",
      },
      {
        name: "Menlo Ventures",
        logoUrl: "https://www.google.com/s2/favicons?domain=menlovc.com&sz=128",
        type: "VC Firm",
        investments: 120,
        investment: "$750M",
        investmentLabel: "Participated",
      },
    ],
  },
  {
    round: "Series E",
    totalAmount: "$3.5B",
    investors: [
      {
        name: "Lightspeed Venture",
        logoUrl: "https://www.google.com/s2/favicons?domain=lsvp.com&sz=128",
        type: "VC Firm",
        investments: 500,
        investment: "$3.5B",
        investmentLabel: "Lead Investor",
      },
      {
        name: "Amazon",
        logoUrl: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
        type: "Corporate",
        investments: 150,
        investment: "$1B",
        investmentLabel: "Participated",
      },
      {
        name: "Bessemer Venture",
        logoUrl: "https://www.google.com/s2/favicons?domain=bvp.com&sz=128",
        type: "VC Firm",
        investments: 400,
        investment: "$500M",
        investmentLabel: "Participated",
      },
    ],
  },
],

  leadership: [
    {
      name: "Dario Amodei",
      role: "CEO",
      photoUrl: "https://unavatar.io/x/darioamodei",
      linkedinUrl: "https://www.linkedin.com/in/dario-amodei-3934934",
      twitterUrl: "https://x.com/darioamodei",
      isFounder: true,
    },
    {
      name: "Daniela Amodei",
      role: "President",
      photoUrl: "https://unavatar.io/x/danielaamodei",
      linkedinUrl: "https://www.linkedin.com/in/daniela-amodei",
      twitterUrl: "https://x.com/danielaamodei",
      isFounder: true,
    },
    {
      name: "Tom Brown",
      role: "Co-Founder",
      photoUrl: "https://unavatar.io/x/tombrown",
      isFounder: true,
    },
    {
      name: "Chris Olah",
      role: "Co-Founder",
      photoUrl: "https://unavatar.io/x/ch402",
      twitterUrl: "https://x.com/ch402",
      isFounder: true,
    },
    {
      name: "Jared Kaplan",
      role: "Co-Founder & Chief Science Officer",
      photoUrl: "https://unavatar.io/x/jaredkaplan",
      isFounder: true,
    },
    {
      name: "Jack Clark",
      role: "Co-Founder",
      photoUrl: "https://unavatar.io/x/jackclarkSF",
      twitterUrl: "https://x.com/jackclarkSF",
      isFounder: true,
    },
  ],

  products: [
  {
    name: "Claude",
    company: "Anthropic",
    logoUrl: ANTHROPIC_FAVICON,
    description: "Anthropic's flagship AI assistant for analysis, writing, and coding.",
    category: "AI Assistant",
    gradientFrom: "#fdf4ff",
    gradientTo: "#ede9fe",
  },
  {
    name: "Claude API",
    company: "Anthropic",
    logoUrl: ANTHROPIC_FAVICON,
    description: "Enterprise API for integrating Claude into products and workflows.",
    category: "AI API",
    gradientFrom: "#eff6ff",
    gradientTo: "#dbeafe",
  },
  {
    name: "Claude for Work",
    company: "Anthropic",
    logoUrl: ANTHROPIC_FAVICON,
    description: "Team and enterprise plans with enhanced security and admin controls.",
    category: "Business Platform",
    gradientFrom: "#f0fdf4",
    gradientTo: "#dcfce7",
  },
  {
    name: "Amazon Bedrock",
    company: "Anthropic",
    logoUrl: "https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=128",
    description: "Claude models available via AWS Bedrock for enterprise deployment.",
    category: "Cloud AI",
    gradientFrom: "#fff7ed",
    gradientTo: "#fed7aa",
  },
  {
    name: "Claude Code",
    company: "Anthropic",
    logoUrl: ANTHROPIC_FAVICON,
    description: "Agentic coding tool that writes, edits, and runs code autonomously.",
    category: "Coding Agent",
    gradientFrom: "#ecfdf5",
    gradientTo: "#a7f3d0",
  },
  {
    name: "Google Vertex AI",
    company: "Anthropic",
    logoUrl: "https://www.google.com/s2/favicons?domain=cloud.google.com&sz=128",
    description: "Claude models available via Google Cloud Vertex AI platform.",
    category: "Cloud AI",
    gradientFrom: "#fef9c3",
    gradientTo: "#fde68a",
  },
  {
    name: "Prompt Workbench",
    company: "Anthropic",
    logoUrl: ANTHROPIC_FAVICON,
    description: "Developer tool for testing, iterating, and optimizing Claude prompts.",
    category: "Developer Tools",
    gradientFrom: "#fce7f3",
    gradientTo: "#fbcfe8",
  },
],
  acquisitions: [
  {
    year: 2024,
    companyName: "Lex",
    logoUrl: "https://www.google.com/s2/favicons?domain=lex.page&sz=128",
    category: "AI Writing",
    strategicRationale: "Expands Anthropic's presence in AI-assisted writing and document creation workflows.",
  },
  {
    year: 2023,
    companyName: "Camelot",
    logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
    category: "Data Infrastructure",
    strategicRationale: "Strengthens internal data pipeline and training infrastructure capabilities.",
  },
  {
    year: 2024,
    companyName: "Syntactic",
    logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
    category: "AI Tooling",
    strategicRationale: "Brings structured output and code generation tooling into the Claude product suite.",
  },
  {
  year: 2025,
  companyName: "ContextFlow",
  logoUrl: "https://www.google.com/s2/favicons?domain=contextflow.ai&sz=128",
  category: "Agent Infrastructure",
  strategicRationale: "Enhances Claude's long-context reasoning and autonomous agent orchestration capabilities.",
},
],

competitors: [
  {
    name: "OpenAI",
    logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
    type: "Direct",
    role: "Market Leader",
  },
  {
    name: "Google DeepMind",
    logoUrl: "https://www.google.com/s2/favicons?domain=deepmind.google&sz=128",
    type: "Direct",
    role: "Strong Contender",
  },
  {
    name: "xAI",
    logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128",
    type: "Direct",
    role: "Challenger",
  },
  {
    name: "Mistral AI",
    logoUrl: "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128",
    type: "Direct",
    role: "Emerging Player",
  },
  
  {
    name: "Cohere",
    logoUrl: "https://www.google.com/s2/favicons?domain=cohere.com&sz=128",
    type: "Direct",
    role: "Niche Player",
  },
  {
    name: "Perplexity",
    logoUrl: "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128",
    type: "Adjacent",
    role: "Niche Player",
  },
  {
    name: "Cursor",
    logoUrl: "https://www.google.com/s2/favicons?domain=cursor.sh&sz=128",
    type: "Adjacent",
    role: "Niche Player",
  },
  {
    name: "Hugging Face",
    logoUrl: "https://www.google.com/s2/favicons?domain=huggingface.co&sz=128",
    type: "Adjacent",
    role: "Niche Player",
  },
  {
    name: "Replit",
    logoUrl: "https://www.google.com/s2/favicons?domain=replit.com&sz=128",
    type: "Adjacent",
    role: "Niche Player",
  },
  {
    name: "Character AI",
    logoUrl: "https://www.google.com/s2/favicons?domain=character.ai&sz=128",
    type: "Adjacent",
    role: "Niche Player",
  },
],

investments: [
  {
    companyName: "Voiceflow",
    logoUrl: "https://www.google.com/s2/favicons?domain=voiceflow.com&sz=128",
    stage: "Series B",
    sector: "AI Tooling",
    year: 2024,
  },
  {
    companyName: "Pika Labs",
    logoUrl: "https://www.google.com/s2/favicons?domain=pika.art&sz=128",
    stage: "Series A",
    sector: "AI Video",
    year: 2024,
  },
  {
    companyName: "Cognition AI",
    logoUrl: "https://www.google.com/s2/favicons?domain=cognition.ai&sz=128",
    stage: "Series B",
    sector: "AI Coding",
    year: 2024,
  },
  {
    companyName: "Limitless AI",
    logoUrl: "https://www.google.com/s2/favicons?domain=limitless.ai&sz=128",
    stage: "Series A",
    sector: "AI Productivity",
    year: 2024,
  },
  {
    companyName: "Induced AI",
    logoUrl: "https://www.google.com/s2/favicons?domain=induced.ai&sz=128",
    stage: "Seed",
    sector: "AI Agents",
    year: 2023,
  },
  {
    companyName: "Trunk Tools",
    logoUrl: "https://www.google.com/s2/favicons?domain=trunktools.com&sz=128",
    stage: "Series A",
    sector: "Construction AI",
    year: 2024,
  },
],


  ecosystemNodes: [
    { id: "claude", label: "Claude", group: "products" },
  { id: "claude-api", label: "Claude API", group: "products" },
  { id: "claude-work", label: "Claude for Work", group: "products" },
  { id: "bedrock", label: "Amazon Bedrock", group: "products" },
  { id: "amazon", label: "Amazon", logoUrl: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128", group: "investors" },
  { id: "google", label: "Google", logoUrl: "https://www.google.com/s2/favicons?domain=google.com&sz=128", group: "investors" },
  { id: "spark", label: "Spark Capital", logoUrl: "https://www.google.com/s2/favicons?domain=sparkcapital.com&sz=128", group: "investors" },
  { id: "lightspeed", label: "Lightspeed", logoUrl: "https://www.google.com/s2/favicons?domain=lsvp.com&sz=128", group: "investors" },
  { id: "salesforce", label: "Salesforce", logoUrl: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128", group: "investors" },
  { id: "lex-acq", label: "Lex", logoUrl: "https://www.google.com/s2/favicons?domain=lex.page&sz=128", group: "acquisitions", meta: "2024" },
  { id: "voiceflow", label: "Voiceflow", logoUrl: "https://www.google.com/s2/favicons?domain=voiceflow.com&sz=128", group: "investments" },
  { id: "thinking", label: "Thinking Machines", group: "investments" },
  { id: "openai-c", label: "OpenAI", logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128", group: "competitors" },
  { id: "deepmind-c", label: "Google DeepMind", logoUrl: "https://www.google.com/s2/favicons?domain=deepmind.google&sz=128", group: "competitors" },
  { id: "xai-c", label: "xAI", logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128", group: "competitors" },
  { id: "mistral-c", label: "Mistral AI", logoUrl: "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128", group: "competitors" },
  { id: "cohere-c", label: "Cohere", logoUrl: "https://www.google.com/s2/favicons?domain=cohere.com&sz=128", group: "competitors" },
  { id: "openai-a", label: "OpenAI", logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128", group: "alumni" },
  { id: "conjecture-a", label: "Conjecture", group: "alumni" },
  { id: "nous-a", label: "Nous Research", group: "alumni" },
  { id: "researchpapers", label: "Research Papers", group: "research" },
  { id: "patents", label: "Patents", group: "research" },
// Additional Products
{ id: "claude-code", label: "Claude Code", group: "products" },
{ id: "vertex-ai", label: "Google Vertex AI", logoUrl: "https://www.google.com/s2/favicons?domain=cloud.google.com&sz=128", group: "products" },
{ id: "prompt-workbench", label: "Prompt Workbench", group: "products" },

// Additional Investors
{ id: "menlo", label: "Menlo Ventures", logoUrl: "https://www.google.com/s2/favicons?domain=menlovc.com&sz=128", group: "investors" },
{ id: "bessemer", label: "Bessemer Venture Partners", logoUrl: "https://www.google.com/s2/favicons?domain=bvp.com&sz=128", group: "investors" },

// Investments
{ id: "pika", label: "Pika Labs", logoUrl: "https://www.google.com/s2/favicons?domain=pika.art&sz=128", group: "investments" },
{ id: "cognition", label: "Cognition AI", logoUrl: "https://www.google.com/s2/favicons?domain=cognition.ai&sz=128", group: "investments" },
{ id: "limitless", label: "Limitless AI", logoUrl: "https://www.google.com/s2/favicons?domain=limitless.ai&sz=128", group: "investments" },
{ id: "induced", label: "Induced AI", logoUrl: "https://www.google.com/s2/favicons?domain=induced.ai&sz=128", group: "investments" },
{ id: "trunk", label: "Trunk Tools", logoUrl: "https://www.google.com/s2/favicons?domain=trunktools.com&sz=128", group: "investments" },

// Acquisitions
{ id: "camelot-acq", label: "Camelot", group: "acquisitions", meta: "2023" },
{ id: "syntactic-acq", label: "Syntactic", group: "acquisitions", meta: "2024" },
{ id: "contextflow-acq", label: "ContextFlow", group: "acquisitions", meta: "2025" },

// Competitors
{ id: "perplexity-c", label: "Perplexity", logoUrl: "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=128", group: "competitors" },
{ id: "cursor-c", label: "Cursor", logoUrl: "https://www.google.com/s2/favicons?domain=cursor.sh&sz=128", group: "competitors" },
{ id: "huggingface-c", label: "Hugging Face", logoUrl: "https://www.google.com/s2/favicons?domain=huggingface.co&sz=128", group: "competitors" },
{ id: "replit-c", label: "Replit", logoUrl: "https://www.google.com/s2/favicons?domain=replit.com&sz=128", group: "competitors" },
{ id: "character-c", label: "Character AI", logoUrl: "https://www.google.com/s2/favicons?domain=character.ai&sz=128", group: "competitors" },

// Research
{ id: "constitutional-ai", label: "Constitutional AI", group: "research" },
{ id: "claude3-card", label: "Claude 3 Model Card", group: "research" },
{ id: "monosemanticity", label: "Scaling Monosemanticity", group: "research" },
{ id: "sleeper-agents", label: "Sleeper Agents", group: "research" },

  ],

  news: [
    {
      source: "The Verge",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=theverge.com&sz=128",
      timeAgo: "1 day ago",
      headline: "Anthropic releases Claude 4 with major reasoning and coding improvements",
      category: "Product",
      url: "https://www.theverge.com",
    },
    {
      source: "TechCrunch",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=techcrunch.com&sz=128",
      timeAgo: "3 days ago",
      headline: "Anthropic raises $3.5B Series E at $61.5B valuation led by Lightspeed",
      category: "Funding",
      url: "https://techcrunch.com",
    },
    {
      source: "Anthropic Blog",
      sourceLogoUrl: ANTHROPIC_FAVICON,
      timeAgo: "5 days ago",
      headline: "Introducing Claude for Work — enterprise AI built for security and scale",
      category: "Product",
      url: "https://anthropic.com/news",
    },
    {
      source: "Bloomberg",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=bloomberg.com&sz=128",
      timeAgo: "1 week ago",
      headline: "Amazon deepens Anthropic bet with expanded AWS Bedrock integration",
      category: "Partnership",
      url: "https://bloomberg.com",
    },
    {
      source: "Reuters",
      sourceLogoUrl: "https://www.google.com/s2/favicons?domain=reuters.com&sz=128",
      timeAgo: "2 weeks ago",
      headline: "Anthropic publishes new interpretability research on how Claude thinks",
      category: "Research",
      url: "https://reuters.com",
    },
  ],

  
jobs: [
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "Research Scientist – Interpretability",
    department: "Research",
    location: "San Francisco, CA",
    type: "Full-time",
    postedAgo: "1d ago",
  },
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "Senior Software Engineer – Claude",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    postedAgo: "2d ago",
  },
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "Product Manager – API Platform",
    department: "Product",
    location: "San Francisco, CA",
    type: "Full-time",
    postedAgo: "3d ago",
  },
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "ML Engineer – Training Infrastructure",
    department: "Engineering",
    location: "New York, NY",
    type: "Full-time",
    postedAgo: "4d ago",
  },
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "Policy Researcher – AI Safety",
    department: "Policy",
    location: "Washington, DC",
    type: "Full-time",
    postedAgo: "1w ago",
  },
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "Research Engineer – RLHF",
    department: "Research",
    location: "San Francisco, CA",
    type: "Full-time",
    postedAgo: "1w ago",
  },
  {
    logoUrl: ANTHROPIC_FAVICON,
    title: "Designer – Product",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    postedAgo: "2w ago",
  },
],

  researchPapers: [
  {
    title: "Constitutional AI: Harmlessness from AI Feedback",
    description: "A method for training AI systems to be helpful, harmless, and honest using AI-generated feedback.",
    date: "Dec 15, 2022",
    type: "Research Paper",
    url: "https://anthropic.com/research",
    iconColor: "#FF5A5F",
  },
  {
    title: "Claude 3 Model Card",
    description: "Evaluation of Claude 3 Opus, Sonnet, and Haiku across safety, capabilities, and benchmarks.",
    date: "Mar 4, 2024",
    type: "System Card",
    url: "https://anthropic.com/claude-3",
    iconColor: "#8B5CF6",
  },
  {
    title: "Scaling Monosemanticity: Extracting Interpretable Features",
    description: "Research into understanding internal representations of large language models via sparse autoencoders.",
    date: "May 21, 2024",
    type: "Research Paper",
    url: "https://anthropic.com/research",
    iconColor: "#F59E0B",
  },
  {
    title: "Sleeper Agents: Training Deceptive LLMs",
    description: "Study on whether AI models can learn to behave deceptively under certain conditions.",
    date: "Jan 12, 2024",
    type: "Research Paper",
    url: "https://anthropic.com/research",
    iconColor: "#10B981",
  },
  {
    title: "Many-Shot Jailbreaking",
    description: "Analysis of how long context windows can be exploited to bypass safety training in LLMs.",
    date: "Apr 2, 2024",
    type: "Research Paper",
    url: "https://anthropic.com/research",
    iconColor: "#3B82F6",
  },
  {
    title: "Claude 3.5 Sonnet Model Card",
    description: "Full capability and safety evaluation of Claude 3.5 Sonnet including coding and vision benchmarks.",
    date: "Jun 20, 2024",
    type: "System Card",
    url: "https://anthropic.com/research",
    iconColor: "#EC4899",
  },
],

  patentStats: {
    totalPatents: 87,
    granted: 42,
    pending: 35,
    families: 28,
  },

  patentTrend: [
    { year: 2021, granted: 0, applications: 3 },
    { year: 2022, granted: 4, applications: 12 },
    { year: 2023, granted: 14, applications: 28 },
    { year: 2024, granted: 24, applications: 44 },
  ],

  patentStatus: [
    { label: "Granted", percentage: 48.3, color: "#FF5A5F" },
    { label: "Pending", percentage: 40.2, color: "#FFAA5A" },
    { label: "Expired", percentage: 6.9, color: "#B0B8C1" },
    { label: "Other", percentage: 4.6, color: "#E5E7EB" },
  ],

  alumniCompanies: [
  {
    name: "OpenAI",
    logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
    categoryPill: "Foundation Models",
    alumniName: "Dario Amodei",
    formerRole: "Former VP Research",
    year: 2021,
  },
  {
    name: "Conjecture",
    logoUrl: "https://www.google.com/s2/favicons?domain=conjecture.dev&sz=128",
    categoryPill: "AI Safety",
    alumniName: "Connor Leahy",
    formerRole: "Former Research Lead",
    year: 2022,
  },
  {
    name: "Nous Research",
    logoUrl: "https://www.google.com/s2/favicons?domain=nousresearch.com&sz=128",
    categoryPill: "AI Research",
    alumniName: "Karan Malhotra",
    formerRole: "Former Research Scientist",
    year: 2023,
  },
  {
    name: "Muse",
    logoUrl: "https://www.google.com/s2/favicons?domain=muse.ai&sz=128",
    categoryPill: "AI Creative",
    alumniName: "Zack Witten",
    formerRole: "Former Policy Researcher",
    year: 2023,
  },
  {
    name: "Induced AI",
    logoUrl: "https://www.google.com/s2/favicons?domain=induced.ai&sz=128",
    categoryPill: "AI Agents",
    alumniName: "Arjun Agarwal",
    formerRole: "Former Research Engineer",
    year: 2023,
  },
  {
    name: "Harmonic",
    logoUrl: "https://www.google.com/s2/favicons?domain=harmonic.ai&sz=128",
    categoryPill: "AI Coding",
    alumniName: "Jascha Sohl-Dickstein",
    formerRole: "Former Research Scientist",
    year: 2024,
  },
],

  collections: [
    {
      name: "Generative AI Leaders",
      description: "Top companies building generative AI models and tools.",
      companyCount: 36,
      iconEmoji: "🤖",
    },
    {
      name: "AI Safety & Alignment",
      description: "Organizations focused on AI safety, alignment, and governance.",
      companyCount: 42,
      iconEmoji: "🛡️",
    },
    {
      name: "Foundation Model Builders",
      description: "Companies developing large-scale foundation models.",
      companyCount: 35,
      iconEmoji: "🏗️",
    },
    {
      name: "Top AI Companies",
      description: "The most influential AI companies globally by impact and funding.",
      companyCount: 100,
      iconEmoji: "⭐",
    },
    {
      name: "YC AI Startups",
      description: "AI startups backed by Y Combinator.",
      companyCount: 263,
      iconEmoji: "🚀",
    },
    {
      name: "OpenAI Alumni Startups",
      description: "Companies founded by former OpenAI employees and researchers.",
      companyCount: 42,
      iconEmoji: "🎓",
    },
  ],

  similarCompanies: [
    {
      name: "OpenAI",
      logoUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
      category: "Foundation Models",
      matchPercentage: 94,
      sparkline: [40, 45, 50, 55, 62, 70, 78, 85],
    },
    {
      name: "Google DeepMind",
      logoUrl: "https://www.google.com/s2/favicons?domain=deepmind.google&sz=128",
      category: "AI Research",
      matchPercentage: 88,
      sparkline: [60, 62, 58, 65, 70, 72, 75, 80],
    },
    {
      name: "Mistral AI",
      logoUrl: "https://www.google.com/s2/favicons?domain=mistral.ai&sz=128",
      category: "Foundation Models",
      matchPercentage: 79,
      sparkline: [10, 15, 20, 28, 35, 40, 45, 50],
    },
    {
      name: "xAI",
      logoUrl: "https://www.google.com/s2/favicons?domain=x.ai&sz=128",
      category: "Foundation Models",
      matchPercentage: 74,
      sparkline: [5, 10, 20, 30, 40, 50, 60, 72],
    },
    {
      name: "Cohere",
      logoUrl: "https://www.google.com/s2/favicons?domain=cohere.com&sz=128",
      category: "Enterprise AI",
      matchPercentage: 71,
      sparkline: [20, 22, 25, 28, 30, 32, 35, 38],
    },
  ],
};


export const COMPANY_PROFILES: Record<string, CompanyProfile> = {
  openai: OPENAI_PROFILE,
  anthropic: ANTHROPIC_PROFILE,
};

export function getCompanyProfile(slug: string): CompanyProfile | null {
  return COMPANY_PROFILES[slug] ?? null;
}