import type {
  Startup,
  Founder,
  Investor,
  Job,
  LiveFundingFeedItem,
  MarketMetrics,
  ResearchReport,
  StartupInvestorNode,
  FundingRadarItem,
  ForecastItem,
} from './types';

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
    fundingRaised: 18000.0, // $18B
    valuation: 157000.0, // $157B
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
    fundingRaised: 7300.0, // $7.3B
    valuation: 40000.0, // $40B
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
    fundingRaised: 1000.0, // $1.0B
    valuation: 8000.0, // $8B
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
    fundingRaised: 105.0, // $105M
    valuation: 1200.0, // $1.2B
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
    fundingRaised: 180.0, // $180M
    valuation: 1100.0, // $1.1B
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
    fundingRaised: 645.0, // $645M
    valuation: 6200.0, // $6.2B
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
    fundingRaised: 6000.0, // $6B
    valuation: 24000.0, // $24B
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
    fundingRaised: 196.0, // $196M
    valuation: 2000.0, // $2.0B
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
    fundingRaised: 360.0, // $360M
    valuation: 4600.0, // $4.6B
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
    fundingRaised: 106.0, // $106M
    valuation: 1500.0, // $1.5B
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
    fundingRaised: 400.0, // $400M
    valuation: 2400.0, // $2.4B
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
    fundingRaised: 156.0, // $156M
    valuation: 1000.0, // $1.0B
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
  }
];

export const FOUNDERS: Founder[] = [
  {
    id: "sam-altman",
    name: "Sam Altman",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "CEO of OpenAI. Former president of Y Combinator. Angel investor in Reddit, Stripe, Retro Biosciences, and Helion Energy.",
    education: "Stanford University (Computer Science, Left early)",
    previousCompanies: ["Loopt", "Y Combinator"],
    currentStartup: "OpenAI",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/sama",
    investments: ["Reddit", "Stripe", "Helion Energy", "Retro Biosciences", "Cursor"]
  },
  {
    id: "dario-amodei",
    name: "Dario Amodei",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Anthropic. Former VP of Research at OpenAI. Leading expert in AI safety and neural network scaling laws.",
    education: "Princeton University (PhD in Biophysics), Stanford (Postdoc)",
    previousCompanies: ["OpenAI", "Google", "Baidu"],
    currentStartup: "Anthropic",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: ["AI Safety Sandbox"]
  },
  {
    id: "aravind-srinivas",
    name: "Aravind Srinivas",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "CEO of Perplexity AI. Former Research Scientist in generative modeling and reinforcement learning at OpenAI, DeepMind, and Google.",
    education: "IIT Madras, UC Berkeley (PhD in CS)",
    previousCompanies: ["OpenAI", "Google", "DeepMind"],
    currentStartup: "Perplexity",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/aravsrinivas",
    investments: []
  },
  {
    id: "michael-truell",
    name: "Michael Truell",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Anysphere (the makers of Cursor). Building code interfaces powered by frontier language models.",
    education: "Harvard University (Computer Science)",
    previousCompanies: ["MIT Research Lab"],
    currentStartup: "Cursor",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/truell",
    investments: []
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
  }
];

export const LIVE_FUNDING_FEED: LiveFundingFeedItem[] = [
  {
    id: "feed-1",
    company: "Anthropic",
    category: "AI Assistant",
    amount: 3500.0, // $3.5B
    stage: "Series E",
    date: "Jun 2026",
    leadInvestor: "Amazon",
    timestamp: "Just Now"
  },
  {
    id: "feed-2",
    company: "OpenAI",
    category: "AI Research",
    amount: 6600.0, // $6.6B
    stage: "Series F",
    date: "May 2026",
    leadInvestor: "Thrive Capital",
    timestamp: "2 hours ago"
  },
  {
    id: "feed-3",
    company: "Perplexity",
    category: "AI Search",
    amount: 500.0, // $500M
    stage: "Series D",
    date: "May 2026",
    leadInvestor: "NEA",
    timestamp: "1 day ago"
  },
  {
    id: "feed-4",
    company: "Cursor (Anysphere)",
    category: "AI Coding",
    amount: 100.0, // $100M
    stage: "Series B",
    date: "Apr 2026",
    leadInvestor: "a16z",
    timestamp: "3 days ago"
  },
  {
    id: "feed-5",
    company: "xAI",
    category: "Generative AI",
    amount: 6000.0, // $6B
    stage: "Series B",
    date: "Mar 2026",
    leadInvestor: "Sequoia Capital",
    timestamp: "1 week ago"
  },
  {
    id: "feed-6",
    company: "Mistral AI",
    category: "Generative AI",
    amount: 645.0, // $645M
    stage: "Series B",
    date: "Feb 2026",
    leadInvestor: "General Catalyst",
    timestamp: "2 weeks ago"
  },
  {
    id: "feed-7",
    company: "ElevenLabs",
    category: "Voice AI",
    amount: 80.0, // $80M
    stage: "Series B",
    date: "Feb 2026",
    leadInvestor: "Andreessen Horowitz",
    timestamp: "3 weeks ago"
  }
];

export const JOBS: Job[] = [
  {
    id: "job-1",
    title: "Senior AI Engineer",
    company: "OpenAI",
    salary: "$250k - $400k",
    location: "San Francisco, CA",
    remote: false,
    applyUrl: "https://openai.com/careers",
    experienceRequired: "5+ Years",
    category: "AI Coding",
    stack: ["Python", "PyTorch", "Rust", "Ray", "Triton"],
    equity: "0.1% - 0.25% ($PPU format)",
    perks: ["Unlimited PTO", "Complimentary gourmet meals", "$10,000 learning budget", "Full health premium coverage"],
    backedBy: "Microsoft, Thrive Capital, Khosla Ventures",
    responsibilities: [
      "Drive alignment, pre-training, or fine-tuning pipelines for frontier GPT-5 scale architectures.",
      "Optimize local execution caching nodes and sub-100ms multi-agent reasoning paths.",
      "Architect reliable distributed inference engines across H100/B200 GPU superclusters."
    ],
    postedDate: "1 day ago"
  },
  {
    id: "job-2",
    title: "Principal ML Research Engineer",
    company: "Anthropic",
    salary: "$280k - $450k",
    location: "Remote (USA/SFO Hybrid)",
    remote: true,
    applyUrl: "https://anthropic.com/careers",
    experienceRequired: "6+ Years",
    category: "Generative AI",
    stack: ["Python", "PyTorch", "Kubernetes", "CUDA", "S3"],
    equity: "0.15% - 0.35% (Pre-IPO Equity)",
    perks: ["401k match with 4%", "Home office setup stipend ($5k)", "Health/wellness monthly allowance", "Bi-annual team retreats"],
    backedBy: "Google, Amazon, Menlo Ventures",
    responsibilities: [
      "Develop novel mechanistic interpretability tooling to inspect neural weight alignments in Claude-4 series.",
      "Integrate strict policy-bound Constitutional AI architectures into sequential decision loops.",
      "Conduct scaling-law experiments to optimize token cost structures and context extensions up to 2M tokens."
    ],
    postedDate: "2 days ago"
  },
  {
    id: "job-3",
    title: "Lead Systems & IDE Developer",
    company: "Cursor (Anysphere)",
    salary: "$220k - $340k",
    location: "San Francisco, CA",
    remote: false,
    applyUrl: "https://cursor.com/careers",
    experienceRequired: "4+ Years",
    category: "AI Coding",
    stack: ["TypeScript", "C++", "Rust", "Node.js", "Electron"],
    equity: "0.5% - 1.2% (Generous early stage stock options)",
    perks: ["Flexible working hours", "Top tier custom workstation build", "Unlimited book/education expense", "Equity buy-back options"],
    backedBy: "a16z, Stripe founders, Nat Friedman",
    responsibilities: [
      "Architect the next-generation offline semantic indexers embedded in the desktop IDE engine.",
      "Optimize local tree-sitter AST parsers and real-time cursor tracking predictive models.",
      "Design advanced multi-file edit projection systems leveraging sparse contextual inputs."
    ],
    postedDate: "Just now"
  },
  {
    id: "job-4",
    title: "Lead Search Systems Architect",
    company: "Perplexity AI",
    salary: "$200k - $320k",
    location: "San Francisco, CA",
    remote: false,
    applyUrl: "https://perplexity.ai/careers",
    experienceRequired: "5+ Years",
    category: "AI Search",
    stack: ["Go", "Python", "C++", "Vespa Vector DB", "Redis"],
    equity: "0.2% - 0.45% Class A Stock",
    perks: ["Fully catered SFO workspace", "Weekly group fitness training", "Premium health insurance", "Parental leave of 18 weeks"],
    backedBy: "NVIDIA, Jeff Bezos, NEA, IVP",
    responsibilities: [
      "Design high-throughput low-latency retrieval web-scraping pipelines backing the global query engine.",
      "Integrate private publisher licensing compensations dynamically via programmatic API metrics tracking.",
      "Supercharge real-time search routing networks to select optimal multi-source citation trees within 15ms."
    ],
    postedDate: "3 days ago"
  },
  {
    id: "job-5",
    title: "Distributed Training Specialist",
    company: "xAI",
    salary: "$300k - $500k",
    location: "Memphis, TN (Colossus Site)",
    remote: false,
    applyUrl: "https://x.ai/careers",
    experienceRequired: "5+ Years",
    category: "Generative AI",
    stack: ["JAX", "C++", "CUDA", "Triton", "InfiniBand"],
    equity: "0.25% - 0.6% (High growth options package)",
    perks: ["Colossus supercluster physical access", "Relocation assistance premium package", "Free Tesla lease option", "Full gym/wellness setup"],
    backedBy: "Elon Musk, Valor Equity Partners, Vy Capital",
    responsibilities: [
      "Fine-tune training scripts on the Colossus 100,000 H100 liquid-cooled GPU supercluster.",
      "Implement advanced parallel load configurations (Tensor, Pipeline, and ZeRO data setups) using JAX.",
      "Trace down obscure InfiniBand throughput bottlenecks and model-weight sync drop-rates."
    ],
    postedDate: "1 week ago"
  },
  {
    id: "job-6",
    title: "Senior Realtime Voice AI Architect",
    company: "ElevenLabs",
    salary: "$180k - $270k",
    location: "London, UK / Hybrid",
    remote: true,
    applyUrl: "https://elevenlabs.io/careers",
    experienceRequired: "3+ Years",
    category: "Generative AI",
    stack: ["Python", "PyTorch", "WebRTC", "C++", "Rust"],
    equity: "0.1% - 0.3% Venture Options",
    perks: ["Fully paid remote workspace hotdesking", "Annual home travel stipend ($3k)", "Latest Apple gear setup", "Mental health benefits"],
    backedBy: "Andreessen Horowitz, Sequoia Capital, SV Angel",
    responsibilities: [
      "Build sub-150ms text-to-speech dynamic conversational stream pipelines utilizing WebRTC standard channels.",
      "Optimize low-density sound neural networks to render human emotional spikes (breathing, laughter) on edge.",
      "Minimize memory buffers for low-latency voice translations across multi-language models."
    ],
    postedDate: "4 days ago"
  },
  {
    id: "job-7",
    title: "LLM Safety & RLHF Lead",
    company: "Scale AI",
    salary: "$220k - $310k",
    location: "San Francisco, CA",
    remote: false,
    applyUrl: "https://scale.com/careers",
    experienceRequired: "4+ Years",
    category: "Generative AI",
    stack: ["Python", "PyTorch", "Docker", "FastAPI", "PostgreSQL"],
    equity: "0.15% - 0.35% Pre-IPO Stock",
    perks: ["Uncapped meal stipends", "Custom private wellness desk setup", "Direct mentoring from leadership", "Annual tech gear refresh"],
    backedBy: "Founder's Fund, Spark Capital, Tiger Global",
    responsibilities: [
      "Manage human-in-the-loop expert pipeline alignment networks targeting custom model safety vectors.",
      "Architect scalable active Reinforcement Learning from Human Feedback (RLHF) and DPO loops.",
      "Deploy highly resilient REST APIs streaming millions of validation vectors to enterprise model consumers on-demand."
    ],
    postedDate: "1 week ago"
  },
  {
    id: "job-8",
    title: "Lead Legal AI Prompt Architect",
    company: "Harvey AI",
    salary: "$190k - $260k",
    location: "New York, NY",
    remote: false,
    applyUrl: "https://harvey.ai/careers",
    experienceRequired: "3+ Years",
    category: "AI Coding",
    stack: ["Python", "OpenAI API", "HuggingFace", "LangChain", "Faiss"],
    equity: "0.2% - 0.5% early options",
    perks: ["Premium legal resource subscriptions", "Medical/Dental/Vision 100% matched", "SaaS tooling credits", "Commuter transport pass"],
    backedBy: "Sequoia Capital, OpenAI Startup Fund",
    responsibilities: [
      "Develop ultra-precise retrieval-augmented generation (RAG) loops processing multi-gigabyte corporate merger filings.",
      "Design advanced structural system instructions mitigating hallucination margins in citation indices completely.",
      "Collaborate directly with Fortune-500 legal counsel teams to validate predictive citation logic."
    ],
    postedDate: "5 days ago"
  },
  {
    id: "job-9",
    title: "Senior Enterprise Retrieval Engineer",
    company: "Glean",
    salary: "$210k - $290k",
    location: "Palo Alto, CA",
    remote: false,
    applyUrl: "https://glean.com/careers",
    experienceRequired: "4+ Years",
    category: "AI Search",
    stack: ["Go", "Java", "Kubernetes", "Elasticsearch", "Python"],
    equity: "0.12% - 0.28% Sovereign Equity",
    perks: ["Flexible PTO & hybrid policy", "Wellness reimbursement monthly", "Top 401k matching plan", "Paid child tutoring allowances"],
    backedBy: "Lightspeed Venture Partners, General Catalyst, Kleiner Perkins",
    responsibilities: [
      "Create high-performance enterprise connectors interfacing securely with Slack, Google Drive, and Jira assets.",
      "Incorporate robust role-based access controls (RBAC) into sub-millisecond semantic search models.",
      "Optimize local embedding pipelines to parse and chunk messy file structures cleanly at scale."
    ],
    postedDate: "2 days ago"
  },
  {
    id: "job-10",
    title: "Applied AI Agent Developer",
    company: "Klu",
    salary: "$160k - $240k",
    location: "Remote (Europe/Americas)",
    remote: true,
    applyUrl: "https://klu.ai/careers",
    experienceRequired: "2+ Years",
    category: "AI Coding",
    stack: ["Python", "TypeScript", "LangChain", "FastAPI", "Pinecone"],
    equity: "0.4% - 1.0% Seed Options",
    perks: ["Fully distributed sovereign structure", "$2,000 co-working space monthly support", "Annual retreat on Mediterranean", "Unlimited book purchases"],
    backedBy: "Y Combinator, First Round Capital",
    responsibilities: [
      "Build resilient autonomous agentic loops parsing multi-stage workflow actions in SaaS apps.",
      "Optimize agent fallback schemas when tool-call outputs produce bad JSON matrices.",
      "Monitor cost and token thresholds across live user customer session pipelines dynamically."
    ],
    postedDate: "2 weeks ago"
  },
  {
    id: "job-11",
    title: "Senior Vector DB Engineer",
    company: "Pinecone",
    salary: "$210k - $310k",
    location: "New York, NY / Hybrid",
    remote: false,
    applyUrl: "https://pinecone.io/careers",
    experienceRequired: "4+ Years",
    category: "AI Search",
    stack: ["Rust", "Go", "C++", "gRPC", "Kubernetes"],
    equity: "0.15% - 0.35% Series C Options",
    perks: ["Unlimited personal training stipends", "Gourmet snacks and top artisanal coffees", "Full health alignment program", "4-month paid primary parental care"],
    backedBy: "Andreessen Horowitz, ICONIQ Growth, Tiger Global",
    responsibilities: [
      "Optimize core low-latency vector quantization and index graph configurations (HNSW and custom implementations) in Rust.",
      "Improve index metadata filtering speed over billions of high-dimensional neural representations.",
      "Architect memory-mapped custom disk layout algorithms for high-speed edge lookups."
    ],
    postedDate: "1 week ago"
  },
  {
    id: "job-12",
    title: "Open Source Advocate & DevRel",
    company: "Hugging Face",
    salary: "$150k - $220k",
    location: "Paris, France / Hybrid",
    remote: true,
    applyUrl: "https://huggingface.co/careers",
    experienceRequired: "3+ Years",
    category: "Generative AI",
    stack: ["Python", "Transformers", "Gradio", "PyTorch", "Git"],
    equity: "0.15% - 0.3% options",
    perks: ["Yearly tech equipment grant of $4k", "Paris HQ access and travel matched", "Open-source work support", "Equal parental leave"],
    backedBy: "Coatue, Sequoia, Google, Salesforce",
    responsibilities: [
      "Empower the open science model ecosystem by translating complex foundational paper structures into clean Gradio hubs.",
      "Actively write tutorials, standard codebases, and tool chains helping developers fine-tune tiny-llama/gemma models.",
      "Evangelize democratic AI, developer pipelines, and model security across developer conferences worldwide."
    ],
    postedDate: "6 days ago"
  }
];

export const RESEARCH_REPORTS: ResearchReport[] = [
  {
    id: "report-1",
    title: "Top 100 AI Startups 2026",
    description: "An intensive directory mapping the fastest growing AI startups globally, based on valuation, employee counts, and ARR markers.",
    downloadCount: 4210,
    publishedDate: "May 2026",
    readTime: "18 mins"
  },
  {
    id: "report-2",
    title: "AI Funding Report",
    description: "Venture flow tracking for Gen AI, AI infrastructure and edge computing nodes. Historical charts and predictive forecast scenarios.",
    downloadCount: 3892,
    publishedDate: "Apr 2026",
    readTime: "12 mins"
  },
  {
    id: "report-3",
    title: "AI Hiring Trends",
    description: "Salary bands, experience benchmarks, and geodeviation mapping for frontier machine learning roles and research positions.",
    downloadCount: 2950,
    publishedDate: "Mar 2026",
    readTime: "15 mins"
  }
];

export const STARTUP_INVESTOR_RELATIONS: StartupInvestorNode[] = [
  {
    startupName: "OpenAI",
    investors: [
      { name: "Microsoft", type: "Corporate / Primary Partner" },
      { name: "Thrive Capital", type: "Lead Institutional" },
      { name: "Khosla Ventures", type: "First Seed Check" },
      { name: "Sequoia Capital", type: "Syndicate / Secondary" }
    ]
  },
  {
    startupName: "Anthropic",
    investors: [
      { name: "Google", type: "Strategic Cloud Partner" },
      { name: "Amazon", type: "Strategic Compute Partner" },
      { name: "Menlo Ventures", type: "Special Purpose Syndicate" },
      { name: "Spark Capital", type: "Lead Institutional Series B" }
    ]
  },
  {
    startupName: "Perplexity",
    investors: [
      { name: "NEA", type: "Lead Series D" },
      { name: "Bessemer Venture Partners", type: "Lead Series C" },
      { name: "NVIDIA", type: "Strategic Hardware" },
      { name: "Jeff Bezos", type: "Prominent Angel" }
    ]
  },
  {
    startupName: "Cursor",
    investors: [
      { name: "a16z", type: "Lead Series B" },
      { name: "Stripe", type: "Strategic FinTech Investor" },
      { name: "OpenAI Startup Fund", type: "Alliance / Seed Accelerator" }
    ]
  }
];

