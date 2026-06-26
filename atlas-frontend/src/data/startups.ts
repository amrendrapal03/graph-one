export type BadgeColor = "coral"|"blue"|"green"|"purple"|"amber"|"teal"|"pink"|"orange"|"gray"|"indigo";

export type Startup = {
  id: string; name: string; slug: string; website: string;
  founded: number; hqCity: string; hqCountry: string;
  category: string; badgeColor: BadgeColor;
  employees: string; totalFunding: string; latestRound: string;
  leadInvestor: string; founders: string[];
  description: string; shortDesc: string;
  logoInitial: string; logoBg: string; logoColor: string;
  tags: string[];
  growth?: number; isNew?: boolean; isFeatured?: boolean;
  isTrending?: boolean; trendingRank?: number;
  sparkline?: number[]; trendingViews?: string;
  isEmerging?: boolean;
  isWatching?: boolean;
  isUnicorn?: boolean;
  valuation?: string;
  valuationAsOf?: string;
  isFrontierLab?: boolean;
  isOpenSource?: boolean;
  githubStars?: string;
  githubStarsAsOf?: string;
  latestUpdate?: string;
  collections?: string[];
  open_job_count?: number;
};

export const ALL_STARTUPS: Startup[] = [

  // ── GENERATIVE AI ─────────────────────────────────────────
  { id:"openai", name:"OpenAI", slug:"openai", website:"openai.com", founded:2015,
    hqCity:"San Francisco", hqCountry:"USA", category:"Generative AI", badgeColor:"blue",
    employees:"1,000+", totalFunding:"$190B+", latestRound:"Private", leadInvestor:"Microsoft",
    founders:["Sam Altman","Greg Brockman"], description:"Research and deployment company building safe AGI that benefits all of humanity.",
    shortDesc:"AI research and deployment company building safe AGI.",
    logoInitial:"O", logoBg:"#000000", logoColor:"#FFFFFF",
    tags:["LLM","AGI","ChatGPT","API"], isTrending:true, trendingRank:1, isFeatured:true,
    isUnicorn:true, valuation:"$852B", valuationAsOf:"Mar 2026",
    isFrontierLab:true,
    latestUpdate:"Confidentially filed a draft S-1 with the SEC (Jun 2026), eyeing an IPO above $1T", trendingViews:"18.4K views (7d)" },

  { id:"mistral", name:"Mistral AI", slug:"mistral", website:"mistral.ai", founded:2023,
    hqCity:"Paris", hqCountry:"France", category:"Generative AI", badgeColor:"blue",
    employees:"200+", totalFunding:"$3.05B+", latestRound:"Series C", leadInvestor:"ASML",
    founders:["Arthur Mensch"], description:"French AI lab building open and efficient frontier language models for developers worldwide.",
    shortDesc:"Open efficient frontier LLMs for developers.",
    logoInitial:"M", logoBg:"#FF6B35", logoColor:"#FFFFFF",
    tags:["LLM","Open Source","European AI"],
    isUnicorn:true, valuation:"€11.7B (~$13.8B)", valuationAsOf:"Sep 2025",
    isOpenSource:true,
    latestUpdate:"In early talks to raise €3B at a €20B valuation (Jun 2026)", githubStars:"10.8K", githubStarsAsOf:"Jun 2026", isEmerging:true },

  { id:"midjourney", name:"Midjourney", slug:"midjourney", website:"midjourney.com", founded:2021,
    hqCity:"San Francisco", hqCountry:"USA", category:"Generative AI", badgeColor:"purple",
    employees:"100+", totalFunding:"$200M", latestRound:"Bootstrapped", leadInvestor:"Self-funded",
    founders:["David Holz"], description:"Independent AI research lab producing image generation tools for creative professionals and artists.",
    shortDesc:"AI image generation for creative professionals.",
    logoInitial:"M", logoBg:"#0B0B17", logoColor:"#FFFFFF",
    tags:["Image Gen","Art","Creative AI"], isFeatured:true },

  { id:"stability-ai", name:"Stability AI", slug:"stability-ai", website:"stability.ai", founded:2020,
    hqCity:"London", hqCountry:"UK", category:"Generative AI", badgeColor:"purple",
    employees:"200+", totalFunding:"$200M+", latestRound:"Series A", leadInvestor:"Coatue",
    founders:["Emad Mostaque"], description:"Activating humanity's potential through open AI development — creators of Stable Diffusion.",
    shortDesc:"Open AI models including Stable Diffusion.",
    logoInitial:"S", logoBg:"#6C3483", logoColor:"#FFFFFF",
    tags:["Image Gen","Open Source","Stable Diffusion"],
    isOpenSource:true },

  { id:"xai", name:"xAI", slug:"xai", website:"x.ai", founded:2023,
    hqCity:"San Francisco", hqCountry:"USA", category:"Generative AI", badgeColor:"gray",
    employees:"1,000+", totalFunding:"$20B+", latestRound:"Merged into SpaceX", leadInvestor:"SpaceX",
    founders:["Elon Musk"], description:"AI company building Grok, a truthseeking AI assistant integrated with real-time data from X.",
    shortDesc:"Grok AI — truthseeking AI with real-time data.",
    logoInitial:"X", logoBg:"#000000", logoColor:"#FFFFFF",
    tags:["LLM","Grok","Real-time AI"], isTrending:true, trendingRank:6, isFeatured:true,
    isUnicorn:true, valuation:"$250B", valuationAsOf:"Feb 2026",
    isFrontierLab:true,
    latestUpdate:"Merged into SpaceX (Feb 2026) as part of a combined $1.25T entity ahead of SpaceX's IPO", trendingViews:"11.7K views (7d)" },

  { id:"reka-ai", name:"Reka AI", slug:"reka-ai", website:"reka.ai", founded:2022,
    hqCity:"Sunnyvale", hqCountry:"USA", category:"Generative AI", badgeColor:"purple",
    employees:"50-200", totalFunding:"$168M+", latestRound:"Series B", leadInvestor:"NVIDIA",
    founders:["Dani Yogatama","Yi Tay"], description:"Multimodal AI lab building efficient frontier models that understand text, images, video and audio.",
    shortDesc:"Efficient multimodal AI models for enterprise.",
    logoInitial:"R", logoBg:"#5B21B6", logoColor:"#FFFFFF",
    tags:["Multimodal","LLM","Enterprise AI"], isNew:true, isEmerging:true,
    isUnicorn:true, valuation:"$1B", valuationAsOf:"Jul 2025",
    latestUpdate:"Crossed unicorn status with a $110M round backed by Nvidia and Snowflake; agreed to merge with Moonvalley AI (May 2026)" },

  // ── AI SAFETY ─────────────────────────────────────────────
  { id:"anthropic", name:"Anthropic", slug:"anthropic", website:"anthropic.com", founded:2021,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Safety", badgeColor:"blue",
    employees:"1,000+", totalFunding:"$132B+", latestRound:"Series H", leadInvestor:"Altimeter Capital",
    founders:["Dario Amodei","Daniela Amodei"], description:"AI safety and research company building reliable, interpretable, and steerable AI systems.",
    shortDesc:"AI safety and research company.",
    logoInitial:"A", logoBg:"#CC785C", logoColor:"#FFFFFF",
    tags:["LLM","Safety","Claude","API"], isTrending:true, trendingRank:2,
    isUnicorn:true, valuation:"$965B", valuationAsOf:"May 2026",
    isFrontierLab:true,
    latestUpdate:"Closed a $65B Series H at a $965B valuation; run-rate revenue passed $47B (May 2026)", trendingViews:"16.1K views (7d)", collections:["openai-alumni"] },

  { id:"deepmind", name:"Google DeepMind", slug:"deepmind", website:"deepmind.com", founded:2010,
    hqCity:"London", hqCountry:"UK", category:"AI Safety", badgeColor:"blue",
    employees:"5,000+", totalFunding:"$500M+", latestRound:"Strategic", leadInvestor:"Google",
    founders:["Demis Hassabis","Shane Legg"], description:"Leading AI research lab responsible for AlphaFold, Gemini, and breakthroughs in protein structure prediction.",
    shortDesc:"AI research lab behind AlphaFold and Gemini.",
    logoInitial:"D", logoBg:"#4285F4", logoColor:"#FFFFFF",
    tags:["Research","AlphaFold","Gemini","Safety"],
    isFrontierLab:true },

  { id:"apollo-research", name:"Apollo Research", slug:"apollo-research", website:"apolloresearch.ai", founded:2023,
    hqCity:"London", hqCountry:"UK", category:"AI Safety", badgeColor:"indigo",
    employees:"50+", totalFunding:"$10M+", latestRound:"Seed", leadInvestor:"Open Philanthropy",
    founders:["Marius Hobbhahn"], description:"AI safety evaluations company that stress-tests frontier AI models for dangerous capabilities and deceptive behaviors.",
    shortDesc:"Evaluations and safety testing for frontier AI.",
    logoInitial:"A", logoBg:"#2C3E50", logoColor:"#FFFFFF",
    tags:["AI Evals","Safety","Red Teaming"], isEmerging:true },

  { id:"ssi", name:"Safe Superintelligence", slug:"ssi", website:"ssi.inc", founded:2024,
    hqCity:"Palo Alto", hqCountry:"USA", category:"AI Safety", badgeColor:"gray",
    employees:"50+", totalFunding:"$3B+", latestRound:"Series B", leadInvestor:"Greenoaks Capital",
    founders:["Ilya Sutskever","Daniel Gross","Daniel Levy"], description:"Stealth AI lab pursuing a single goal — a safe superintelligence — insulated from short-term commercial pressure.",
    shortDesc:"Stealth lab building safe superintelligence.",
    logoInitial:"S", logoBg:"#1C1C1E", logoColor:"#FFFFFF",
    tags:["Superintelligence","Safety","Research"], collections:["openai-alumni"],
    isUnicorn:true, valuation:"$32B", valuationAsOf:"Mar 2026",
    isFrontierLab:true,
    latestUpdate:"Raised $2B led by Greenoaks at a $32B valuation, with Nvidia and Alphabet among backers (Mar 2026)" },

  { id:"meta-superintelligence-labs", name:"Meta Superintelligence Labs", slug:"meta-superintelligence-labs", website:"ai.meta.com", founded:2025,
    hqCity:"Menlo Park", hqCountry:"USA", category:"AI Safety", badgeColor:"blue",
    employees:"1,000+", totalFunding:"$14.3B+", latestRound:"Strategic", leadInvestor:"Meta",
    founders:["Alexandr Wang"], description:"Meta's frontier AI research division pursuing superintelligence, formed around the Scale AI investment.",
    shortDesc:"Meta's frontier superintelligence research lab.",
    logoInitial:"M", logoBg:"#0668E1", logoColor:"#FFFFFF",
    tags:["Llama","Superintelligence","Research"],
    isFrontierLab:true,
    latestUpdate:"Formed in 2025 around Meta's $14.3B Scale AI stake, with Alexandr Wang installed as Chief AI Officer" },

  // ── AI AGENTS ─────────────────────────────────────────────
  { id:"cognition-ai", name:"Cognition AI", slug:"cognition-ai", website:"cognition.ai", founded:2023,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Agents", badgeColor:"purple",
    employees:"50+", totalFunding:"$200M+", latestRound:"Series B", leadInvestor:"Founders Fund",
    founders:["Scott Wu"], description:"Building Devin, the world's first fully autonomous AI software engineer that codes independently.",
    shortDesc:"Building Devin, the autonomous AI software engineer.",
    logoInitial:"C", logoBg:"#5F27CD", logoColor:"#FFFFFF",
    tags:["Coding Agents","Devin","Software Engineering"], collections:["openai-alumni-adjacent"],
    isUnicorn:true, valuation:"$26B", valuationAsOf:"May 2026",
    latestUpdate:"Closed $1B+ Series D at a $26B valuation; annualized revenue run-rate hit $492M (May 2026)" },

  { id:"adept-ai", name:"Adept AI", slug:"adept-ai", website:"adept.ai", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Agents", badgeColor:"purple",
    employees:"200+", totalFunding:"$415M+", latestRound:"Series B", leadInvestor:"General Catalyst",
    founders:["David Luan"], description:"Building general intelligence that takes actions in software to automate complex workflows.",
    shortDesc:"AI agents that automate complex software workflows.",
    logoInitial:"A", logoBg:"#6C5CE7", logoColor:"#FFFFFF",
    tags:["Agents","Automation","Enterprise"], collections:["openai-alumni"] },

  { id:"letta", name:"Letta", slug:"letta", website:"letta.ai", founded:2023,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Agents", badgeColor:"orange",
    employees:"50+", totalFunding:"$30M+", latestRound:"Series A", leadInvestor:"a16z",
    founders:["Charles Packer","Sarah Wooders"], description:"Open-source framework for building stateful, memory-enabled LLM agents previously known as MemGPT.",
    shortDesc:"Stateful memory-enabled LLM agents framework.",
    logoInitial:"L", logoBg:"#F57C00", logoColor:"#FFFFFF",
    tags:["Memory","Open Source","Agents"], isNew:true,
    isOpenSource:true, isEmerging:true },

  { id:"h-company", name:"H Company", slug:"h-company", website:"hcompany.ai", founded:2023,
    hqCity:"Paris", hqCountry:"France", category:"AI Agents", badgeColor:"gray",
    employees:"50+", totalFunding:"$220M+", latestRound:"Seed", leadInvestor:"Accel",
    founders:["Laurent Sifre","Karl Tuyls"], description:"Building autonomous AI agents trained on human interaction data to complete complex digital tasks.",
    shortDesc:"Autonomous AI agents for complex digital tasks.",
    logoInitial:"H", logoBg:"#2C3E50", logoColor:"#FFFFFF",
    tags:["Agents","Autonomy","LLM"], isNew:true, isEmerging:true },

  { id:"word-agents", name:"Wordware", slug:"wordware", website:"wordware.ai", founded:2024,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Agents", badgeColor:"indigo",
    employees:"50+", totalFunding:"$30M+", latestRound:"Seed", leadInvestor:"Benchmark",
    founders:["Robert Chandler","Filip Kozera"], description:"AI development platform letting anyone build powerful AI agents and apps without deep engineering knowledge.",
    shortDesc:"No-code platform for building AI agents.",
    logoInitial:"W", logoBg:"#4F46E5", logoColor:"#FFFFFF",
    tags:["No-Code","Agents","Developer Tools"], isNew:true },

  // ── AI CODING ─────────────────────────────────────────────
  { id:"cursor", name:"Cursor", slug:"cursor", website:"cursor.com", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Coding", badgeColor:"orange",
    employees:"200+", totalFunding:"$3.5B+", latestRound:"Series D", leadInvestor:"Accel",
    founders:["Michael Truell"], description:"AI-first code editor with deep codebase understanding, pair programming and autonomous coding.",
    shortDesc:"AI-first code editor for developers.",
    logoInitial:"C", logoBg:"#181818", logoColor:"#FFFFFF",
    tags:["Coding","IDE","Developer Tools"], isTrending:true, trendingRank:4,
    growth:312, sparkline:[22,28,35,38,50,54,62,70,84,100],
    isUnicorn:true, valuation:"$60B", valuationAsOf:"Jun 2026",
    latestUpdate:"SpaceX agreed to acquire parent company Anysphere for $60B (Jun 2026)", trendingViews:"15.2K views (7d)" },

  { id:"windsurf", name:"Windsurf", slug:"windsurf", website:"windsurf.com", founded:2021,
    hqCity:"Mountain View", hqCountry:"USA", category:"AI Coding", badgeColor:"blue",
    employees:"200+", totalFunding:"$240M+", latestRound:"Series C", leadInvestor:"General Catalyst",
    founders:["Varun Mohan"], description:"AI coding assistant and IDE offering free autocomplete, chat, and code generation for 70+ languages.",
    shortDesc:"Free AI coding assistant and IDE.",
    logoInitial:"W", logoBg:"#0984E3", logoColor:"#FFFFFF",
    tags:["Coding","IDE","Free AI Tools"],
    growth:245, sparkline:[18,24,30,36,46,50,60,70,82,100] },

  { id:"lovable", name:"Lovable", slug:"lovable", website:"lovable.dev", founded:2023,
    hqCity:"London", hqCountry:"UK", category:"AI Coding", badgeColor:"pink",
    employees:"50+", totalFunding:"$30M+", latestRound:"Series A", leadInvestor:"Creandum",
    founders:["Anton Osika"], description:"AI full-stack engineer that builds complete web apps from a single text prompt — no coding required.",
    shortDesc:"Build full web apps from a text prompt.",
    logoInitial:"L", logoBg:"#EC4899", logoColor:"#FFFFFF",
    tags:["App Builder","No-Code","Full Stack"], isNew:true },

  // ── AI SEARCH ─────────────────────────────────────────────
  { id:"perplexity", name:"Perplexity", slug:"perplexity", website:"perplexity.ai", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Search", badgeColor:"teal",
    employees:"200+", totalFunding:"$1.72B+", latestRound:"Series E-6", leadInvestor:"IVP",
    founders:["Aravind Srinivas"], description:"AI-powered search engine delivering real answers to complex questions in real-time.",
    shortDesc:"AI-powered search engine for real answers.",
    logoInitial:"P", logoBg:"#1DB8A8", logoColor:"#FFFFFF",
    tags:["Search","LLM","Answer Engine"], isTrending:true, trendingRank:3,
    growth:420, sparkline:[18,25,22,38,44,40,55,65,72,100],
    isUnicorn:true, valuation:"$22.6B", valuationAsOf:"Jan 2026", trendingViews:"12.3K views (7d)" },

  { id:"glean", name:"Glean", slug:"glean", website:"glean.com", founded:2019,
    hqCity:"Palo Alto", hqCountry:"USA", category:"AI Search", badgeColor:"green",
    employees:"500+", totalFunding:"$600M+", latestRound:"Series F", leadInvestor:"Wellington",
    founders:["Arvind Jain"], description:"AI-powered work assistant and enterprise search connecting all company knowledge sources.",
    shortDesc:"AI work assistant and enterprise search.",
    logoInitial:"G", logoBg:"#0F9D58", logoColor:"#FFFFFF",
    tags:["Enterprise Search","RAG","Productivity"], isEmerging:true },

  { id:"phind", name:"Phind", slug:"phind", website:"phind.com", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Search", badgeColor:"teal",
    employees:"50+", totalFunding:"$10M+", latestRound:"Seed", leadInvestor:"Combinator",
    founders:["Michael Royzen"], description:"AI search engine specifically designed for developers to find technical answers and code examples fast.",
    shortDesc:"AI search engine built for developers.",
    logoInitial:"P", logoBg:"#0984E3", logoColor:"#FFFFFF",
    tags:["Developer Search","Code Search","AI Search"], isNew:true },

  { id:"exa-ai", name:"Exa AI", slug:"exa-ai", website:"exa.ai", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Search", badgeColor:"purple",
    employees:"50+", totalFunding:"$17M+", latestRound:"Series A", leadInvestor:"Sequoia",
    founders:["Jeff Wang"], description:"AI-native search engine that finds semantically similar web content using neural embeddings rather than keywords.",
    shortDesc:"Neural semantic search API for AI apps.",
    logoInitial:"E", logoBg:"#7C3AED", logoColor:"#FFFFFF",
    tags:["Semantic Search","API","Neural Search"] },

  // ── AI INFRASTRUCTURE ─────────────────────────────────────
  { id:"scale-ai", name:"Scale AI", slug:"scale-ai", website:"scale.com", founded:2016,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"orange",
    employees:"1,000+", totalFunding:"$15.9B+", latestRound:"Strategic", leadInvestor:"Meta",
    founders:["Alexandr Wang"], description:"Data labeling and AI infrastructure powering the world's leading AI models and applications.",
    shortDesc:"AI data labeling and infrastructure platform.",
    logoInitial:"S", logoBg:"#FF6B35", logoColor:"#FFFFFF",
    tags:["Data Labeling","RLHF","Government AI"], isFeatured:true,
    isUnicorn:true, valuation:"$29B", valuationAsOf:"Jun 2025",
    latestUpdate:"Meta took a 49% stake for $14.3B (2025); founder Alexandr Wang moved to lead Meta Superintelligence Labs" },

  { id:"databricks", name:"Databricks", slug:"databricks", website:"databricks.com", founded:2013,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"amber",
    employees:"5,000+", totalFunding:"$20.2B+", latestRound:"Series L", leadInvestor:"Insight Partners",
    founders:["Ali Ghodsi"], description:"Unified data analytics and AI platform built on Apache Spark and Delta Lake for enterprises.",
    shortDesc:"Unified data and AI platform for enterprises.",
    logoInitial:"D", logoBg:"#E8360C", logoColor:"#FFFFFF",
    tags:["Data","Lakehouse","ML Platform"], isFeatured:true,
    isUnicorn:true, valuation:"$134B", valuationAsOf:"Feb 2026",
    latestUpdate:"In talks to raise at a $165–175B valuation on a $5.4B revenue run-rate (Jun 2026)" },

  { id:"langchain", name:"LangChain", slug:"langchain", website:"langchain.com", founded:2023,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"green",
    employees:"50+", totalFunding:"$125M+", latestRound:"Series B", leadInvestor:"IVP",
    founders:["Harrison Chase"], description:"Framework for building LLM-powered applications with chains, agents, memory and RAG.",
    shortDesc:"Framework for building LLM applications.",
    logoInitial:"L", logoBg:"#1ABC9C", logoColor:"#FFFFFF",
    tags:["LLM Framework","Open Source","Agents"],
    isOpenSource:true, githubStars:"140K", githubStarsAsOf:"Jun 2026" },

  { id:"llamaindex", name:"LlamaIndex", slug:"llamaindex", website:"llamaindex.ai", founded:2023,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"amber",
    employees:"50+", totalFunding:"$27M+", latestRound:"Series A", leadInvestor:"Greylock",
    founders:["Jerry Liu"], description:"Data framework for building LLM applications with retrieval-augmented generation pipelines.",
    shortDesc:"RAG framework for LLM applications.",
    logoInitial:"L", logoBg:"#E67E22", logoColor:"#FFFFFF",
    tags:["RAG","LLM Framework","Open Source"],
    isOpenSource:true, githubStars:"50K", githubStarsAsOf:"Jun 2026" },

  { id:"hugging-face", name:"Hugging Face", slug:"hugging-face", website:"huggingface.co", founded:2016,
    hqCity:"New York", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"amber",
    employees:"200+", totalFunding:"$395M+", latestRound:"Series D", leadInvestor:"Salesforce Ventures",
    founders:["Clément Delangue","Julien Chaumond"], description:"The AI community's open platform for sharing models, datasets, and Spaces — the GitHub of AI.",
    shortDesc:"Open platform for AI models and datasets.",
    logoInitial:"H", logoBg:"#FFD21E", logoColor:"#111111",
    tags:["Open Source","Model Hub","Community"],
    isOpenSource:true, githubStars:"160K", githubStarsAsOf:"May 2026", isEmerging:true },

  { id:"ollama", name:"Ollama", slug:"ollama", website:"ollama.com", founded:2023,
    hqCity:"Palo Alto", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"gray",
    employees:"50+", totalFunding:"$30M+", latestRound:"Seed", leadInvestor:"a16z",
    founders:["Jeffrey Morgan","Michael Chiang"], description:"Open-source runtime for downloading, managing, and running large language models locally on any machine.",
    shortDesc:"Run open-source LLMs locally with one command.",
    logoInitial:"O", logoBg:"#000000", logoColor:"#FFFFFF",
    tags:["Local LLM","Open Source","Developer Tools"],
    isOpenSource:true, githubStars:"175K", githubStarsAsOf:"Jun 2026",
    latestUpdate:"Crossed 175K GitHub stars and 52M monthly downloads as local inference adoption surged (Jun 2026)" },

  { id:"fireworks-ai", name:"Fireworks AI", slug:"fireworks-ai", website:"fireworks.ai", founded:2022,
    hqCity:"Redwood City", hqCountry:"USA", category:"AI Infrastructure", badgeColor:"orange",
    employees:"50+", totalFunding:"$77M+", latestRound:"Series B", leadInvestor:"Sequoia",
    founders:["Lin Qiao"], description:"Fastest inference platform for generative AI, running open-source models at blazing speed.",
    shortDesc:"Fastest inference platform for open-source AI.",
    logoInitial:"F", logoBg:"#F57C00", logoColor:"#FFFFFF",
    tags:["Inference","LLM Platform","Speed"], isWatching:true },

  { id:"cohere", name:"Cohere", slug:"cohere", website:"cohere.com", founded:2019,
    hqCity:"Toronto", hqCountry:"Canada", category:"AI Infrastructure", badgeColor:"teal",
    employees:"500+", totalFunding:"$900M+", latestRound:"Growth", leadInvestor:"Radical Ventures",
    founders:["Aidan Gomez"], description:"Enterprise AI platform with LLMs for search, summarization, and generation at scale.",
    shortDesc:"Enterprise AI platform with LLMs.",
    logoInitial:"C", logoBg:"#3B5BDB", logoColor:"#FFFFFF",
    tags:["LLM","Enterprise","NLP","API"] },

  // ── AI HEALTHCARE ─────────────────────────────────────────
  { id:"abridge", name:"Abridge", slug:"abridge", website:"abridge.com", founded:2018,
    hqCity:"Pittsburgh", hqCountry:"USA", category:"AI Healthcare", badgeColor:"green",
    employees:"200+", totalFunding:"$460M+", latestRound:"Series D", leadInvestor:"Lightspeed",
    founders:["Shiv Rao"], description:"AI medical documentation platform converting patient-physician conversations to structured clinical notes.",
    shortDesc:"AI clinical documentation from conversations.",
    logoInitial:"A", logoBg:"#0984E3", logoColor:"#FFFFFF",
    tags:["Healthcare","Clinical NLP","Documentation"] },

  // ── AI VOICE ──────────────────────────────────────────────
  { id:"elevenlabs", name:"ElevenLabs", slug:"elevenlabs", website:"elevenlabs.io", founded:2022,
    hqCity:"New York", hqCountry:"USA", category:"AI Voice", badgeColor:"purple",
    employees:"200+", totalFunding:"$280M+", latestRound:"Series D", leadInvestor:"Sequoia",
    founders:["Mati Staniszewski"], description:"AI voice platform generating ultra-realistic synthetic speech in 29 languages with voice cloning.",
    shortDesc:"AI voice platform for voice generation.",
    logoInitial:"E", logoBg:"#000000", logoColor:"#FFFFFF",
    tags:["Voice","TTS","Audio","API"], isTrending:true, trendingRank:5, trendingViews:"9.4K views (7d)" },

  // ── AI VIDEO ──────────────────────────────────────────────
  { id:"runway", name:"Runway", slug:"runway", website:"runwayml.com", founded:2018,
    hqCity:"New York", hqCountry:"USA", category:"AI Video", badgeColor:"purple",
    employees:"200+", totalFunding:"$500M+", latestRound:"Series E", leadInvestor:"General Atlantic",
    founders:["Cristobal Valenzuela"], description:"Multi-modal AI tools for video generation, editing, and creative storytelling workflows.",
    shortDesc:"AI video generation and editing tools.",
    logoInitial:"R", logoBg:"#1A1A2E", logoColor:"#FFFFFF",
    tags:["Video Gen","Creative AI","Gen-2"] },

  { id:"synthesia", name:"Synthesia", slug:"synthesia", website:"synthesia.io", founded:2017,
    hqCity:"London", hqCountry:"UK", category:"AI Video", badgeColor:"purple",
    employees:"500+", totalFunding:"$330M+", latestRound:"Series E", leadInvestor:"Accel",
    founders:["Victor Riparbelli"], description:"AI video generation platform creating professional videos with AI avatars from text scripts.",
    shortDesc:"AI video platform with AI avatars.",
    logoInitial:"S", logoBg:"#7C3AED", logoColor:"#FFFFFF",
    tags:["Video AI","Avatars","Enterprise"],
    growth:289, sparkline:[26,30,38,42,50,54,62,68,80,100] },

  { id:"pika", name:"Pika", slug:"pika", website:"pika.art", founded:2023,
    hqCity:"Palo Alto", hqCountry:"USA", category:"AI Video", badgeColor:"pink",
    employees:"50+", totalFunding:"$135M+", latestRound:"Series B", leadInvestor:"Lightspeed",
    founders:["Demi Guo"], description:"AI-powered video creation tool letting anyone create and edit professional videos from text.",
    shortDesc:"AI video creation from text prompts.",
    logoInitial:"P", logoBg:"#E040FB", logoColor:"#FFFFFF",
    tags:["Video Gen","Creative","Text-to-Video"],
    growth:198, sparkline:[28,32,38,44,50,58,64,72,82,100] },

  // ── AI ROBOTICS ───────────────────────────────────────────
  { id:"figure-ai", name:"Figure AI", slug:"figure-ai", website:"figure.ai", founded:2022,
    hqCity:"Sunnyvale", hqCountry:"USA", category:"AI Robotics", badgeColor:"gray",
    employees:"200+", totalFunding:"$850M+", latestRound:"Series C", leadInvestor:"Microsoft",
    founders:["Brett Adcock"], description:"Building general-purpose humanoid robots capable of autonomous complex real-world tasks.",
    shortDesc:"General-purpose humanoid robot company.",
    logoInitial:"F", logoBg:"#2D3436", logoColor:"#FFFFFF",
    tags:["Robotics","Humanoid","AI Hardware"] },

  // ── OTHER ─────────────────────────────────────────────────
  { id:"harvey", name:"Harvey", slug:"harvey", website:"harvey.ai", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"AI Legal", badgeColor:"gray",
    employees:"200+", totalFunding:"$800M+", latestRound:"Series D", leadInvestor:"Sequoia",
    founders:["Winston Weinberg"], description:"Generative AI platform purpose-built for law firms, legal ops, and in-house legal teams.",
    shortDesc:"Generative AI for law firms and legal teams.",
    logoInitial:"H", logoBg:"#1C1C1E", logoColor:"#FFFFFF",
    tags:["Legal","LLM","Enterprise AI"] },

  { id:"typeface", name:"Typeface", slug:"typeface", website:"typeface.ai", founded:2022,
    hqCity:"San Francisco", hqCountry:"USA", category:"Enterprise AI", badgeColor:"blue",
    employees:"200+", totalFunding:"$165M+", latestRound:"Series B", leadInvestor:"Lightspeed",
    founders:["Abhay Parasnis"], description:"Brand-personalized generative AI for enterprise content creation at scale.",
    shortDesc:"Brand-personalized generative AI for enterprises.",
    logoInitial:"T", logoBg:"#0652DD", logoColor:"#FFFFFF",
    tags:["Brand AI","Enterprise","Content"], isWatching:true },

  { id:"granola", name:"Granola", slug:"granola", website:"granola.ai", founded:2023,
    hqCity:"London", hqCountry:"UK", category:"AI Productivity", badgeColor:"green",
    employees:"50-200", totalFunding:"$192M+", latestRound:"Series C", leadInvestor:"Index Ventures",
    founders:["Christopher Pedregal"], description:"AI notetaker that turns meeting conversations into clean, queryable summaries without a visible bot in the call.",
    shortDesc:"AI notetaker for teams.",
    logoInitial:"G", logoBg:"#16A34A", logoColor:"#FFFFFF",
    tags:["Notetaking","Productivity","Meetings"], isNew:true, isWatching:true,
    isUnicorn:true, valuation:"$1.5B", valuationAsOf:"Mar 2026",
    latestUpdate:"Closed a $125M Series C at a $1.5B valuation as revenue grew 250% in a single quarter (Mar 2026)" },
];

