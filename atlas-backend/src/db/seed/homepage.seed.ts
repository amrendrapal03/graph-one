declare const process: {
  env: { DATABASE_URL?: string }
  exit: (code: number) => never
}
import { getPrisma } from '../../config/db.js'

const prisma = getPrisma({
  DATABASE_URL: process.env.DATABASE_URL || '',
  NODE_ENV: 'development',
})

async function main() {
  console.log('Seeding homepage ranking mock data...')

  const openai = await prisma.startup.findUnique({ where: { slug: 'openai' } })
  const anthropic = await prisma.startup.findUnique({ where: { slug: 'anthropic' } })
  const cursor = await prisma.startup.findUnique({ where: { slug: 'cursor' } })

  if (!openai || !anthropic || !cursor) {
    throw new Error('Required startups not found. Run seed:startup first.')
  }

  await prisma.product.create({
    data: {
      id: 'product-openai-1',
      startupId: openai.id,
      slug: 'openai-chatgpt',
      name: 'ChatGPT',
      description: 'Conversational AI assistant from OpenAI.',
      website: 'https://chat.openai.com',
      logoUrl: 'https://logo.clearbit.com/openai.com',
      category: 'AI Assistant',
      displayCategory: 'Generative AI',
      screenshotUrls: ['https://example.com/chatgpt.png'],
      features: ['natural language interaction', 'context-aware responses'],
      useCases: ['customer support', 'content creation'],
      savesCount: 850,
      likesCount: 420,
      commentsCount: 65,
      heatRank: 1,
      lastRankedAt: new Date(),
    },
  })

  await prisma.product.create({
    data: {
      id: 'product-anthropic-1',
      startupId: anthropic.id,
      slug: 'anthropic-claude',
      name: 'Claude',
      description: 'Anthropic AI platform for safe and helpful conversational intelligence.',
      website: 'https://www.anthropic.com/claude',
      logoUrl: 'https://logo.clearbit.com/anthropic.com',
      category: 'AI Platform',
      displayCategory: 'Generative AI',
      screenshotUrls: ['https://example.com/claude.png'],
      features: ['policy-based safety', 'developer APIs'],
      useCases: ['enterprise AI', 'customer engagement'],
      savesCount: 480,
      likesCount: 260,
      commentsCount: 34,
      heatRank: 2,
      lastRankedAt: new Date(),
    },
  })

  await prisma.product.create({
    data: {
      id: 'product-cursor-1',
      startupId: cursor.id,
      slug: 'cursor-ai-editor',
      name: 'Cursor AI Editor',
      description: 'AI-first code editor for modern development workflows.',
      website: 'https://www.cursor.com',
      logoUrl: 'https://logo.clearbit.com/cursor.com',
      category: 'Developer Tools',
      displayCategory: 'AI Coding',
      screenshotUrls: ['https://example.com/cursor.png'],
      features: ['code generation', 'documentation search'],
      useCases: ['software development', 'team collaboration'],
      savesCount: 320,
      likesCount: 180,
      commentsCount: 22,
      heatRank: 3,
      lastRankedAt: new Date(),
    },
  })

  console.log('Homepage ranking mock data seeded.')
}

main()
  .catch((error) => {
    console.error('Homepage seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
