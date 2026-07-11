// ── Founders ──────────────────────────────────────────────────
export type Founder = {
  id: string; name: string; role: string;
  company: string; companySlug: string;
  location: string; photo: string;
  initial: string; initBg: string;
  verified: boolean;
};

// ── Hero Section ──────────────────────────────────────────────
export type HeroOrbCard = {
  website: string;
  label: string;
  slug: string;
  delay: string;
  style: React.CSSProperties;
  size?: number;
};

export type HeroSearchPill = {
  name: string;
  website: string;
  label: string;
};

export const HERO_ORB_CARDS: HeroOrbCard[] = [
  { website: "openai.com",      label: "OpenAI",     slug: "openai",     size: 82, delay: "0s",   style: { left: 139, top: -5 } },
  { website: "cursor.com",      label: "Cursor",     slug: "cursor",     size: 82, delay: "0.5s", style: { right: -5, top: 115 } },
  { website: "perplexity.ai",   label: "Perplexity", slug: "perplexity", size: 82, delay: "1s",   style: { right: 20, bottom: 20 } },
  { website: "midjourney.com",  label: "Midjourney", slug: "midjourney", size: 82, delay: "1.5s", style: { left: 20, bottom: 20 } },
  { website: "anthropic.com",   label: "Anthropic",  slug: "anthropic",  size: 82, delay: "2s",   style: { left: -5, top: 105 } },
];

export const HERO_SEARCH_PILLS: HeroSearchPill[] = [
  { name: "databricks", website: "databricks.com", label: "Databricks" },
  { name: "notion",     website: "notion.so",      label: "Notion"     },
  { name: "pinecone",   website: "pinecone.io",    label: "Pinecone"   },
  { name: "weaviate",   website: "weaviate.io",    label: "Weaviate"   },
  { name: "langchain",  website: "langchain.com",  label: "LangChain"  },
];

// ── Stats Section ─────────────────────────────────────────────
export type Stat = {
  value: string;
  label: string;
  growth: string;
  color: string;
  iconPath: string; // SVG path(s) as a string — we pick icon by id
  iconType: "building" | "person" | "trending" | "dollar" | "news" | "globe";
};

export const HOMEPAGE_STATS: Stat[] = [
  {
    value: "32,480+",
    label: "AI Companies",
    growth: "+2.7% this month",
    color: "#FF5A5F",
    iconPath: "",
    iconType: "building",
  },
  {
    value: "8,920+",
    label: "Founders",
    growth: "+3.1% this month",
    color: "#3B82F6",
    iconPath: "",
    iconType: "person",
  },
  {
    value: "6,210+",
    label: "Investors",
    growth: "+8.0% this month",
    color: "#10B981",
    iconPath: "",
    iconType: "trending",
  },
  {
    value: "$202B+",
    label: "Funding Tracked",
    growth: "+75% YoY 2025",
    color: "#F59E0B",
    iconPath: "",
    iconType: "dollar",
  },
  {
    value: "18,240+",
    label: "News & Updates",
    growth: "+4.2% this month",
    color: "#8B5CF6",
    iconPath: "",
    iconType: "news",
  },
  {
    value: "98",
    label: "Countries Covered",
    growth: "Global reach",
    color: "#0EA5E9",
    iconPath: "",
    iconType: "globe",
  },
];

export const FOUNDERS_SPOTLIGHT: Founder[] = [
  {
    id: "sam-altman", name: "Sam Altman", role: "Co-founder & CEO",
    company: "OpenAI", companySlug: "openai", location: "San Francisco, USA",
    photo: "https://www.silicon.co.uk/wp-content/uploads/2023/05/Sam-Altman-OpenAI.jpg",
    initial: "SA", initBg: "#111111", verified: true,
  },
  {
    id: "dario-amodei", name: "Dario Amodei", role: "CEO & Co-founder",
    company: "Anthropic", companySlug: "anthropic", location: "San Francisco, USA",
    photo: "https://unavatar.io/twitter/DarioAmodei",
    initial: "DA", initBg: "#CC785C", verified: true,
  },
  {
    id: "jensen-huang", name: "Jensen Huang", role: "CEO & Co-founder",
    company: "NVIDIA", companySlug: "nvidia", location: "Santa Clara, USA",
    photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=500&fit=crop&crop=face",
    initial: "JH", initBg: "#76B900", verified: true,
  },
  {
    id: "demis-hassabis", name: "Demis Hassabis", role: "CEO & Co-founder",
    company: "Google DeepMind", companySlug: "deepmind", location: "London, UK",
    photo: "https://lh3.googleusercontent.com/-bFf6KPCwpiPVvXDX5Zx_Z2PgJYIqm52hWyDvCl3cTEj-lQ_aY2vRg7kalqsQ1uP9KaGZgkv9ECnT9B1uJMqZNwT2piWKS2ySCRuoQdF4VrRfu82ig=w1440",
    initial: "DH", initBg: "#4285F4", verified: true,
  },
  {
    id: "aravind-srinivas", name: "Aravind Srinivas", role: "CEO & Co-founder",
    company: "Perplexity", companySlug: "perplexity", location: "San Francisco, USA",
    photo: "https://images.news18.com/ibnlive/uploads/2025/10/Aravind-Srinivas-1-2025-10-2c32336c3ce2d28e46d79366da4548d3.jpg",
    initial: "AS", initBg: "#1DB8A8", verified: true,
  },
  {
    id: "alex-wang", name: "Alexandr Wang", role: "Founder & CEO",
    company: "Scale AI", companySlug: "scale-ai", location: "San Francisco, USA",
    photo: "https://unavatar.io/twitter/alexandr_wang",
    initial: "AW", initBg: "#FF6B35", verified: true,
  },
  {
    id: "arthur-mensch", name: "Arthur Mensch", role: "CEO & Co-founder",
    company: "Mistral AI", companySlug: "mistral", location: "Paris, France",
    photo: "https://unavatar.io/twitter/arthurmensch",
    initial: "AM", initBg: "#FF6B35", verified: true,
  },
  {
    id: "ali-ghodsi", name: "Ali Ghodsi", role: "CEO & Co-founder",
    company: "Databricks", companySlug: "databricks", location: "San Francisco, USA",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    initial: "AG", initBg: "#E8360C", verified: true,
  },
  {
    id: "fei-fei-li", name: "Fei-Fei Li", role: "Co-founder & CEO",
    company: "World Labs", companySlug: "world-labs", location: "Palo Alto, USA",
    photo: "https://unavatar.io/twitter/drfeifei",
    initial: "FL", initBg: "#7C3AED", verified: true,
  },
  {
    id: "elon-musk", name: "Elon Musk", role: "Founder & CEO",
    company: "xAI", companySlug: "xai", location: "Austin, USA",
    photo: "https://images.wallpapersden.com/image/download/elon-musk-4k_bWhnZmWUmZqaraWkpJRnZWVlrWdlZWU.jpg",
    initial: "EM", initBg: "#111111", verified: true,
  },
];