// ── Derived lists ──────────────────────────────────────────────
export const TRENDING = ALL_STARTUPS
  .filter(s => s.isTrending)
  .sort((a,b) => (a.trendingRank||99)-(b.trendingRank||99));

export const FEATURED = ALL_STARTUPS.filter(s => s.isFeatured);

export const TRENDING_EXTENDED = [
  ...TRENDING,
  ...ALL_STARTUPS.filter(s => !s.isTrending),
];

// ── Recently Funded ───────────────────────────────────────────
export type FundingEntry = {
  id:string; name:string; slug:string;
  logoInitial:string; logoBg:string; logoColor:string;
  round:string; amount:string; date:string;
  investors:string; category:string; badgeColor:BadgeColor;
};

export const RECENTLY_FUNDED: FundingEntry[] = [
  { id:"xai", name:"xAI", slug:"xai", logoInitial:"X", logoBg:"#000000", logoColor:"#FFFFFF", round:"Series C", amount:"$12B", date:"May 2025", investors:"Andreessen Horowitz, Sequoia", category:"Generative AI", badgeColor:"blue" },
  { id:"deepseek", name:"DeepSeek", slug:"deepseek", logoInitial:"D", logoBg:"#0A6EBD", logoColor:"#FFFFFF", round:"Strategic", amount:"$7.4B", date:"Jun 2025", investors:"High-Flyer Capital", category:"Foundation Models", badgeColor:"blue" },
  { id:"mercor", name:"Mercor", slug:"mercor", logoInitial:"M", logoBg:"#5F27CD", logoColor:"#FFFFFF", round:"Growth", amount:"$100M", date:"May 2026", investors:"Peter Thiel, Jack Dorsey", category:"AI Recruiting", badgeColor:"purple" },
  { id:"h-company", name:"H Company", slug:"h-company", logoInitial:"H", logoBg:"#2C3E50", logoColor:"#FFFFFF", round:"Seed", amount:"$220M", date:"Apr 2024", investors:"Accel, Eric Schmidt", category:"AI Agents", badgeColor:"gray" },
  { id:"inflection", name:"Inflection AI", slug:"inflection", logoInitial:"I", logoBg:"#6C5CE7", logoColor:"#FFFFFF", round:"Series B", amount:"$1.3B", date:"May 2024", investors:"Microsoft, NVIDIA, Reid Hoffman", category:"Foundation Models", badgeColor:"indigo" },
  { id:"harvey-f", name:"Harvey", slug:"harvey", logoInitial:"H", logoBg:"#1C1C1E", logoColor:"#FFFFFF", round:"Series D", amount:"$800M", date:"Apr 2025", investors:"Sequoia, Google", category:"AI Legal", badgeColor:"gray" },
  { id:"runway-f", name:"Runway", slug:"runway", logoInitial:"R", logoBg:"#1A1A2E", logoColor:"#FFFFFF", round:"Series E", amount:"$500M", date:"Mar 2024", investors:"General Atlantic, Google", category:"AI Video", badgeColor:"purple" },
];

// ── Fast Growing ──────────────────────────────────────────────
export type GrowthEntry = {
  id:string; name:string; growth:number;
  logoBg:string; logoColor:string; logoInitial:string;
  sparkline:number[]; label?: string;
};

export const FAST_GROWING: GrowthEntry[] = [
  { id:"lovable",    name:"Lovable",    growth:418, logoBg:"#FF5A7A", logoColor:"#FFFFFF", logoInitial:"L", sparkline:[18,22,28,36,42,51,60,74,88,100], label:"AI App Builder" },
  { id:"cohere",     name:"Cohere",     growth:364, logoBg:"#4CAF50", logoColor:"#FFFFFF", logoInitial:"C", sparkline:[20,25,31,39,46,55,63,72,86,100], label:"AI Infrastructure" },
  { id:"elevenlabs", name:"ElevenLabs", growth:337, logoBg:"#111111", logoColor:"#FFFFFF", logoInitial:"E", sparkline:[24,28,34,41,50,58,65,77,89,100], label:"AI Voice" },
  { id:"pika",       name:"Pika",       growth:295, logoBg:"#F4A261", logoColor:"#111111", logoInitial:"P", sparkline:[19,24,30,37,46,54,63,74,86,100], label:"AI Video" },
  { id:"perplexity", name:"Perplexity", growth:420, logoBg:"#1DB8A8", logoColor:"#FFFFFF", logoInitial:"P", sparkline:[18,25,22,38,44,40,55,65,72,100], label:"AI Search" },
  { id:"cursor",     name:"Cursor",     growth:312, logoBg:"#181818", logoColor:"#FFFFFF", logoInitial:"C", sparkline:[22,28,35,38,50,54,62,70,84,100], label:"AI Coding" },
  { id:"synthesia",  name:"Synthesia",  growth:289, logoBg:"#7C3AED", logoColor:"#FFFFFF", logoInitial:"S", sparkline:[26,30,38,42,50,54,62,68,80,100], label:"AI Video" },
  { id:"windsurf",   name:"Windsurf",   growth:245, logoBg:"#0984E3", logoColor:"#FFFFFF", logoInitial:"W", sparkline:[18,24,30,36,46,50,60,70,82,100], label:"AI Coding" },
  { id:"heygen",     name:"HeyGen",     growth:175, logoBg:"#FF6B9D", logoColor:"#FFFFFF", logoInitial:"H", sparkline:[22,28,34,40,46,54,60,70,82,100], label:"AI Video" },
  { id:"decagon",    name:"Decagon",    growth:156, logoBg:"#00CEC9", logoColor:"#FFFFFF", logoInitial:"D", sparkline:[20,26,32,38,48,52,58,68,80,100], label:"AI Customer Support" },
];

// ── Newly Added ───────────────────────────────────────────────
export type NewEntry = {
  id:string; name:string; slug:string; website:string;
  logoInitial:string; logoBg:string; logoColor:string;
  category:string; badgeColor:BadgeColor; addedDaysAgo:number;
};

export const NEWLY_ADDED: NewEntry[] = [
  { id:"letta",          name:"Letta",          slug:"letta",          website:"letta.ai",           logoInitial:"L", logoBg:"#F57C00", logoColor:"#FFFFFF", category:"AI Agents",  badgeColor:"orange", addedDaysAgo:1 },
  { id:"wordware",       name:"Wordware",       slug:"wordware",       website:"wordware.ai",        logoInitial:"W", logoBg:"#4F46E5", logoColor:"#FFFFFF", category:"AI Agents",  badgeColor:"indigo", addedDaysAgo:2 },
  { id:"lovable",        name:"Lovable",        slug:"lovable",        website:"lovable.dev",        logoInitial:"L", logoBg:"#EC4899", logoColor:"#FFFFFF", category:"AI Coding",  badgeColor:"pink",   addedDaysAgo:2 },
  { id:"phind",          name:"Phind",          slug:"phind",          website:"phind.com",          logoInitial:"P", logoBg:"#0984E3", logoColor:"#FFFFFF", category:"AI Search",  badgeColor:"teal",   addedDaysAgo:3 },
  { id:"exa-ai",         name:"Exa AI",         slug:"exa-ai",         website:"exa.ai",             logoInitial:"E", logoBg:"#7C3AED", logoColor:"#FFFFFF", category:"AI Search",  badgeColor:"purple", addedDaysAgo:4 },
  { id:"h-company",      name:"H Company",      slug:"h-company",      website:"hcompany.ai",        logoInitial:"H", logoBg:"#2C3E50", logoColor:"#FFFFFF", category:"AI Agents",  badgeColor:"gray",   addedDaysAgo:4 },
  { id:"apollo-research",name:"Apollo Research",slug:"apollo-research",website:"apolloresearch.ai", logoInitial:"A", logoBg:"#2C3E50", logoColor:"#FFFFFF", category:"AI Safety",  badgeColor:"indigo", addedDaysAgo:5 },
];

