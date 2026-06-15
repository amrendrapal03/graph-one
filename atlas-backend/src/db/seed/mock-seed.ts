import { PrismaClient } from '@prisma/client'
import { config } from 'dotenv'

// 1. Explicitly load the Cloudflare local secrets into Node.js
config({ path: '.dev.vars' })

// 2. Initialize Prisma (Because we don't pass an adapter here, 
// Prisma will safely fall back to a standard Node TCP connection just for this script)
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting mock data seeding...')

  // 1. Create Categories
  const agentsCategory = await prisma.category.upsert({
    where: { slug: 'ai-agents' },
    update: {},
    create: {
      name: 'AI Agents',
      slug: 'ai-agents',
      description: 'Startups building autonomous systems.',
      metaTitle: 'Top AI Agent Startups & Jobs | Atlas Intelligence',
    }
  })

  const genAiCategory = await prisma.category.upsert({
    where: { slug: 'generative-ai' },
    update: {},
    create: {
      name: 'Generative AI',
      slug: 'generative-ai',
      description: 'Companies developing foundation models.',
      metaTitle: 'Generative AI Startups, Funding & Jobs | Atlas',
    }
  })

  // 2. Create Startups
  const openai = await prisma.startup.upsert({
    where: { slug: 'openai' },
    update: {},
    create: {
      name: 'OpenAI',
      slug: 'openai',
      logoUrl: 'https://logo.clearbit.com/openai.com',
      fundingStage: 'SERIES_C_PLUS',
      country: 'USA',
      employeeCount: 1500,
      categories: { connect: [{ id: genAiCategory.id }, { id: agentsCategory.id }] }
    }
  })

  const midjourney = await prisma.startup.upsert({
    where: { slug: 'midjourney' },
    update: {},
    create: {
      name: 'Midjourney',
      slug: 'midjourney',
      logoUrl: 'https://logo.clearbit.com/midjourney.com',
      fundingStage: 'BOOTSTRAPPED',
      country: 'USA',
      employeeCount: 40,
      categories: { connect: [{ id: genAiCategory.id }] }
    }
  })

  // 3. Create Jobs
  await prisma.job.upsert({
    where: { slug: 'openai-senior-ai-agent-developer' },
    update: {},
    create: {
      title: 'Senior AI Agent Developer',
      slug: 'openai-senior-ai-agent-developer',
      salaryMin: 180000,
      salaryMax: 250000,
      location: 'San Francisco, CA',
      isRemote: true,
      applyUrl: 'https://openai.com/careers/ai-agent',
      experienceRequired: '5+ years',
      startupId: openai.id,
      categoryId: agentsCategory.id,
    }
  })

  await prisma.job.upsert({
    where: { slug: 'midjourney-ml-engineer-vision' },
    update: {},
    create: {
      title: 'Machine Learning Engineer - Computer Vision',
      slug: 'midjourney-ml-engineer-vision',
      salaryMin: 150000,
      salaryMax: 210000,
      location: 'Global',
      isRemote: true,
      applyUrl: 'https://midjourney.com/jobs',
      experienceRequired: '3+ years',
      startupId: midjourney.id,
      categoryId: genAiCategory.id,
    }
  })

  console.log('✅ Mock data successfully seeded!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })