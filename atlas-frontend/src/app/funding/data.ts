import { Startup, Founder, Investor, LiveFundingFeedItem, Job, ResearchReport, MarketMetrics, StartupInvestorNode, FundingRadarItem, ForecastItem } from './types';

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
  },
  {
    id: "ssi",
    name: "Safe Superintelligence",
    logo: "🛡️",
    website: "https://ssi.inc",
    description: "Developing safe superintelligence as the ultimate technical challenge. Focusing on pure research and engineering without near-term commercial distractions.",
    headquarters: "Palo Alto, CA",
    foundingYear: 2024,
    employeeCount: 25,
    fundingRaised: 1000.0, // $1.0B
    valuation: 5000.0, // $5.0B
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
    description: "Building the world's most capable AI for software development. Developing an autonomous software engineer that accelerates developer output.",
    headquarters: "Paris, France",
    foundingYear: 2023,
    employeeCount: 120,
    fundingRaised: 626.0, // $626M
    valuation: 3000.0, // $3.0B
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
    description: "Providing high-performance GPU cloud infrastructure engineered specifically for large-scale AI training, fine-tuning, and low-latency production inference.",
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
    description: "The premier data annotation engine for AI model development, delivering high-quality training dataset curation for generative models and autonomous agents.",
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
  },
  {
    id: "piotr-dabkowski",
    name: "Piotr Dabkowski",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CTO of ElevenLabs. Former Machine Learning Engineer at Google and research fellow specializing in audio deep learning models.",
    education: "University of Oxford, Cambridge University (Engineering)",
    previousCompanies: ["Google", "Oxford Research"],
    currentStartup: "ElevenLabs",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: ["AudioFlow AI", "VocalSync"]
  },
  {
    id: "mati-staniszewski",
    name: "Mati Staniszewski",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of ElevenLabs. Expert in scaling enterprise deployment networks and speech synthesis market solutions.",
    education: "Imperial College London (Mathematics and Computer Science)",
    previousCompanies: ["Palantir Technologies", "Opera Software"],
    currentStartup: "ElevenLabs",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: ["DeepAudio Systems"]
  },
  {
    id: "arthur-mensch",
    name: "Arthur Mensch",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Mistral AI. Renowned researcher behind open-weight frontier models. Prominent advocate for European open source compute.",
    education: "École Polytechnique, ENS Paris-Saclay (PhD in Applied Mathematics)",
    previousCompanies: ["Google DeepMind", "Inria"],
    currentStartup: "Mistral AI",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/arthurmensch",
    investments: ["Hugging Face", "Phind", "Poolside AI"]
  },
  {
    id: "elon-musk",
    name: "Elon Musk",
    photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Founder of xAI, SpaceX, Tesla, Neuralink, and The Boring Company. Pioneer in commercial spaceflight, electric vehicles, and frontier supercomputing clusters.",
    education: "University of Pennsylvania (Physics and Economics)",
    previousCompanies: ["PayPal", "Zip2", "OpenAI (Co-founder)"],
    currentStartup: "xAI",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/elonmusk",
    investments: ["Twitter/X", "SpaceX", "Tesla", "Neuralink", "Boring Company"]
  },
  {
    id: "scott-wu",
    name: "Scott Wu",
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Cognition Labs. Formidable competitive programmer (IOI Gold Medalist) building Devin, the first fully autonomous AI software engineer.",
    education: "Harvard University (Mathematics)",
    previousCompanies: ["Lunchclub Scale", "Competitive Coding Org"],
    currentStartup: "Cognition Labs",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/scottwu",
    investments: ["CodeScribe", "Sandbox Reasoning"]
  },
  {
    id: "arvind-jain",
    name: "Arvind Jain",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Glean. Previously co-founded Rubrik and spent over a decade as a Distinguished Engineer at Google leading search infra.",
    education: "IIT Delhi, University of Washington (Computer Science)",
    previousCompanies: ["Google", "Rubrik", "Akamai"],
    currentStartup: "Glean",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: ["Rubrik", "YugabyteDB", "Cohesity", "Temporal Technologies"]
  },
  {
    id: "winston-weinberg",
    name: "Winston Weinberg",
    photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Harvey AI. Legal workflow technology innovator applying large language models to automate legal risk research and contracts.",
    education: "University of Southern California (JD)",
    previousCompanies: ["O'Melveny & Myers LLP", "US Courts"],
    currentStartup: "Harvey AI",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: ["LegalSpace AI", "JurisPro"]
  },
  {
    id: "karol-hausman",
    name: "Karol Hausman",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Physical Intelligence. Robotics scholar and developer of specialized cognitive foundation brains for hardware controls.",
    education: "USC (PhD in Robotics), Stanford University (Research scholar)",
    previousCompanies: ["Google DeepMind", "Stanford AI Lab"],
    currentStartup: "Physical Intelligence",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/karolhausman",
    investments: ["RobotVibe", "Dexterous-X"]
  },
  {
    id: "victor-riparbelli",
    name: "Victor Riparbelli",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Synthesia. Pioneer in generative video synthesis leading the development of realistic commercial digital avatar simulations.",
    education: "IT University of Copenhagen (Information Technology)",
    previousCompanies: ["TechFounders", "VR Media Lab"],
    currentStartup: "Synthesia",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/vriparbelli",
    investments: ["Vidsy", "AvatarCast", "NeuraSync"]
  },
  {
    id: "ilya-sutskever",
    name: "Ilya Sutskever",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and Chief Scientist of Safe Superintelligence Inc. (SSI). Former Co-founder and Chief Scientist of OpenAI.",
    education: "University of Toronto (PhD in Computer Science)",
    previousCompanies: ["OpenAI", "Google"],
    currentStartup: "Safe Superintelligence",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/ilyasut",
    investments: []
  },
  {
    id: "jason-warner",
    name: "Jason Warner",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Poolside. Former CTO of GitHub, VP of Engineering at Heroku, and Venture Partner at Redpoint Ventures.",
    education: "University of Waterloo (Computer Science)",
    previousCompanies: ["GitHub", "Heroku", "Redpoint Ventures"],
    currentStartup: "Poolside",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: []
  },
  {
    id: "michael-intrator",
    name: "Michael Intrator",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of CoreWeave, the leading specialist GPU cloud provider. Managing infrastructure scaling for tier-1 foundations and research supercomputer systems.",
    education: "Columbia University (Public Policy & Analytics)",
    previousCompanies: ["Natural Gas Partners", "Hudson Ridge Asset Management"],
    currentStartup: "CoreWeave",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    investments: []
  },
  {
    id: "alexandr-wang",
    name: "Alexandr Wang",
    photo: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=256&h=256",
    bio: "Co-founder and CEO of Scale AI. MIT engineering scholar, recognized as one of the youngest self-made billionaires, building secure LLM alignment setups and data curation engines.",
    education: "Massachusetts Institute of Technology (Left early)",
    previousCompanies: ["Quora", "Addepar"],
    currentStartup: "Scale AI",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com/alexandr_wang",
    investments: ["Anysphere", "Cognition Labs", "AssemblyAI", "Synthesia"]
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
    logo: "🌉"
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
    amount: 1100.0, // $1.1B
    stage: "Series C",
    date: "Jun 2026",
    leadInvestor: "Coatue Management",
    timestamp: "Just Now"
  },
  {
    id: "feed-scaleai",
    company: "Scale AI",
    category: "AI Infrastructure",
    amount: 1000.0, // $1.0B
    stage: "Series F",
    date: "Jun 2026",
    leadInvestor: "Accel",
    timestamp: "45 mins ago"
  },
  {
    id: "feed-ssi",
    company: "Safe Superintelligence",
    category: "Generative AI",
    amount: 1000.0, // $1.0B
    stage: "Series A",
    date: "Jun 2026",
    leadInvestor: "Sequoia Capital",
    timestamp: "Just Now"
  },
  {
    id: "feed-poolside",
    company: "Poolside AI",
    category: "AI Coding",
    amount: 500.0, // $500M
    stage: "Series B",
    date: "Jun 2026",
    leadInvestor: "BC Partners",
    timestamp: "2 hours ago"
  },
  {
    id: "feed-suno",
    company: "Suno AI",
    category: "Voice AI",
    amount: 125.0, // $125M
    stage: "Series B",
    date: "May 2026",
    leadInvestor: "Lightspeed Venture Partners",
    timestamp: "5 hours ago"
  },
  {
    id: "feed-pika",
    company: "Pika Labs",
    category: "Generative AI",
    amount: 80.0, // $80M
    stage: "Series B",
    date: "May 2026",
    leadInvestor: "Spark Capital",
    timestamp: "1 day ago"
  },
  {
    id: "feed-1",
    company: "Anthropic",
    category: "AI Assistant",
    amount: 3500.0, // $3.5B
    stage: "Series E",
    date: "Jun 2026",
    leadInvestor: "Amazon",
    timestamp: "2 days ago"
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
  { company: "CoreWeave", stage: "Recently Funded", amount: 1100, probabilityPercent: 100, confidence: "High" },
  { company: "Scale AI", stage: "Recently Funded", amount: 1000, probabilityPercent: 100, confidence: "High" },
  { company: "Safe Superintelligence", stage: "Recently Funded", amount: 1000, probabilityPercent: 100, confidence: "High" },
  { company: "Poolside AI", stage: "Recently Funded", amount: 500, probabilityPercent: 100, confidence: "High" },
  { company: "Suno AI", stage: "Recently Funded", amount: 125, probabilityPercent: 100, confidence: "High" },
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
  { rank: 1, company: "CoreWeave", category: "AI Infrastructure", probability: 99, estimatedTimeline: "Completed", targetAmount: 1100 },
  { rank: 2, company: "Scale AI", category: "AI Infrastructure", probability: 98, estimatedTimeline: "Completed", targetAmount: 1000 },
  { rank: 3, company: "Safe Superintelligence", category: "AGI Research", probability: 99, estimatedTimeline: "Completed", targetAmount: 1000 },
  { rank: 4, company: "Cognition Labs", category: "AI Coding", probability: 96, estimatedTimeline: "1-2 Months", targetAmount: 250 },
  { rank: 5, company: "Glean", category: "AI Search", probability: 88, estimatedTimeline: "2-3 Months", targetAmount: 180 },
  { rank: 6, company: "Physical Intelligence", category: "AI Robotics", probability: 85, estimatedTimeline: "3-4 Months", targetAmount: 200 },
  { rank: 7, company: "Poolside AI", category: "AI Coding", probability: 94, estimatedTimeline: "Completed", targetAmount: 500 },
  { rank: 8, company: "Suno AI", category: "Voice/Audio AI", probability: 95, estimatedTimeline: "Completed", targetAmount: 125 },
  { rank: 9, company: "Heyscience", category: "AI Education", probability: 72, estimatedTimeline: "5-6 Months", targetAmount: 80 }
];

export const HEATMAP_COUNTRIES = [
  { id: "usa", name: "United States", value: "$392B", percentage: 78.4, color: "#ff3b4e", rounds: 1240 },
  { id: "uk", name: "United Kingdom", value: "$41B", percentage: 8.2, color: "#e11d48", rounds: 240 },
  { id: "germany", name: "Germany", value: "$28B", percentage: 5.6, color: "#f43f5e", rounds: 154 },
  { id: "singapore", name: "Singapore", value: "$21B", percentage: 4.2, color: "#fda4af", rounds: 112 },
  { id: "india", name: "India", value: "$18B", percentage: 3.6, color: "#ffe4e6", rounds: 198 }
];