export const NEWLY_ADDED_EXTRA: NewEntry[] = [
  ...NEWLY_ADDED,
  { id:"windsurf",   name:"Windsurf",   slug:"windsurf",   website:"windsurf.com",   logoInitial:"W", logoBg:"#0984E3", logoColor:"#FFFFFF", category:"AI Coding",     badgeColor:"blue",   addedDaysAgo:7 },
  { id:"runway",     name:"Runway",     slug:"runway",     website:"runwayml.com",   logoInitial:"R", logoBg:"#1A1A2E", logoColor:"#FFFFFF", category:"AI Video",      badgeColor:"purple", addedDaysAgo:8 },
  { id:"granola",    name:"Granola",    slug:"granola",    website:"granola.ai",     logoInitial:"G", logoBg:"#16A34A", logoColor:"#FFFFFF", category:"AI Productivity",badgeColor:"green",  addedDaysAgo:9 },
];

// ── Browse by Category ────────────────────────────────────────
export const CATEGORIES = [
  { id:"ai-agents",         name:"AI Agents",         description:"Autonomous systems and agent platforms", icon:"agents",   color:"#FF5A5F", bgColor:"rgba(255,90,95,0.10)"  },
  { id:"ai-coding",         name:"AI Coding",         description:"Developer tools and copilots",           icon:"coding",   color:"#3B82F6", bgColor:"rgba(59,130,246,0.10)" },
  { id:"ai-search",         name:"AI Search",         description:"Search, discovery and retrieval",        icon:"search",   color:"#8B5CF6", bgColor:"rgba(139,92,246,0.10)" },
  { id:"ai-video",          name:"AI Video",          description:"Video generation and editing",           icon:"video",    color:"#EC4899", bgColor:"rgba(236,72,153,0.10)" },
  { id:"ai-voice",          name:"AI Voice",          description:"Speech, audio and voice cloning",        icon:"voice",    color:"#F59E0B", bgColor:"rgba(245,158,11,0.10)" },
  { id:"ai-infrastructure", name:"AI Infrastructure", description:"Models, cloud, chips and compute",       icon:"infra",    color:"#0EA5E9", bgColor:"rgba(14,165,233,0.10)" },
  { id:"ai-healthcare",     name:"AI Healthcare",     description:"Healthcare, biotech and life sciences",  icon:"health",   color:"#10B981", bgColor:"rgba(16,185,129,0.10)" },
  { id:"ai-robotics",       name:"AI Robotics",       description:"Humanoid and physical-world AI",         icon:"robotics", color:"#6366F1", bgColor:"rgba(99,102,241,0.10)" },
];