export const FUNDING_RADAR_ITEMS: FundingRadarItem[] = [
  { company: "Cognition Labs (Devin)", stage: "Series B", amount: 175, probabilityPercent: 92, confidence: "High" },
  { company: "Phind", stage: "Seeking Investment", amount: 45, probabilityPercent: 78, confidence: "Medium" },
  { company: "Anysphere", stage: "Recently Funded", amount: 100, probabilityPercent: 100, confidence: "High" },
  { company: "Physical Intelligence", stage: "Series A", amount: 120, probabilityPercent: 85, confidence: "High" },
  { company: "Harvey AI", stage: "Series B", amount: 100, probabilityPercent: 80, confidence: "Medium" },
  { company: "Midjourney", stage: "Seed Stage", amount: 0, probabilityPercent: 15, confidence: "Speculative" }, // Self-funded!
  { company: "Heyscience", stage: "IPO Ready", amount: 350, probabilityPercent: 65, confidence: "Medium" }
];

export const CHARTS_TREND_DATA = [
  { year: "2022", amount: 120, label: "$120B" },
  { year: "2023", amount: 160, label: "$160B" },
  { year: "2024", amount: 240, label: "$240B" },
  { year: "2025", amount: 420, label: "$420B" },
  { year: "2026", amount: 600, label: "$600B" }
];

