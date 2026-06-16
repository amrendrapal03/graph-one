export interface Comment {
  user: string;
  points: number;
  time: string;
  text: string;
  replies: Comment[];
}

export interface RelatedLink {
  domain: string;
  url: string;
}

export interface NewsItem {
  id: number;
  title: string;
  url: string;
  domain: string;
  category: string;
  tags: string[];
  comments_slug: string;
  startup_slug: string;
  startup_name: string;
  upvotes: number;
  author: string;
  time: string;
  comments_count: number;
  comments: Comment[];
  reading_time?: string;
  related_links?: RelatedLink[];
  summary?: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "OpenAI launches GPT-4o with multimodal capabilities and native reasoning",
    url: "https://openai.com/blog/gpt-4o",
    domain: "openai.com",
    category: "AI Models",
    tags: ["GPT-4o", "Multimodal", "Reasoning"],
    comments_slug: "openai-gpt-4o",
    startup_slug: "openai",
    startup_name: "OpenAI",
    upvotes: 420,
    author: "sama",
    time: "2 hours ago",
    comments_count: 39,
    comments: [
      {
        user: "tech_guru",
        points: 42,
        time: "1 hour ago",
        text: "This is a massive step forward for human-computer interaction. The latency is almost imperceptible!",
        replies: []
      },
      {
        user: "safety_first",
        points: 28,
        time: "45 mins ago",
        text: "The voice synthesis sounds incredibly natural, but I wonder about the safety implications of voice cloning.",
        replies: []
      },
      {
        user: "student_coder",
        points: 15,
        time: "30 mins ago",
        text: "I tested the vision capabilities on some math problems and it got them all right with step-by-step explanations.",
        replies: []
      }
    ]
  },
  {
    id: 2,
    title: "Anthropic releases Claude 3.5 with expanded context window",
    url: "https://anthropic.com/claude",
    domain: "anthropic.com",
    category: "AI Models",
    tags: ["Claude-3.5", "Context", "LLM"],
    comments_slug: "anthropic-claude-3-5",
    startup_slug: "anthropic",
    startup_name: "Anthropic",
    upvotes: 350,
    author: "dario",
    time: "3 hours ago",
    comments_count: 18,
    comments: [
      {
        user: "dev_dan",
        points: 31,
        time: "2 hours ago",
        text: "Anthropic is consistently delivering high-quality reasoning. The artifacts feature is a game-changer.",
        replies: []
      },
      {
        user: "startup_founder",
        points: 12,
        time: "1 hour ago",
        text: "Does anyone know if the API pricing remains the same?",
        replies: []
      }
    ]
  },
  {
    id: 3,
    title: "Google DeepMind introduces Gemini 1.5 Pro with long-context understanding",
    url: "https://deepmind.google/gemini",
    domain: "deepmind.google",
    category: "AI Models",
    tags: ["Gemini-1.5", "Multimodal", "Long-Context"],
    comments_slug: "google-gemini-1-5",
    startup_slug: "openai",
    startup_name: "Google",
    upvotes: 290,
    author: "demis",
    time: "5 hours ago",
    comments_count: 31,
    comments: [
      {
        user: "deep_learner",
        points: 55,
        time: "4 hours ago",
        text: "1M token context window is just insane. You can upload entire codebases or research papers.",
        replies: []
      },
      {
        user: "perf_analyst",
        points: 24,
        time: "3 hours ago",
        text: "How is the retrieval accuracy near the middle of the context? Need to test the needle-in-a-haystack performance.",
        replies: []
      }
    ]
  },
  {
    id: 4,
    title: "Meta open-sources Llama 3 with state-of-the-art performance",
    url: "https://ai.meta.com/llama",
    domain: "ai.meta.com",
    category: "Research",
    tags: ["Llama-3", "Open-Source", "Research"],
    comments_slug: "meta-llama-3",
    startup_slug: "meta",
    startup_name: "Meta",
    upvotes: 510,
    author: "zuck",
    time: "19 hours ago",
    comments_count: 27,
    comments: [
      {
        user: "foss_fanatic",
        points: 64,
        time: "18 hours ago",
        text: "Open source AI wins again. Meta is doing a huge service to the community.",
        replies: []
      }
    ]
  },
  {
    id: 5,
    title: "NVIDIA unveils new AI chips for real-time inference at scale",
    url: "https://nvidia.com/inference",
    domain: "nvidia.com",
    category: "AI Tools",
    tags: ["NVIDIA", "Inference", "AI-Chips"],
    comments_slug: "nvidia-ai-chips",
    startup_slug: "nvidia",
    startup_name: "NVIDIA",
    upvotes: 320,
    author: "jensen",
    time: "12 hours ago",
    comments_count: 15,
    comments: [
      {
        user: "gpu_hoarder",
        points: 19,
        time: "10 hours ago",
        text: "The performance per watt improvements look solid. Real-time inference is getting much cheaper.",
        replies: []
      }
    ]
  },
  {
    id: 6,
    title: "Mistral AI launches Mistral 8x22B, a new sparse MoE model",
    url: "https://mistral.ai/news/8x22b",
    domain: "mistral.ai",
    category: "AI Models",
    tags: ["Mistral-8x22B", "MoE", "Open-Weights"],
    comments_slug: "mistral-8x22b",
    startup_slug: "mistral",
    startup_name: "Mistral AI",
    upvotes: 180,
    author: "arthur",
    time: "18 hours ago",
    comments_count: 10,
    comments: []
  },
  {
    id: 7,
    title: "Cohere introduces Command R+ with improved reasoning and tool use",
    url: "https://cohere.com/command",
    domain: "cohere.com",
    category: "AI Models",
    tags: ["Cohere", "Command-R+", "Tool-Use"],
    comments_slug: "cohere-command-r-plus",
    startup_slug: "cohere",
    startup_name: "Cohere",
    upvotes: 220,
    author: "aidan",
    time: "16 hours ago",
    comments_count: 14,
    comments: []
  },
  {
    id: 8,
    title: "Hugging Face releases Transformers v5 with major performance boosts",
    url: "https://huggingface.co/transformers",
    domain: "huggingface.co",
    category: "AI Tools",
    tags: ["Hugging-Face", "Transformers-v5", "Open-Source"],
    comments_slug: "hugging-face-transformers-v5",
    startup_slug: "huggingface",
    startup_name: "Hugging Face",
    upvotes: 410,
    author: "clement",
    time: "20 hours ago",
    comments_count: 22,
    comments: []
  },
  {
    id: 9,
    title: "Lightning AI launches Lightning Studio 2.0 for end-to-end model deployment",
    url: "https://lightning.ai/studio",
    domain: "lightning.ai",
    category: "AI Tools",
    tags: ["Lightning-AI", "Studio-2.0", "Deployment"],
    comments_slug: "lightning-studio-2-0",
    startup_slug: "lightning",
    startup_name: "Lightning AI",
    upvotes: 195,
    author: "william",
    time: "22 hours ago",
    comments_count: 11,
    comments: []
  },
  {
    id: 10,
    title: "Stability AI releases Stable Diffusion 3 with improved quality and speed",
    url: "https://stability.ai/sd3",
    domain: "stability.ai",
    category: "AI Models",
    tags: ["Stable-Diffusion-3", "Generative-AI", "Image-Gen"],
    comments_slug: "stability-sd3",
    startup_slug: "stability-ai",
    startup_name: "Stability AI",
    upvotes: 275,
    author: "stability",
    time: "23 hours ago",
    comments_count: 19,
    comments: []
  },
  {
    id: 11,
    title: "Databricks launches DBRX Instruct for enterprise AI applications",
    url: "https://databricks.com/dbrx",
    domain: "databricks.com",
    category: "AI Tools",
    tags: ["Databricks", "DBRX-Instruct", "Enterprise"],
    comments_slug: "databricks-dbrx",
    startup_slug: "databricks",
    startup_name: "Databricks",
    upvotes: 240,
    author: "ali",
    time: "1 day ago",
    comments_count: 13,
    comments: []
  },
  {
    id: 12,
    title: "xAI releases Grok-1.5 with enhanced reasoning capabilities",
    url: "https://x.ai/grok-1.5",
    domain: "x.ai",
    category: "AI Models",
    tags: ["xAI", "Grok-1.5", "Reasoning"],
    comments_slug: "xai-grok-1-5",
    startup_slug: "xai",
    startup_name: "xAI",
    upvotes: 310,
    author: "elon",
    time: "1 day ago",
    comments_count: 17,
    comments: []
  },
  {
    id: 13,
    title: "Pinecone introduces serverless vector database for AI workloads",
    url: "https://pinecone.io/serverless",
    domain: "pinecone.io",
    category: "AI Tools",
    tags: ["Pinecone", "Serverless", "Vector-DB"],
    comments_slug: "pinecone-serverless",
    startup_slug: "pinecone",
    startup_name: "Pinecone",
    upvotes: 145,
    author: "edo",
    time: "1 day ago",
    comments_count: 9,
    comments: []
  },
  {
    id: 14,
    title: "Scale AI announces Scale Data Engine for LLM fine-tuning",
    url: "https://scale.com/data-engine",
    domain: "scale.com",
    category: "AI Tools",
    tags: ["Scale-AI", "Data-Engine", "Fine-Tuning"],
    comments_slug: "scale-data-engine",
    startup_slug: "scale",
    startup_name: "Scale AI",
    upvotes: 260,
    author: "alexandr",
    time: "1 day ago",
    comments_count: 12,
    comments: []
  },
  {
    id: 15,
    title: "Runway releases Gen-3 Alpha with cinematic video generation",
    url: "https://runwayml.com/gen3",
    domain: "runwayml.com",
    category: "AI Tools",
    tags: ["Runway", "Gen-3-Alpha", "Video-Gen"],
    comments_slug: "runway-gen-3-alpha",
    startup_slug: "runway",
    startup_name: "Runway",
    upvotes: 390,
    author: "cris",
    time: "1 day ago",
    comments_count: 18,
    comments: []
  },
  {
    id: 16,
    title: "ElevenLabs launches Voice Design v2 with emotion control",
    url: "https://elevenlabs.io/voice-design",
    domain: "elevenlabs.io",
    category: "AI Tools",
    tags: ["ElevenLabs", "Voice-Design-v2", "Audio-Gen"],
    comments_slug: "elevenlabs-voice-design-v2",
    startup_slug: "elevenlabs",
    startup_name: "ElevenLabs",
    upvotes: 170,
    author: "mati",
    time: "1 day ago",
    comments_count: 8,
    comments: []
  },
  {
    id: 17,
    title: "Replit introduces AI Agent for autonomous software development",
    url: "https://replit.com/agent",
    domain: "replit.com",
    category: "AI Tools",
    tags: ["Replit", "AI-Agent", "Software-Dev"],
    comments_slug: "replit-ai-agent",
    startup_slug: "replit",
    startup_name: "Replit",
    upvotes: 295,
    author: "amjad",
    time: "1 day ago",
    comments_count: 11,
    comments: []
  },
  {
    id: 18,
    title: "Anyscale releases Ray 2.9 with improved distributed training",
    url: "https://anyscale.com/ray-2-9",
    domain: "anyscale.com",
    category: "AI Tools",
    tags: ["Anyscale", "Ray-2.9", "Distributed-Training"],
    comments_slug: "anyscale-ray-2-9",
    startup_slug: "anyscale",
    startup_name: "Anyscale",
    upvotes: 120,
    author: "ion",
    time: "1 day ago",
    comments_count: 7,
    comments: []
  },
  {
    id: 19,
    title: "Weights & Biases launches Weave for LLM evaluation and monitoring",
    url: "https://wandb.ai/weave",
    domain: "wandb.ai",
    category: "AI Tools",
    tags: ["Weights-Biases", "Weave", "Evaluation"],
    comments_slug: "weights-biases-weave",
    startup_slug: "weights-biases",
    startup_name: "Weights & Biases",
    upvotes: 185,
    author: "lukas",
    time: "1 day ago",
    comments_count: 10,
    comments: []
  },
  {
    id: 20,
    title: "LangChain releases LangGraph for stateful AI workflows",
    url: "https://langchain.com/langgraph",
    domain: "langchain.com",
    category: "AI Tools",
    tags: ["LangChain", "LangGraph", "Workflows"],
    comments_slug: "langchain-langgraph",
    startup_slug: "langchain",
    startup_name: "LangChain",
    upvotes: 160,
    author: "harrison",
    time: "1 day ago",
    comments_count: 9,
    comments: []
  },
  {
    id: 21,
    title: "Foundation Models Forum releases best practices for AI transparency",
    url: "https://fmforum.org/transparency",
    domain: "fmforum.org",
    category: "Research",
    tags: ["FMF", "Best-Practices", "Transparency"],
    comments_slug: "fmf-transparency",
    startup_slug: "openai",
    startup_name: "Foundation Models Forum",
    upvotes: 95,
    author: "forum",
    time: "2 days ago",
    comments_count: 6,
    comments: []
  },
  {
    id: 22,
    title: "IBM unveils Granite 3.0 foundation models for enterprise",
    url: "https://ibm.com/granite",
    domain: "ibm.com",
    category: "AI Models",
    tags: ["IBM", "Granite-3.0", "Enterprise"],
    comments_slug: "ibm-granite-3-0",
    startup_slug: "ibm",
    startup_name: "IBM",
    upvotes: 210,
    author: "ibm_ai",
    time: "2 days ago",
    comments_count: 11,
    comments: []
  },
  {
    id: 23,
    title: "Amazon launches Bedrock Guardrails for AI safety and compliance",
    url: "https://aws.amazon.com/bedrock",
    domain: "aws.amazon.com",
    category: "AI Tools",
    tags: ["AWS", "Bedrock-Guardrails", "AI-Safety"],
    comments_slug: "amazon-bedrock-guardrails",
    startup_slug: "amazon",
    startup_name: "Amazon",
    upvotes: 180,
    author: "andy",
    time: "3 days ago",
    comments_count: 8,
    comments: []
  },
  {
    id: 24,
    title: "Microsoft introduces Phi-3-mini for on-device AI applications",
    url: "https://microsoft.com/phi3",
    domain: "microsoft.com",
    category: "AI Models",
    tags: ["Microsoft", "Phi-3-mini", "On-Device-AI"],
    comments_slug: "microsoft-phi-3-mini",
    startup_slug: "microsoft",
    startup_name: "Microsoft",
    upvotes: 250,
    author: "satya",
    time: "3 days ago",
    comments_count: 14,
    comments: []
  },
  {
    id: 25,
    title: "OpenRouter hits 100M requests milestone for open models",
    url: "https://openrouter.ai/stats",
    domain: "openrouter.ai",
    category: "AI Tools",
    tags: ["OpenRouter", "100M-Requests", "API-Endpoint"],
    comments_slug: "openrouter-100m-requests",
    startup_slug: "openrouter",
    startup_name: "OpenRouter",
    upvotes: 135,
    author: "openrouter",
    time: "3 days ago",
    comments_count: 7,
    comments: []
  },
  {
    id: 26,
    title: "Aleph Alpha releases Luminous-Base with advanced multilingual support",
    url: "https://aleph-alpha.com/luminous",
    domain: "aleph-alpha.com",
    category: "AI Models",
    tags: ["Aleph-Alpha", "Luminous", "Multilingual"],
    comments_slug: "aleph-alpha-luminous",
    startup_slug: "aleph-alpha",
    startup_name: "Aleph Alpha",
    upvotes: 115,
    author: "jonas",
    time: "4 days ago",
    comments_count: 5,
    comments: []
  },
  {
    id: 27,
    title: "TII launches Falcon 180B with improved efficiency",
    url: "https://tii.ae/falcon-180b",
    domain: "tii.ae",
    category: "AI Models",
    tags: ["TII", "Falcon-180B", "Efficiency"],
    comments_slug: "tii-falcon-180b",
    startup_slug: "tii",
    startup_name: "TII",
    upvotes: 165,
    author: "tii",
    time: "4 days ago",
    comments_count: 8,
    comments: []
  },
  {
    id: 28,
    title: "SambaNova releases SN40L chip for AI inference",
    url: "https://sambanova.ai/sn40l",
    domain: "sambanova.ai",
    category: "Datasets",
    tags: ["SambaNova", "SN40L", "AI-Inference"],
    comments_slug: "sambanova-sn40l",
    startup_slug: "sambanova",
    startup_name: "SambaNova",
    upvotes: 140,
    author: "rodrigo",
    time: "5 days ago",
    comments_count: 4,
    comments: []
  },
  {
    id: 29,
    title: "Graphcore launches IPU-M2000 for large-scale AI training",
    url: "https://graphcore.ai/ipu-m2000",
    domain: "graphcore.ai",
    category: "Datasets",
    tags: ["Graphcore", "IPU-M2000", "Infra-Scale"],
    comments_slug: "graphcore-ipu-m2000",
    startup_slug: "graphcore",
    startup_name: "Graphcore",
    upvotes: 110,
    author: "nigel",
    time: "5 days ago",
    comments_count: 3,
    comments: []
  },
  {
    id: 30,
    title: "Together AI raises $102M Series B to democratize AI",
    url: "https://together.ai/series-b",
    domain: "together.ai",
    category: "Funding",
    tags: ["Together-AI", "Series-B", "VC-Funding"],
    comments_slug: "together-ai-series-b",
    startup_slug: "together-ai",
    startup_name: "Together AI",
    upvotes: 310,
    author: "vipul",
    time: "5 days ago",
    comments_count: 12,
    comments: [
      {
        user: "vc_watcher",
        points: 22,
        time: "4 days ago",
        text: "Democratizing access to large models is key. Together AI is building a great stack.",
        replies: []
      }
    ]
  }
];