// ── Extended Funding ──────────────────────────────────────────
export const RECENTLY_FUNDED_EXTRA: FundingEntry[] = [
  ...RECENTLY_FUNDED,
  { id:"anthropic-h",  name:"Anthropic",  slug:"anthropic",  logoInitial:"A", logoBg:"#CC785C", logoColor:"#FFFFFF", round:"Series H",    amount:"$65B",   date:"May 2026", investors:"Altimeter Capital, Sequoia, Coatue",    category:"AI Safety",        badgeColor:"blue"   },
  { id:"scaleai-meta", name:"Scale AI",   slug:"scale-ai",   logoInitial:"S", logoBg:"#FF6B35", logoColor:"#FFFFFF", round:"Strategic",   amount:"$14.3B", date:"Jun 2025", investors:"Meta",                                  category:"AI Infrastructure",badgeColor:"orange" },
  { id:"mistral-c",    name:"Mistral AI", slug:"mistral",    logoInitial:"M", logoBg:"#FF6B35", logoColor:"#FFFFFF", round:"Series C",    amount:"€1.7B",  date:"Sep 2025", investors:"ASML, Nvidia, Andreessen Horowitz",    category:"Generative AI",    badgeColor:"blue"   },
  { id:"databricks-l", name:"Databricks", slug:"databricks", logoInitial:"D", logoBg:"#E8360C", logoColor:"#FFFFFF", round:"Series L",    amount:"$5B",    date:"Feb 2026", investors:"Insight Partners, JPMorgan, Fidelity", category:"AI Infrastructure",badgeColor:"amber"  },
  { id:"cursor-spacex",name:"Cursor",     slug:"cursor",     logoInitial:"C", logoBg:"#181818", logoColor:"#FFFFFF", round:"Acquisition", amount:"$60B",   date:"Jun 2026", investors:"SpaceX",                               category:"AI Coding",        badgeColor:"orange" },
];