// https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80
// ── Products ──────────────────────────────────────────────────
export type Product = {
  id: string; name: string; company: string;
  companySlug: string; website: string;
  description: string; category: string;
  categoryColor: string; logoBg: string;
  logoColor: string; logoInitial: string;
  isHottest?: boolean;
  hottestRank?: number;
};

export const TOP_PRODUCTS: Product[] = [
  { id: "chatgpt",     name: "ChatGPT",        company: "OpenAI",       companySlug: "openai",       website: "chat.openai.com",   description: "Advanced reasoning, natural conversations, and real-time information.",  category: "Chat",          categoryColor: "#3B82F6", logoBg: "#000000", logoColor: "#fff", logoInitial: "C", hottestRank: 1,  isHottest: true, },
  { id: "claude",      name: "Claude 3.5",     company: "Anthropic",    companySlug: "anthropic",    website: "claude.ai",         description: "State-of-the-art model for complex tasks and long context understanding.", category: "Chat",          categoryColor: "#FF5A5F", logoBg: "#CC785C", logoColor: "#fff", logoInitial: "C",hottestRank: 2,  isHottest: true, },
  { id: "midjourney", name: "Midjourney", company: "Midjourney", companySlug: "midjourney", website: "midjourney.com", description: "Create stunning, artistic images from simple text descriptions.", category: "Image", categoryColor: "#8B5CF6", logoBg: "#000000", logoColor: "#fff", logoInitial: "M",hottestRank: 3,  isHottest: true, },
  { id: "gemini",      name: "Gemini 1.5 Pro", company: "Google",       companySlug: "deepmind",     website: "gemini.google.com", description: "Multimodal AI for deep reasoning across text, code, image and video.",   category: "Multimodal",    categoryColor: "#4285F4", logoBg: "#4285F4", logoColor: "#fff", logoInitial: "G",hottestRank: 4,  isHottest: true, },
  { id: "sora",        name: "Sora",           company: "OpenAI",       companySlug: "openai",       website: "openai.com",        description: "Generate realistic videos from text with advanced motion understanding.", category: "Video",         categoryColor: "#8B5CF6", logoBg: "#000000", logoColor: "#fff", logoInitial: "S",hottestRank: 5,  isHottest: true, },
  { id: "dalle3",      name: "DALL·E 3",       company: "OpenAI",       companySlug: "openai",       website: "openai.com",        description: "Generate high-quality images with incredible detail and creativity.",     category: "Image",         categoryColor: "#10B981", logoBg: "#000000", logoColor: "#fff", logoInitial: "D",hottestRank: 6,  isHottest: true, },
  { id: "copilot2",    name: "GitHub Copilot", company: "GitHub",       companySlug: "github",       website: "github.com",        description: "AI pair programmer that helps you code smarter, not harder.",             category: "Code",          categoryColor: "#22C55E", logoBg: "#24292E", logoColor: "#fff", logoInitial: "G" ,hottestRank: 7,  isHottest: true,},
  { id: "elevenlabs-p",name: "ElevenLabs",     company: "ElevenLabs",   companySlug: "elevenlabs",   website: "elevenlabs.io",     description: "Generate lifelike AI voices for speech, dubbing, and voiceovers.",       category: "Voice",         categoryColor: "#F59E0B", logoBg: "#000000", logoColor: "#fff", logoInitial: "E",hottestRank: 8,  isHottest: true, },
  { id: "runway-gen3", name: "Runway Gen-3",   company: "Runway",       companySlug: "runway",       website: "runwayml.com",      description: "Next-gen video generation and editing with powerful AI tools.",           category: "Video",         categoryColor: "#EC4899", logoBg: "#1A1A2E", logoColor: "#fff", logoInitial: "R",hottestRank: 9,  isHottest: true, },
  { id: "perplexity-p",name: "Perplexity AI",  company: "Perplexity",   companySlug: "perplexity",   website: "perplexity.ai",     description: "AI-powered search that gives you accurate answers with sources.",         category: "Search",        categoryColor: "#0EA5E9", logoBg: "#1DB8A8", logoColor: "#fff", logoInitial: "P",hottestRank: 10, isHottest: true,  },
];

