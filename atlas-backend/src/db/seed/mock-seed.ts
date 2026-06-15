import { PrismaClient, JobStatus, FundingStage } from '@prisma/client'
import { config } from 'dotenv'

// Explicitly load the Cloudflare local secrets into Node.js
config({ path: '.dev.vars' })

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting full mock data seeding for Atlas Intelligence...')

  // 1. Create Normalized Locations
  const sf = await prisma.location.upsert({
    where: { slug: 'san-francisco-ca' },
    update: {},
    create: { name: 'San Francisco, CA', slug: 'san-francisco-ca', type: 'City', countryCode: 'US' }
  })

  const london = await prisma.location.upsert({
    where: { slug: 'london-uk' },
    update: {},
    create: { name: 'London, UK', slug: 'london-uk', type: 'City', countryCode: 'UK' }
  })

  const remote = await prisma.location.upsert({
    where: { slug: 'remote-global' },
    update: {},
    create: { name: 'Remote (Global)', slug: 'remote-global', type: 'Global' }
  })

  // 2. Create Categories
  const agents = await prisma.category.upsert({
    where: { slug: 'ai-agents' }, update: {},
    create: { name: 'AI Agents', slug: 'ai-agents' }
  })

  const genAi = await prisma.category.upsert({
    where: { slug: 'generative-ai' }, update: {},
    create: { name: 'Generative AI', slug: 'generative-ai' }
  })

  const coding = await prisma.category.upsert({
    where: { slug: 'ai-coding' }, update: {},
    create: { name: 'AI Coding', slug: 'ai-coding' }
  })

  // 3. Create Startups (Using strict FundingStage Enums)
  const openai = await prisma.startup.upsert({
    where: { slug: 'openai' }, update: {},
    create: {
      name: 'OpenAI', slug: 'openai', logoUrl: 'https://logo.clearbit.com/openai.com',
      fundingStage: FundingStage.SERIES_C_PLUS, fundingAmount: 13000000000n, employeeCount: 1500,
      categories: { connect: [{ id: genAi.id }, { id: agents.id }] }
    }
  })

  const anthropic = await prisma.startup.upsert({
    where: { slug: 'anthropic' }, update: {},
    create: {
      name: 'Anthropic', slug: 'anthropic', logoUrl: 'https://logo.clearbit.com/anthropic.com',
      fundingStage: FundingStage.SERIES_C_PLUS, fundingAmount: 7000000000n, employeeCount: 500,
      categories: { connect: [{ id: genAi.id }] }
    }
  })

  const cursor = await prisma.startup.upsert({
    where: { slug: 'cursor' }, update: {},
    create: {
      name: 'Cursor', slug: 'cursor', logoUrl: 'https://logo.clearbit.com/cursor.sh',
      fundingStage: FundingStage.SERIES_A, fundingAmount: 60000000n, employeeCount: 40,
      categories: { connect: [{ id: coding.id }] }
    }
  })

  // 4. Create Jobs (Mix of Active, Expired, Remote, and High Salary)
  const futureDate = new Date(); futureDate.setDate(futureDate.getDate() + 30)
  const pastDate = new Date(); pastDate.setDate(pastDate.getDate() - 5)

  const activeJobsData = [
    {
      id: 'job-openai-1', title: 'Senior AI Agent Developer', roleFamily: 'AI Engineering',
      salaryMinUsd: 180000, salaryMaxUsd: 250000, isRemote: false, locationId: sf.id,
      startupId: openai.id, categoryId: agents.id, status: JobStatus.ACTIVE, expiresAt: futureDate,
      sourceUrl: 'https://openai.com/careers/1'
    },
    {
      id: 'job-anthropic-1', title: 'Alignment Researcher - LLMs', roleFamily: 'Research',
      salaryMinUsd: 200000, salaryMaxUsd: 350000, isRemote: false, locationId: london.id,
      startupId: anthropic.id, categoryId: genAi.id, status: JobStatus.ACTIVE, expiresAt: futureDate,
      sourceUrl: 'https://anthropic.com/careers/1'
    },
    {
      id: 'job-cursor-1', title: 'Staff TypeScript Engineer', roleFamily: 'Software Engineering',
      salaryMinUsd: 150000, salaryMaxUsd: 200000, isRemote: true, locationId: remote.id,
      startupId: cursor.id, categoryId: coding.id, status: JobStatus.ACTIVE, expiresAt: futureDate,
      sourceUrl: 'https://cursor.sh/careers/1'
    }
  ]

  for (const job of activeJobsData) {
    await prisma.job.upsert({ where: { id: job.id }, update: {}, create: job })
  }

  // ❌ Create an EXPIRED job (This should NOT show up in your API!)
  await prisma.job.upsert({
    where: { id: 'job-expired-1' }, update: {},
    create: {
      id: 'job-expired-1', title: 'Legacy NLP Engineer', roleFamily: 'AI Engineering',
      salaryMinUsd: 100000, isRemote: true, locationId: remote.id, startupId: openai.id, 
      status: JobStatus.EXPIRED, expiresAt: pastDate, sourceUrl: 'https://openai.com/expired'
    }
  })

  // ⚠️ Create a PENDING review job (Trust Layer hold - should NOT show up in your API!)
  await prisma.job.upsert({
    where: { id: 'job-pending-1' }, update: {},
    create: {
      id: 'job-pending-1', title: 'Scraped Engineer Role', roleFamily: 'Software Engineering',
      isRemote: true, locationId: remote.id, startupId: cursor.id, 
      status: JobStatus.PENDING_REVIEW, expiresAt: futureDate, sourceUrl: 'https://cursor.sh/careers/scraped'
    }
  })

  // 5. Create Source Claims (Data Provenance)
  await prisma.sourceClaim.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'claim-1',
        sourceId: 'greenhouse-crawler',
        entityType: 'JOB',
        entityId: 'job-openai-1',
        entityName: 'OpenAI Job Posting',
        fieldName: 'job_posting',
        rawValue: 'https://openai.com/careers/1',
        confidenceScore: 0.95,
        reviewStatus: 'APPROVED',
        extractedAt: new Date(),
      },
      {
        id: 'claim-2',
        sourceId: 'lever-crawler',
        entityType: 'JOB',
        entityId: 'job-anthropic-1',
        entityName: 'Anthropic Job Posting',
        fieldName: 'job_posting',
        rawValue: 'https://anthropic.com/careers/1',
        confidenceScore: 0.98,
        reviewStatus: 'APPROVED',
        extractedAt: new Date(),
      }
    ]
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