// ── Extended Growth ───────────────────────────────────────────
export const FAST_GROWING_EXTRA: GrowthEntry[] = [
  ...FAST_GROWING,
  { id:"lovable-g", name:"Lovable", growth:310, logoBg:"#EC4899", logoColor:"#FFFFFF", logoInitial:"L", sparkline:[10,18,28,40,54,65,74,82,90,100] },
  { id:"runway-g",  name:"Runway",  growth:128, logoBg:"#1A1A2E", logoColor:"#FFFFFF", logoInitial:"R", sparkline:[20,24,30,36,44,50,58,66,80,100] },
];

// ── Unicorns ──────────────────────────────────────────────────
function parseValuationToUSD(v?: string): number {
  if (!v) return 0;
  const usdMatch = v.match(/\$([\d.]+)\s*([BMT])/i);
  const source = usdMatch ?? v.match(/([\d.]+)\s*([BMT])/i);
  if (!source) return 0;
  const num = parseFloat(source[1]);
  const unit = source[2].toUpperCase();
  const mult = unit === "T" ? 1_000_000 : unit === "B" ? 1_000 : 1;
  return num * mult;
}

export const UNICORNS = ALL_STARTUPS
  .filter(s => s.isUnicorn)
  .sort((a, b) => parseValuationToUSD(b.valuation) - parseValuationToUSD(a.valuation));