export const HOTTEST_PRODUCTS = TOP_PRODUCTS
  .filter(p => p.isHottest)
  .sort((a, b) => (a.hottestRank ?? 99) - (b.hottestRank ?? 99));

// ── Investors ─────────────────────────────────────────────────
export type Investor = {
  id: string; name: string; type: string;
  aum: string; aiInvestments: number;
  portfolioCompanies: number; totalRaised: string;
  logoBg: string; logoColor: string;
  logoInitial: string; website: string;
  notable: string;
  portfolio: { name: string; domain: string }[];
};

export const TOP_INVESTORS: Investor[] = [
  {
    id: "sequoia", name: "Sequoia Capital", type: "VC Firm",
    aum: "$85B+", aiInvestments: 156, portfolioCompanies: 156, totalRaised: "$18B+",
    logoBg: "#111111", logoColor: "#fff", logoInitial: "S",
    website: "sequoiacap.com", notable: "OpenAI, Harvey, Hugging Face",
    portfolio: [
      { name: "OpenAI", domain: "openai.com" }, { name: "Stripe", domain: "stripe.com" },
      { name: "NVIDIA", domain: "nvidia.com" }, { name: "Discord", domain: "discord.com" },
    ],
  },
  {
    id: "a16z", name: "Andreessen Horowitz", type: "VC Firm",
    aum: "$90B+", aiInvestments: 212, portfolioCompanies: 212, totalRaised: "$21.8B+",
    logoBg: "#000000", logoColor: "#fff", logoInitial: "A",
    website: "a16z.com", notable: "OpenAI, Anthropic, Mistral",
    portfolio: [
      { name: "Anthropic", domain: "anthropic.com" }, { name: "Airbnb", domain: "airbnb.com" },
      { name: "Notion", domain: "notion.so" }, { name: "Pinterest", domain: "pinterest.com" },
    ],
  },
  {
    id: "yc", name: "Y Combinator", type: "Accelerator",
    aum: "$8B+", aiInvestments: 4812, portfolioCompanies: 4812, totalRaised: "$8B+",
    logoBg: "#E55A00", logoColor: "#fff", logoInitial: "Y",
    website: "ycombinator.com", notable: "OpenAI, Stripe, Airbnb",
    portfolio: [
      { name: "OpenAI", domain: "openai.com" }, { name: "GitHub", domain: "github.com" },
      { name: "Brex", domain: "brex.com" }, { name: "Rippling", domain: "rippling.com" },
    ],
  },
  {
    id: "gv", name: "Google Ventures", type: "VC Firm",
    aum: "$3.6B+", aiInvestments: 87, portfolioCompanies: 87, totalRaised: "$3.6B+",
    logoBg: "#0D1E36", logoColor: "#fff", logoInitial: "G",
    website: "gv.com", notable: "Waymo, Character.AI, Figma",
    portfolio: [
      { name: "Waymo", domain: "waymo.com" }, { name: "Character.AI", domain: "character.ai" },
      { name: "Figma", domain: "figma.com" }, { name: "Looker", domain: "looker.com" },
    ],
  },
  {
    id: "tiger", name: "Tiger Global", type: "Hedge Fund / VC",
    aum: "$58B+", aiInvestments: 145, portfolioCompanies: 145, totalRaised: "$6B+",
    logoBg: "#2A2000", logoColor: "#D4A843", logoInitial: "T",
    website: "tigerglobal.com", notable: "Databricks, Scale AI, Stripe",
    portfolio: [
      { name: "Coinbase", domain: "coinbase.com" }, { name: "Discord", domain: "discord.com" },
      { name: "Klarna", domain: "klarna.com" }, { name: "Databricks", domain: "databricks.com" },
    ],
  },
  {
    id: "lightspeed", name: "Lightspeed VP", type: "VC Firm",
    aum: "$25B+", aiInvestments: 112, portfolioCompanies: 112, totalRaised: "$9B+",
    logoBg: "#FF4B00", logoColor: "#fff", logoInitial: "L",
    website: "lsvp.com", notable: "Hippocratic AI, Abridge, Snapchat",
    portfolio: [
      { name: "Snapchat", domain: "snapchat.com" }, { name: "Affirm", domain: "affirm.com" },
      { name: "Epic Games", domain: "epicgames.com" }, { name: "Abridge", domain: "abridge.com" },
    ],
  },
  {
    id: "accel", name: "Accel", type: "VC Firm",
    aum: "$20B+", aiInvestments: 89, portfolioCompanies: 89, totalRaised: "$900M+",
    logoBg: "#0052CC", logoColor: "#fff", logoInitial: "A",
    website: "accel.com", notable: "Scale AI, Decagon, H Company",
    portfolio: [
      { name: "Scale AI", domain: "scale.com" }, { name: "Atlassian", domain: "atlassian.com" },
      { name: "Slack", domain: "slack.com" }, { name: "Webflow", domain: "webflow.com" },
    ],
  },
  {
    id: "gc", name: "General Catalyst", type: "VC Firm",
    aum: "$30B+", aiInvestments: 98, portfolioCompanies: 98, totalRaised: "$1.4B+",
    logoBg: "#6C3483", logoColor: "#fff", logoInitial: "G",
    website: "generalcatalyst.com", notable: "Adept AI, Ema, Lindy",
    portfolio: [
      { name: "Stripe", domain: "stripe.com" }, { name: "Airbnb", domain: "airbnb.com" },
      { name: "Snap", domain: "snap.com" }, { name: "Gusto", domain: "gusto.com" },
    ],
  },
  {
    id: "khosla", name: "Khosla Ventures", type: "VC Firm",
    aum: "$15B+", aiInvestments: 74, portfolioCompanies: 74, totalRaised: "$800M+",
    logoBg: "#E74C3C", logoColor: "#fff", logoInitial: "K",
    website: "khoslaventures.com", notable: "OpenAI, Aikon, Nabla",
    portfolio: [
      { name: "OpenAI", domain: "openai.com" }, { name: "Square", domain: "squareup.com" },
      { name: "DoorDash", domain: "doordash.com" }, { name: "Impossible", domain: "impossiblefoods.com" },
    ],
  },
  {
    id: "nvidia-nv", name: "NVIDIA Ventures", type: "Corporate VC",
    aum: "$1B+", aiInvestments: 50, portfolioCompanies: 50, totalRaised: "$500M+",
    logoBg: "#76B900", logoColor: "#fff", logoInitial: "N",
    website: "nvidia.com", notable: "Cohere, CoreWeave, Recursion",
    portfolio: [
      { name: "Cohere", domain: "cohere.com" }, { name: "CoreWeave", domain: "coreweave.com" },
      { name: "Recursion", domain: "recursion.com" }, { name: "Inflection", domain: "inflection.ai" },
    ],
  },
];

