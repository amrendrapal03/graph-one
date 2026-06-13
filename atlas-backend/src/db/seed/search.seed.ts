/**
 * Prisma seed script for search_documents table.
 *
 * Run with:
 *   npx prisma db seed
 *
 * Make sure your .env has DATABASE_URL set to your Neon connection string.
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding search_documents...')

  // Clear existing seed data first so re-runs are safe
  await prisma.searchDocument.deleteMany({})
  console.log('🗑️  Cleared existing search_documents')

  const now = new Date()

  const documents = [
    // ── STARTUPS ──────────────────────────────────────────────────────────────
    {
      entity_type:      'startup',
      entity_id:        'startup-openai',
      title:            'OpenAI',
      subtitle:         'AI research and deployment company',
      body:             'OpenAI is an AI safety company focused on developing and deploying safe AGI for the benefit of humanity. Known for GPT-4, ChatGPT, DALL-E, and Sora.',
      keywords_json:    ['GPT', 'ChatGPT', 'AGI', 'DALL-E', 'Sora', 'LLM'],
      facets_json:      { category: 'generative-ai', stage: 'growth', country: 'US', city: 'san-francisco' },
      popularity_score: 0.99,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-anthropic',
      title:            'Anthropic',
      subtitle:         'AI safety company building reliable AI systems',
      body:             'Anthropic builds AI systems that are safe, beneficial, and understandable. Creator of Claude. Focused on AI safety research and interpretability.',
      keywords_json:    ['Claude', 'AI safety', 'Constitutional AI', 'interpretability'],
      facets_json:      { category: 'generative-ai', stage: 'series-e', country: 'US', city: 'san-francisco' },
      popularity_score: 0.97,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-perplexity',
      title:            'Perplexity AI',
      subtitle:         'AI-powered answer engine',
      body:             'Perplexity AI is an answer engine that provides accurate, real-time answers backed by web search. Combines LLMs with live search.',
      keywords_json:    ['search engine', 'answer engine', 'RAG', 'web search'],
      facets_json:      { category: 'ai-search', stage: 'series-c', country: 'US', city: 'san-francisco' },
      popularity_score: 0.91,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-cursor',
      title:            'Cursor',
      subtitle:         'AI-first code editor built on VS Code',
      body:             'Cursor is an AI-powered code editor that helps developers write, edit, and understand code faster. Built on VS Code with deep AI integration.',
      keywords_json:    ['code editor', 'VS Code', 'copilot', 'pair programming', 'IDE'],
      facets_json:      { category: 'ai-coding', stage: 'series-b', country: 'US', city: 'new-york' },
      popularity_score: 0.93,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-sarvam',
      title:            'Sarvam AI',
      subtitle:         'Indian language AI models and APIs',
      body:             'Sarvam AI builds foundational AI models and APIs for Indian languages including Hindi, Tamil, Telugu, and Bengali.',
      keywords_json:    ['Indic languages', 'Hindi AI', 'vernacular AI', 'India LLM'],
      facets_json:      { category: 'generative-ai', stage: 'series-a', country: 'IN', city: 'bengaluru' },
      popularity_score: 0.72,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-wayve',
      title:            'Wayve',
      subtitle:         'Embodied AI for autonomous driving',
      body:             'Wayve develops embodied AI for self-driving vehicles using end-to-end deep learning trained on real-world driving data.',
      keywords_json:    ['autonomous driving', 'self-driving', 'robotics', 'embodied AI'],
      facets_json:      { category: 'ai-robotics', stage: 'series-c', country: 'UK', city: 'london' },
      popularity_score: 0.78,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-krutrim',
      title:            'Krutrim',
      subtitle:         'First Indian AI unicorn building full-stack AI',
      body:             'Krutrim is building India\'s first full-stack AI company, from custom silicon chips to large language models trained on Indian languages.',
      keywords_json:    ['India AI', 'custom silicon', 'Indic LLM', 'unicorn'],
      facets_json:      { category: 'ai-infrastructure', stage: 'series-a', country: 'IN', city: 'bengaluru' },
      popularity_score: 0.74,
      last_indexed_at:  now,
    },
    {
      entity_type:      'startup',
      entity_id:        'startup-elevenlabs',
      title:            'ElevenLabs',
      subtitle:         'AI voice generation and cloning platform',
      body:             'ElevenLabs builds AI voice synthesis for realistic voice generation, cloning, and dubbing in 29 languages.',
      keywords_json:    ['voice AI', 'text to speech', 'TTS', 'voice cloning', 'dubbing'],
      facets_json:      { category: 'generative-ai', stage: 'series-c', country: 'US', city: 'new-york' },
      popularity_score: 0.88,
      last_indexed_at:  now,
    },

    // ── FOUNDERS ──────────────────────────────────────────────────────────────
    {
      entity_type:      'founder',
      entity_id:        'founder-sam-altman',
      title:            'Sam Altman',
      subtitle:         'CEO of OpenAI',
      body:             'Sam Altman is the CEO of OpenAI. Previously president of Y Combinator. Angel investor in Stripe, Airbnb, Reddit. Focused on beneficial AGI development.',
      keywords_json:    ['OpenAI', 'Y Combinator', 'AGI', 'CEO'],
      facets_json:      { country: 'US', city: 'san-francisco' },
      popularity_score: 0.98,
      last_indexed_at:  now,
    },
    {
      entity_type:      'founder',
      entity_id:        'founder-dario-amodei',
      title:            'Dario Amodei',
      subtitle:         'CEO and co-founder of Anthropic',
      body:             'Dario Amodei is the CEO of Anthropic. Previously VP of Research at OpenAI. PhD in computational neuroscience from Princeton.',
      keywords_json:    ['Anthropic', 'AI safety', 'Claude', 'OpenAI alumni'],
      facets_json:      { country: 'US', city: 'san-francisco' },
      popularity_score: 0.95,
      last_indexed_at:  now,
    },
    {
      entity_type:      'founder',
      entity_id:        'founder-aravind-srinivas',
      title:            'Aravind Srinivas',
      subtitle:         'CEO and co-founder of Perplexity AI',
      body:             'Aravind Srinivas is the CEO of Perplexity AI. Previously researcher at OpenAI, Google DeepMind, and UC Berkeley.',
      keywords_json:    ['Perplexity', 'search', 'OpenAI alumni', 'DeepMind'],
      facets_json:      { country: 'US', city: 'san-francisco' },
      popularity_score: 0.88,
      last_indexed_at:  now,
    },
    {
      entity_type:      'founder',
      entity_id:        'founder-pranav-mistry',
      title:            'Pranav Mistry',
      subtitle:         'Founder and CEO of TNX AI',
      body:             'Pranav Mistry is an Indian inventor known for SixthSense technology. Former Samsung STAR Labs head. Now building AI-native devices.',
      keywords_json:    ['SixthSense', 'Samsung', 'MIT Media Lab', 'inventor'],
      facets_json:      { country: 'IN', city: 'bengaluru' },
      popularity_score: 0.65,
      last_indexed_at:  now,
    },

    // ── INVESTORS ─────────────────────────────────────────────────────────────
    {
      entity_type:      'investor',
      entity_id:        'investor-a16z',
      title:            'Andreessen Horowitz',
      subtitle:         'Leading AI-focused venture capital firm',
      body:             'a16z is a top-tier VC firm with a dedicated AI fund. Portfolio includes GitHub, Databricks, Mistral AI, Character AI.',
      keywords_json:    ['a16z', 'VC', 'venture capital', 'AI fund', 'Silicon Valley'],
      facets_json:      { investor_type: 'vc', stage_focus: 'series-a', country: 'US' },
      popularity_score: 0.97,
      last_indexed_at:  now,
    },
    {
      entity_type:      'investor',
      entity_id:        'investor-sequoia',
      title:            'Sequoia Capital',
      subtitle:         'Global venture capital firm backing AI leaders',
      body:             'Sequoia Capital is one of the world\'s most successful VC firms. Major AI investments include OpenAI, Mistral, Harvey AI, and Cohere.',
      keywords_json:    ['Sequoia', 'VC', 'growth fund', 'AI investments'],
      facets_json:      { investor_type: 'vc', stage_focus: 'series-b', country: 'US' },
      popularity_score: 0.96,
      last_indexed_at:  now,
    },
    {
      entity_type:      'investor',
      entity_id:        'investor-peak-xv',
      title:            'Peak XV Partners',
      subtitle:         'Leading VC for India and Southeast Asia AI',
      body:             'Peak XV Partners (formerly Sequoia India) is the premier VC for India and Southeast Asia. Invested in Sarvam AI, Krutrim, and multiple AI-first Indian startups.',
      keywords_json:    ['Sequoia India', 'India VC', 'Southeast Asia', 'emerging markets AI'],
      facets_json:      { investor_type: 'vc', stage_focus: 'series-a', country: 'IN' },
      popularity_score: 0.81,
      last_indexed_at:  now,
    },

    // ── PRODUCTS ──────────────────────────────────────────────────────────────
    {
      entity_type:      'product',
      entity_id:        'product-chatgpt',
      title:            'ChatGPT',
      subtitle:         'AI chatbot and assistant by OpenAI',
      body:             'ChatGPT is the most widely used AI assistant. Built on GPT-4o, supports text, image, voice, and file inputs. Free and Plus subscription available.',
      keywords_json:    ['GPT-4', 'chatbot', 'AI assistant', 'OpenAI', 'GPT-4o'],
      facets_json:      { category: 'generative-ai', pricing: 'freemium', company: 'startup-openai' },
      popularity_score: 0.99,
      last_indexed_at:  now,
    },
    {
      entity_type:      'product',
      entity_id:        'product-claude',
      title:            'Claude',
      subtitle:         'AI assistant by Anthropic',
      body:             'Claude is Anthropic\'s AI assistant known for being helpful, harmless, and honest. Available via claude.ai and API.',
      keywords_json:    ['Claude', 'Anthropic', 'AI assistant', 'Constitutional AI', 'Sonnet'],
      facets_json:      { category: 'generative-ai', pricing: 'freemium', company: 'startup-anthropic' },
      popularity_score: 0.96,
      last_indexed_at:  now,
    },
    {
      entity_type:      'product',
      entity_id:        'product-cursor-ide',
      title:            'Cursor IDE',
      subtitle:         'AI-powered code editor for developers',
      body:             'Cursor is an AI-first code editor with built-in pair programming, codebase chat, and multi-line autocomplete.',
      keywords_json:    ['IDE', 'code editor', 'autocomplete', 'pair programming', 'VS Code'],
      facets_json:      { category: 'ai-coding', pricing: 'freemium', company: 'startup-cursor' },
      popularity_score: 0.92,
      last_indexed_at:  now,
    },
    {
      entity_type:      'product',
      entity_id:        'product-perplexity-app',
      title:            'Perplexity',
      subtitle:         'AI-powered search and answer engine',
      body:             'Perplexity searches the web in real time and synthesizes answers with citations. Available on web, iOS, and Android.',
      keywords_json:    ['search', 'answer engine', 'web search', 'citations', 'real-time'],
      facets_json:      { category: 'ai-search', pricing: 'freemium', company: 'startup-perplexity' },
      popularity_score: 0.90,
      last_indexed_at:  now,
    },

    // ── JOBS ──────────────────────────────────────────────────────────────────
    {
      entity_type:      'job',
      entity_id:        'job-openai-mle',
      title:            'Machine Learning Engineer',
      subtitle:         'OpenAI · San Francisco · $200k–$370k',
      body:             'OpenAI is hiring an ML Engineer for post-training, RLHF, and model evaluation. Requires 3+ years ML experience and large-scale distributed training.',
      keywords_json:    ['ML engineer', 'RLHF', 'post-training', 'PyTorch', 'distributed training'],
      facets_json:      { role_family: 'engineering', seniority: 'senior', country: 'US', city: 'san-francisco', is_remote: 'false', company: 'startup-openai' },
      popularity_score: 0.88,
      last_indexed_at:  now,
    },
    {
      entity_type:      'job',
      entity_id:        'job-cursor-swe',
      title:            'Senior Software Engineer',
      subtitle:         'Cursor · Remote · $160k–$240k',
      body:             'Cursor is hiring a Senior SWE to build AI coding tools. Work on editor core, LSP integrations, and AI context systems. Remote-first.',
      keywords_json:    ['software engineer', 'TypeScript', 'LSP', 'VS Code extension', 'remote'],
      facets_json:      { role_family: 'engineering', seniority: 'senior', country: 'US', city: 'remote', is_remote: 'true', company: 'startup-cursor' },
      popularity_score: 0.82,
      last_indexed_at:  now,
    },
    {
      entity_type:      'job',
      entity_id:        'job-sarvam-nlp',
      title:            'NLP Research Engineer',
      subtitle:         'Sarvam AI · Bengaluru · ₹40L–₹80L',
      body:             'Sarvam AI is hiring an NLP Research Engineer for Indic language models and speech systems. Requires expertise in transformers and multilingual NLP.',
      keywords_json:    ['NLP', 'Indic languages', 'transformers', 'multilingual', 'research'],
      facets_json:      { role_family: 'research', seniority: 'mid', country: 'IN', city: 'bengaluru', is_remote: 'false', company: 'startup-sarvam' },
      popularity_score: 0.69,
      last_indexed_at:  now,
    },
    {
      entity_type:      'job',
      entity_id:        'job-wayve-robotics',
      title:            'Robotics Software Engineer',
      subtitle:         'Wayve · London · £90k–£140k',
      body:             'Wayve is hiring a Robotics SWE for autonomous vehicle perception and planning. Experience with ROS2, sensor fusion, and embedded systems required.',
      keywords_json:    ['robotics', 'autonomous driving', 'ROS2', 'sensor fusion', 'perception'],
      facets_json:      { role_family: 'engineering', seniority: 'senior', country: 'UK', city: 'london', is_remote: 'false', company: 'startup-wayve' },
      popularity_score: 0.71,
      last_indexed_at:  now,
    },
  ]

  // Insert all records
  const result = await prisma.searchDocument.createMany({
    data: documents,
    skipDuplicates: true,
  })

  console.log(`✅ Seeded ${result.count} search documents`)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