export const FRONTIER_LABS = ALL_STARTUPS.filter(s => s.isFrontierLab);

export const OPEN_SOURCE_LEADERS = ALL_STARTUPS
  .filter(s => s.isOpenSource && s.githubStars)
  .sort((a, b) => parseFloat(b.githubStars || "0") - parseFloat(a.githubStars || "0"));

export const BREAKOUT_UPDATES = ALL_STARTUPS.filter(s => !!s.latestUpdate);

export const EMERGING_STARTUPS = ALL_STARTUPS.filter(s => s.isEmerging);
export const STARTUPS_TO_WATCH = ALL_STARTUPS.filter(s => s.isWatching);

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const s of ALL_STARTUPS) {
    counts[s.category] = (counts[s.category] || 0) + 1;
  }
  return counts;
}

// ── Curated Collections ───────────────────────────────────────
function parseFundingToUSD(v?: string): number {
  if (!v) return 0;
  const match = v.match(/[\$€]?([\d.]+)\s*([BMT])/i);
  if (!match) return 0;
  const num = parseFloat(match[1]);
  const mult = match[2].toUpperCase() === "T" ? 1_000_000 : match[2].toUpperCase() === "B" ? 1_000 : 1;
  return num * mult;
}
const byFunding = (a: Startup, b: Startup) => parseFundingToUSD(b.totalFunding) - parseFundingToUSD(a.totalFunding);

const COLLECTION_META: Record<string, { name: string; description: string }> = {
  "openai-alumni":              { name: "OpenAI Alumni Startups",      description: "Founded by people who previously worked at OpenAI." },
  "ai-agent-leaders":          { name: "AI Agent Leaders",            description: "Best-funded companies building autonomous AI agents." },
  "ai-infrastructure-leaders": { name: "AI Infrastructure Leaders",   description: "Models, compute, and tooling powering the AI stack." },
  "most-funded":               { name: "Most Funded AI Startups",     description: "The largest total raises across the platform." },
};

function resolveCollection(id: string): Startup[] {
  if (id === "ai-agent-leaders")          return ALL_STARTUPS.filter(s => s.category === "AI Agents").sort(byFunding);
  if (id === "ai-infrastructure-leaders") return ALL_STARTUPS.filter(s => s.category === "AI Infrastructure").sort(byFunding);
  if (id === "most-funded")               return [...ALL_STARTUPS].sort(byFunding).slice(0, 10);
  return ALL_STARTUPS.filter(s => s.collections?.includes(id));
}

export const COLLECTIONS = Object.entries(COLLECTION_META).map(([id, meta]) => ({
  id, ...meta, startups: resolveCollection(id),
}));