// ── Trending Investors ────────────────────────────────────────
export type TrendingInvestor = {
  id: string; name: string; website: string;
  logoInitial: string; logoBg: string;
  growth: string; growthColor: string;
};

export const TRENDING_INVESTORS: TrendingInvestor[] = [
  { id: "first-round", name: "First Round",       website: "firstround.com",      logoInitial: "F", logoBg: "#1A1A1A", growth: "24%", growthColor: "#FF5A5F" },
  { id: "lux",         name: "Lux Capital",        website: "luxcapital.com",       logoInitial: "L", logoBg: "#1A1A1A", growth: "19%", growthColor: "#FF5A5F" },
  { id: "boldstart",   name: "Boldstart",          website: "boldstart.vc",         logoInitial: "B", logoBg: "#5B21B6", growth: "17%", growthColor: "#FF5A5F" },
  { id: "concept",     name: "Concept Ventures",   website: "conceptventures.vc",   logoInitial: "C", logoBg: "#047857", growth: "16%", growthColor: "#FF5A5F" },
  { id: "gcatalyst",   name: "General Catalyst",   website: "generalcatalyst.com",  logoInitial: "G", logoBg: "#6C3483", growth: "15%", growthColor: "#FF5A5F" },
  { id: "sequoia",     name: "Sequoia Capital",    website: "sequoiacap.com",       logoInitial: "S", logoBg: "#111111", growth: "14%", growthColor: "#FF5A5F" },
  { id: "a16z",        name: "a16z",               website: "a16z.com",             logoInitial: "A", logoBg: "#000000", growth: "13%", growthColor: "#FF5A5F" },
  { id: "yc",          name: "Y Combinator",       website: "ycombinator.com",      logoInitial: "Y", logoBg: "#E55A00", growth: "12%", growthColor: "#FF5A5F" },
  { id: "lightspeed",  name: "Lightspeed VP",      website: "lsvp.com",             logoInitial: "L", logoBg: "#FF4B00", growth: "11%", growthColor: "#FF5A5F" },
  { id: "accel",       name: "Accel",              website: "accel.com",            logoInitial: "A", logoBg: "#0052CC", growth: "10%", growthColor: "#FF5A5F" },
  { id: "khosla",      name: "Khosla Ventures",    website: "khoslaventures.com",   logoInitial: "K", logoBg: "#E74C3C", growth: "9%",  growthColor: "#FF5A5F" },
  { id: "tiger",       name: "Tiger Global",       website: "tigerglobal.com",      logoInitial: "T", logoBg: "#2A2000", growth: "8%",  growthColor: "#FF5A5F" },
  { id: "gv",          name: "Google Ventures",    website: "gv.com",               logoInitial: "G", logoBg: "#0D1E36", growth: "7%",  growthColor: "#FF5A5F" },
  { id: "gc",          name: "General Catalyst",   website: "generalcatalyst.com",  logoInitial: "G", logoBg: "#6C3483", growth: "6%",  growthColor: "#FF5A5F" },
  { id: "nvidia-nv",   name: "NVIDIA Ventures",    website: "nvidia.com",           logoInitial: "N", logoBg: "#76B900", growth: "5%",  growthColor: "#FF5A5F" },
];