export const FORECAST_ITEMS: ForecastItem[] = [
  { rank: 1, company: "Cognition Labs", category: "AI Coding", probability: 96, estimatedTimeline: "1-2 Months", targetAmount: 250 },
  { rank: 2, company: "Glean", category: "AI Search", probability: 88, estimatedTimeline: "2-3 Months", targetAmount: 180 },
  { rank: 3, company: "Physical Intelligence", category: "AI Robotics", probability: 85, estimatedTimeline: "3-4 Months", targetAmount: 200 },
  { rank: 4, company: "Poolside AI", category: "AI Coding", probability: 79, estimatedTimeline: "4-5 Months", targetAmount: 150 },
  { rank: 5, company: "Heyscience", category: "AI Education", probability: 72, estimatedTimeline: "5-6 Months", targetAmount: 80 }
];

export const HEATMAP_COUNTRIES = [
  { id: "usa", name: "United States", value: "$392B", percentage: 78.4, color: "#ff3b4e", rounds: 1240 },
  { id: "uk", name: "United Kingdom", value: "$41B", percentage: 8.2, color: "#e11d48", rounds: 240 },
  { id: "germany", name: "Germany", value: "$28B", percentage: 5.6, color: "#f43f5e", rounds: 154 },
  { id: "singapore", name: "Singapore", value: "$21B", percentage: 4.2, color: "#fda4af", rounds: 112 },
  { id: "india", name: "India", value: "$18B", percentage: 3.6, color: "#ffe4e6", rounds: 198 }
];