// ── Investor Stats Bar ────────────────────────────────────────
export type InvestorStat = {
  value: string;
  label: string;
  growth: string;
  iconType: "people" | "dollar" | "trending" | "globe" | "star";
};

export const INVESTOR_STATS: InvestorStat[] = [
  { value: "2,341",  label: "Active Investors",      growth: "↑ 12% vs last 30 days", iconType: "people"   },
  { value: "$48.7B", label: "Capital Deployed",       growth: "↑ 18% vs last 30 days", iconType: "dollar"   },
  { value: "1,284",  label: "AI Companies Backed",    growth: "↑ 15% vs last 30 days", iconType: "trending" },
  { value: "45",     label: "Countries Represented",  growth: "",                        iconType: "globe"    },
  { value: "28",     label: "Global Unicorns Backed", growth: "",                        iconType: "star"     },
];

// ── News ──────────────────────────────────────────────────────
export type NewsItem = {
  id: string;
  tag: string;
  tagColor: string;           // "green" | "coral" | "blue" | "purple" | "orange"
  title: string;
  description?: string;       // shown only on featured card
  date: string;               // display string  e.g. "May 28, 2026"
  timeAgo: string;            // e.g. "2h ago"
  source: string;             // publisher name
  sourceInitial: string;
  sourceBg: string;
  sourceLogo: string;         // domain for Google favicon API
  featured?: boolean;         // the big left-column hero card
  featuredImage?: string;     // hero image URL
  sourceUrl?: string;
  editorsPick?: boolean;      // right-column curated items
  editorsPickImage?: string;  // thumbnail for editor's picks
};

export const NEWS_ITEMS: NewsItem[] = [
  // ── Featured (left hero) ────────────────────────────────────
  {
    id: "openai-65b",
    tag: "TOP STORY",
    tagColor: "coral",
    title: "OpenAI in talks to raise $6.5B at $150B valuation",
    description:
      "The new funding round, led by Thrive Capital, would further accelerate OpenAI's research and product roadmap.",
    date: "May 28, 2026",
    timeAgo: "2h ago",
    source: "TechCrunch",
    sourceInitial: "T",
    sourceBg: "#1DA462",
    sourceLogo: "techcrunch.com",
    sourceUrl: "https://techcrunch.com/2024/09/27/openai-is-raising-a-6-5-billion-funding-round/",
    featured: true,
    featuredImage:
      "https://the-decoder.com/wp-content/uploads/2023/10/openai_AI_chip-1200x800.png",
  },
 
  // ── Middle feed (5 items) ────────────────────────────────────
  {
    id: "anthropic-claude35",
    tag: "PRODUCT LAUNCH",
    tagColor: "coral",
    title: "Anthropic launches Claude 3.5 Sonnet with major reasoning upgrades",
    date: "May 27, 2026",
    timeAgo: "4h ago",
    source: "Anthropic",
    sourceInitial: "A",
    sourceBg: "#CC785C",
    sourceLogo: "anthropic.com",
    sourceUrl: "https://www.anthropic.com/news/claude-3-5-sonnet",
  },
  {
    id: "xai-6b",
    tag: "FUNDING",
    tagColor: "green",
    title: "xAI reportedly raising $6B in new funding round",
    date: "May 27, 2026",
    timeAgo: "6h ago",
    source: "Bloomberg",
    sourceInitial: "B",
    sourceBg: "#000000",
    sourceLogo: "bloomberg.com",
    sourceUrl: "https://www.bloomberg.com/news/articles/2024-11-19/elon-musk-s-xai-raises-5-billion-in-new-funding-round",
  },
  {
    id: "msft-phi3",
    tag: "PARTNERSHIP",
    tagColor: "blue",
    title: "Microsoft integrates Phi-3 models across Azure AI services",
    date: "May 26, 2026",
    timeAgo: "8h ago",
    source: "Microsoft Blog",
    sourceInitial: "M",
    sourceBg: "#0078D4",
    sourceLogo: "microsoft.com",
    sourceUrl: "https://azure.microsoft.com/en-us/blog/introducing-phi-3-redefining-whats-possible-with-slms/",
  },
  {
    id: "deepmind-gemma",
    tag: "RESEARCH",
    tagColor: "purple",
    title: "Google DeepMind unveils new model that rivals GPT-4o",
    date: "May 26, 2026",
    timeAgo: "12h ago",
    source: "DeepMind",
    sourceInitial: "D",
    sourceBg: "#4285F4",
    sourceLogo: "deepmind.com",
    sourceUrl: "https://deepmind.google/technologies/gemini/",
  },
  {
    id: "nvidia-nemotron",
    tag: "PRODUCT LAUNCH",
    tagColor: "coral",
    title: "NVIDIA launches Nemotron-4 340B for enterprise AI",
    date: "May 25, 2026",
    timeAgo: "16h ago",
    source: "NVIDIA Blog",
    sourceInitial: "N",
    sourceBg: "#76B900",
    sourceLogo: "nvidia.com",
    sourceUrl: "https://blogs.nvidia.com/blog/nemotron-4-synthetic-data-generation-llm-training/",
  },
 
  // ── Editor's picks (right column, 4 items) ───────────────────
  {
    id: "ep-autonomous",
    tag: "TRENDING",
    tagColor: "coral",
    title: "The rise of autonomous AI agents in enterprise",
    date: "May 26, 2026",
    timeAgo: "1d ago",
    source: "Forbes",
    sourceInitial: "F",
    sourceBg: "#1A1A1A",
    sourceLogo: "forbes.com",
    sourceUrl: "https://www.forbes.com/sites/forbestechcouncil/2024/03/12/the-rise-of-ai-agents/",
    editorsPick: true,
    editorsPickImage:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=300&q=80&fit=crop",
  },
  {
    id: "ep-compute",
    tag: "INSIGHTS",
    tagColor: "blue",
    title: "Why AI compute demand is accelerating in 2024",
    date: "May 25, 2026",
    timeAgo: "1d ago",
    source: "Sequoia",
    sourceInitial: "S",
    sourceBg: "#111111",
    sourceLogo: "sequoiacap.com",
    sourceUrl: "https://www.sequoiacap.com/article/ais-600b-question/",
    editorsPick: true,
    editorsPickImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&q=80&fit=crop",
  },
  {
    id: "ep-cohere",
    tag: "FUNDING",
    tagColor: "green",
    title: "Cohere closes $500M at a $5.5B valuation",
    date: "May 24, 2026",
    timeAgo: "2d ago",
    source: "The Verge",
    sourceInitial: "V",
    sourceBg: "#FA4533",
    sourceLogo: "theverge.com",
    sourceUrl: "https://www.theverge.com/2024/7/22/24203560/cohere-series-d-funding-500-million",
    editorsPick: true,
    editorsPickImage:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=300&q=80&fit=crop",
  },
  {
    id: "ep-state-ai",
    tag: "ANALYSIS",
    tagColor: "purple",
    title: "State of AI startups: Q2 2024 report",
    date: "May 23, 2026",
    timeAgo: "2d ago",
    source: "CB Insights",
    sourceInitial: "C",
    sourceBg: "#FF6B35",
    sourceLogo: "cbinsights.com",
    sourceUrl: "https://www.cbinsights.com/research/report/state-of-ai/",
    editorsPick: true,
    editorsPickImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80&fit=crop",
  },
];

// ── Research Papers ───────────────────────────────────────────
export type Paper = {
  id: string; tag: string; title: string;
  date: string; org: string; orgLogo: string;
  orgInitial: string; orgBg: string;
  likes: number; bookmarks: number;
};

export const RESEARCH_PAPERS: Paper[] = [
  { id: "deepseek-r1", tag: "REASONING",       title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",            date: "Jan 22, 2025", org: "DeepSeek",        orgLogo: "deepseek.com",   orgInitial: "D", orgBg: "#0A6EBD", likes: 4820, bookmarks: 312 },
  { id: "gemini25",    tag: "FOUNDATION MODEL", title: "Gemini 2.5: Our Most Capable and General Frontier Model with Extended Context",                  date: "Mar 25, 2025", org: "Google DeepMind", orgLogo: "deepmind.com",   orgInitial: "D", orgBg: "#4285F4", likes: 3210, bookmarks: 241 },
  { id: "llama4",      tag: "OPEN SOURCE",      title: "Llama 4: Open Foundation Models with Mixture-of-Experts Architecture",                           date: "Apr 5, 2025",  org: "Meta AI",         orgLogo: "meta.com",       orgInitial: "M", orgBg: "#0668E1", likes: 2980, bookmarks: 198 },
  { id: "sora2",       tag: "VIDEO",            title: "Sora 2: Video Generation as World Simulators with Physics Understanding",                         date: "Feb 14, 2025", org: "OpenAI",          orgLogo: "openai.com",     orgInitial: "O", orgBg: "#000000", likes: 5100, bookmarks: 445 },
  { id: "claude-35s",  tag: "AGENTS",           title: "Claude 3.5: Extended Thinking, Computer Use and Multi-Step Agentic Task Completion",             date: "Oct 22, 2024", org: "Anthropic",       orgLogo: "anthropic.com",  orgInitial: "A", orgBg: "#CC785C", likes: 2650, bookmarks: 187 },
  { id: "alphafold3",  tag: "BIOLOGY",          title: "AlphaFold 3: Predicting the Structure of All Biomolecule Interactions",                          date: "May 8, 2024",  org: "Google DeepMind", orgLogo: "deepmind.com",   orgInitial: "D", orgBg: "#4285F4", likes: 6200, bookmarks: 521 },
  { id: "imagen3",     tag: "DIFFUSION",        title: "Imagen 3: High Resolution Text-to-Image Synthesis with Photorealistic Quality",                  date: "May 21, 2024", org: "Google Research", orgLogo: "google.com",     orgInitial: "G", orgBg: "#34A853", likes: 1882, bookmarks: 142 },
  { id: "sam2",        tag: "VISION",           title: "Segment Anything Model 2 (SAM 2) — Unified Segmentation for Images and Videos",                  date: "Jul 29, 2024", org: "Meta AI",         orgLogo: "meta.com",       orgInitial: "M", orgBg: "#0668E1", likes: 2100, bookmarks: 163 },
  { id: "qwen25",      tag: "MULTILINGUAL",     title: "Qwen2.5: Multilingual Reasoning, MoE Architecture and Long-Context Understanding",               date: "Sep 18, 2024", org: "Alibaba",         orgLogo: "alibaba.com",    orgInitial: "A", orgBg: "#FF6A00", likes: 1540, bookmarks: 98  },
  { id: "phi4",        tag: "EFFICIENT AI",     title: "Phi-4: Small Language Models with Large Capabilities via Synthetic Data Training",               date: "Dec 12, 2024", org: "Microsoft",       orgLogo: "microsoft.com",  orgInitial: "M", orgBg: "#0078D4", likes: 1760, bookmarks: 134 },
];

// ── Jobs 
export type Job = {
  id: string; title: string; company: string;
  companySlug: string; website: string;
  logoBg: string; logoColor: string; logoInitial: string;
  location: string; type: string; salary: string;
  isNew: boolean;
  // NEW fields for LatestJobsSection design:
  postedAgo: string;        // e.g. "2h ago"
  activelyHiring: boolean;  // shows green dot badge
  featured?: boolean;       // shows "Featured" badge
  tags: string[];           // skill tags shown as pills
};

export const LATEST_JOBS_EXTENDED: Job[] = [
  {
    id: "j1",
    title: "Staff Software Engineer, ML Infrastructure",
    company: "OpenAI",
    companySlug: "openai",
    website: "openai.com",
    logoBg: "#000000", logoColor: "#fff", logoInitial: "O",
    location: "San Francisco, CA, USA",
    type: "Full-time",
    salary: "$180K–$250K",
    isNew: true,
    postedAgo: "2h ago",
    activelyHiring: true,
    featured: true,
    tags: ["Python", "C++", "Kubernetes", "PyTorch", "Distributed Systems"],
  },
  {
    id: "j2",
    title: "ML Engineer, Claude Training",
    company: "Anthropic",
    companySlug: "anthropic",
    website: "anthropic.com",
    logoBg: "#CC785C", logoColor: "#fff", logoInitial: "A",
    location: "San Francisco, CA, USA",
    type: "Full-time",
    salary: "$160K–$220K",
    isNew: true,
    postedAgo: "3h ago",
    activelyHiring: true,
    featured: false,
    tags: ["Python", "Machine Learning", "NLP", "PyTorch", "AWS"],
  },
  {
    id: "j3",
    title: "Backend Engineer (AI Features)",
    company: "Cursor",
    companySlug: "cursor",
    website: "cursor.com",
    logoBg: "#181818", logoColor: "#fff", logoInitial: "C",
    location: "Remote",
    type: "Full-time",
    salary: "$140K–$190K",
    isNew: true,
    postedAgo: "5h ago",
    activelyHiring: true,
    featured: false,
    tags: ["TypeScript", "Rust", "PostgreSQL", "gRPC", "Docker"],
  },
  {
    id: "j4",
    title: "Senior Data Engineer (AI Platform)",
    company: "Databricks",
    companySlug: "databricks",
    website: "databricks.com",
    logoBg: "#E8360C", logoColor: "#fff", logoInitial: "D",
    location: "Seattle, WA, USA",
    type: "Full-time",
    salary: "$150K–$210K",
    isNew: false,
    postedAgo: "6h ago",
    activelyHiring: true,
    featured: false,
    tags: ["Python", "Spark", "SQL", "Delta Lake", "AWS"],
  },
  {
    id: "j5",
    title: "Research Scientist, Pretraining",
    company: "Mistral AI",
    companySlug: "mistral",
    website: "mistral.ai",
    logoBg: "#FF6B35", logoColor: "#fff", logoInitial: "M",
    location: "Paris, France",
    type: "Full-time",
    salary: "€120K–€180K",
    isNew: true,
    postedAgo: "8h ago",
    activelyHiring: true,
    featured: false,
    tags: ["Python", "Deep Learning", "Hugging Face", "PyTorch", "Linux"],
  },
  {
    id: "j6",
    title: "AI Product Manager",
    company: "Perplexity",
    companySlug: "perplexity",
    website: "perplexity.ai",
    logoBg: "#1DB8A8", logoColor: "#fff", logoInitial: "P",
    location: "San Francisco, CA, USA",
    type: "Full-time",
    salary: "$180K–$240K",
    isNew: true,
    postedAgo: "10h ago",
    activelyHiring: true,
    featured: false,
    tags: ["Product Strategy", "LLMs", "Search", "Analytics"],
  },
  // extra rows (shown on scroll / "show more")
  {
    id: "j7",
    title: "Research Scientist — LLM",
    company: "Mistral AI",
    companySlug: "mistral",
    website: "mistral.ai",
    logoBg: "#FF6B35", logoColor: "#fff", logoInitial: "M",
    location: "Paris, France",
    type: "Full-time",
    salary: "€150K–€220K",
    isNew: true,
    postedAgo: "12h ago",
    activelyHiring: true,
    featured: false,
    tags: ["LLMs", "PyTorch", "RLHF", "Research"],
  },
  {
    id: "j8",
    title: "AI Engineer",
    company: "Hugging Face",
    companySlug: "hugging-face",
    website: "huggingface.co",
    logoBg: "#FFD21E", logoColor: "#111", logoInitial: "H",
    location: "New York, USA",
    type: "Full-time",
    salary: "$160K–$230K",
    isNew: true,
    postedAgo: "14h ago",
    activelyHiring: true,
    featured: false,
    tags: ["Transformers", "Python", "Open Source", "NLP"],
  },
  {
    id: "j9",
    title: "ML Platform Engineer",
    company: "Together AI",
    companySlug: "together-ai",
    website: "together.ai",
    logoBg: "#6C5CE7", logoColor: "#fff", logoInitial: "T",
    location: "Remote",
    type: "Full-time",
    salary: "$150K–$210K",
    isNew: true,
    postedAgo: "1d ago",
    activelyHiring: false,
    featured: false,
    tags: ["Inference", "CUDA", "Python", "Kubernetes"],
  },
  {
    id: "j10",
    title: "Computer Vision Researcher",
    company: "Runway",
    companySlug: "runway",
    website: "runwayml.com",
    logoBg: "#1A1A2E", logoColor: "#fff", logoInitial: "R",
    location: "New York, USA",
    type: "Full-time",
    salary: "$200K–$300K",
    isNew: false,
    postedAgo: "2d ago",
    activelyHiring: false,
    featured: false,
    tags: ["Computer Vision", "PyTorch", "Video AI", "C++"],
  },
];

// ── Funding rounds (homepage dark cards) ─────────────────────
export type FundingRound = {
  id: string; company: string; slug: string;
  round: string; amount: string; leadInvestor: string;
  timeAgo: string; logoBg: string; logoColor: string;
  logoInitial: string; website: string; accentColor: string;
};

export const FUNDING_ROUNDS: FundingRound[] = [
  { id: "anth-h",  company: "Anthropic",    slug: "anthropic",    round: "Series H",  amount: "$65B",   leadInvestor: "Altimeter Capital",  timeAgo: "2w ago",  logoBg: "#CC785C", logoColor: "#fff", logoInitial: "A", website: "anthropic.com",   accentColor: "#5c3020" },
  { id: "openai-r",company: "OpenAI",       slug: "openai",       round: "Private",   amount: "$122B",  leadInvestor: "SoftBank",           timeAgo: "2m ago",  logoBg: "#111111", logoColor: "#fff", logoInitial: "O", website: "openai.com",      accentColor: "#1a1a1a" },
  { id: "xai-20",  company: "xAI",          slug: "xai",          round: "Series E",  amount: "$20B",   leadInvestor: "Valor Equity",       timeAgo: "5m ago",  logoBg: "#222222", logoColor: "#fff", logoInitial: "X", website: "x.ai",            accentColor: "#2a2a2a" },
  { id: "cog-1b",  company: "Cognition AI", slug: "cognition-ai", round: "Series D",  amount: "$1B+",   leadInvestor: "Lux Capital",        timeAgo: "3m ago",  logoBg: "#5F27CD", logoColor: "#fff", logoInitial: "C", website: "cognition.ai",    accentColor: "#2e1566" },
  { id: "harvey-d",company: "Harvey",       slug: "harvey",       round: "Series D",  amount: "$300M",  leadInvestor: "Sequoia",            timeAgo: "4m ago",  logoBg: "#1C1C1E", logoColor: "#fff", logoInitial: "H", website: "harvey.ai",       accentColor: "#2a2a2e" },
  { id: "cursor-c",company: "Cursor",       slug: "cursor",       round: "Series C",  amount: "$900M",  leadInvestor: "Thrive Capital",     timeAgo: "5m ago",  logoBg: "#181818", logoColor: "#fff", logoInitial: "C", website: "cursor.com",      accentColor: "#1a1a1a" },
  { id: "eleven-c",company: "ElevenLabs",   slug: "elevenlabs",   round: "Series C",  amount: "$180M",  leadInvestor: "ICONIQ & a16z",      timeAgo: "5m ago",  logoBg: "#000000", logoColor: "#fff", logoInitial: "E", website: "elevenlabs.io",   accentColor: "#111111" },
  { id: "waymo-d", company: "Waymo",        slug: "waymo",        round: "Series D",  amount: "$16B",   leadInvestor: "Alphabet",           timeAgo: "4m ago",  logoBg: "#00A8E0", logoColor: "#fff", logoInitial: "W", website: "waymo.com",       accentColor: "#003a4d" },
  { id: "hipp-b",  company: "Hippocratic AI",slug:"hippocratic-ai",round: "Series B", amount: "$141M",  leadInvestor: "Kleiner Perkins",    timeAgo: "5m ago",  logoBg: "#00B894", logoColor: "#fff", logoInitial: "H", website: "hippocraticai.com",accentColor:"#004d3d" },
  { id: "scale-g", company: "Scale AI",     slug: "scale-ai",     round: "Growth",    amount: "$1.6B",  leadInvestor: "Accel",              timeAgo: "6m ago",  logoBg: "#FF6B35", logoColor: "#fff", logoInitial: "S", website: "scale.com",       accentColor: "#6b2e10" },
];

// ── Market sparkline ──────────────────────────────────────────
export const MARKET_SPARKLINE = [38, 42, 35, 48, 44, 56, 52, 65, 60, 72, 68, 80, 76, 88, 84, 92, 90, 100];