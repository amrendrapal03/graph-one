import { PrismaClient, JobStatus, ClaimReviewStatus } from '@prisma/client'
import { config } from 'dotenv'

config({ path: '.dev.vars' })

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Jobs & Categories...')

  function slugify(input: string) {
    return input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .replace(/-+/g, '-')
  }

  // ------------------------------------------------------------------
  // SOURCE
  // ------------------------------------------------------------------
  const greenhouseSource = await prisma.source.upsert({
    where: { name: 'greenhouse-crawler' },
    update: {},
    create: {
      name: 'greenhouse-crawler',
      sourceType: 'crawler',
    },
  })

  const leverSource = await prisma.source.upsert({
    where: { name: 'lever-crawler' },
    update: {},
    create: {
      name: 'lever-crawler',
      sourceType: 'crawler',
    },
  })

  // ------------------------------------------------------------------
  // LOCATIONS
  // ------------------------------------------------------------------
  const sf = await prisma.location.upsert({
    where: { slug: 'san-francisco-ca' },
    update: {},
    create: {
      name: 'San Francisco, CA',
      slug: 'san-francisco-ca',
      type: 'City',
      countryCode: 'US',
    },
  })

  const london = await prisma.location.upsert({
    where: { slug: 'london-uk' },
    update: {},
    create: {
      name: 'London, UK',
      slug: 'london-uk',
      type: 'City',
      countryCode: 'GB',
    },
  })

  const remote = await prisma.location.upsert({
    where: { slug: 'remote-global' },
    update: {},
    create: {
      name: 'Remote (Global)',
      slug: 'remote-global',
      type: 'Global',
    },
  })

  // ------------------------------------------------------------------
  // CATEGORIES
  // ------------------------------------------------------------------
  const agents = await prisma.category.upsert({
    where: { slug: 'ai-agents' },
    update: {},
    create: {
      name: 'AI Agents',
      slug: 'ai-agents',
      description: 'AI agent platforms and tooling',
    },
  })

  const genAi = await prisma.category.upsert({
    where: { slug: 'generative-ai' },
    update: {},
    create: {
      name: 'Generative AI',
      slug: 'generative-ai',
      description: 'LLMs and generative AI products',
    },
  })

  const coding = await prisma.category.upsert({
    where: { slug: 'ai-coding' },
    update: {},
    create: {
      name: 'AI Coding',
      slug: 'ai-coding',
      description: 'AI-powered developer tools',
    },
  })

  // ------------------------------------------------------------------
  // STARTUPS
  // ------------------------------------------------------------------
  const openai = await prisma.startup.upsert({
    where: { slug: 'openai' },
    update: {},
    create: {
      name: 'OpenAI',
      slug: 'openai',
      websiteUrl: 'https://openai.com',
      logoUrl: 'https://logo.clearbit.com/openai.com',
      shortDescription: 'AI research and deployment company',
      categories: {
        connect: [{ id: agents.id }, { id: genAi.id }],
      },
    },
  })

  const anthropic = await prisma.startup.upsert({
    where: { slug: 'anthropic' },
    update: {},
    create: {
      name: 'Anthropic',
      slug: 'anthropic',
      websiteUrl: 'https://anthropic.com',
      logoUrl: 'https://logo.clearbit.com/anthropic.com',
      shortDescription: 'AI safety and research company',
      categories: {
        connect: [{ id: genAi.id }],
      },
    },
  })

  const cursor = await prisma.startup.upsert({
    where: { slug: 'cursor' },
    update: {},
    create: {
      name: 'Cursor',
      slug: 'cursor',
      websiteUrl: 'https://cursor.com',
      logoUrl: 'https://logo.clearbit.com/cursor.com',
      shortDescription: 'AI-first code editor',
      categories: {
        connect: [{ id: coding.id }],
      },
    },
  })

  // ------------------------------------------------------------------
  // JOBS
  // ------------------------------------------------------------------
  const futureDate = new Date()
  futureDate.setDate(futureDate.getDate() + 30)

  const pastDate = new Date()
  pastDate.setDate(pastDate.getDate() - 5)

  const jobs = [
    {
      id: 'job-openai-1',
      title: 'Senior AI Agent Developer',
      roleFamily: 'AI Engineering',
      salaryMinUsd: 180000,
      salaryMaxUsd: 250000,
      isRemote: false,
      locationId: sf.id,
      startupId: openai.id,
      categoryId: agents.id,
      slug: `${openai.slug}-${slugify('Senior AI Agent Developer')}`,
      status: JobStatus.ACTIVE,
      expiresAt: futureDate,
      sourceUrl: 'https://openai.com/careers/1',
    },
    {
      id: 'job-anthropic-1',
      title: 'Alignment Researcher - LLMs',
      roleFamily: 'Research',
      salaryMinUsd: 200000,
      salaryMaxUsd: 350000,
      isRemote: false,
      locationId: london.id,
      startupId: anthropic.id,
      categoryId: genAi.id,
      slug: `${anthropic.slug}-${slugify('Alignment Researcher - LLMs')}`,
      status: JobStatus.ACTIVE,
      expiresAt: futureDate,
      sourceUrl: 'https://anthropic.com/careers/1',
    },
    {
      id: 'job-cursor-1',
      title: 'Staff TypeScript Engineer',
      roleFamily: 'Software Engineering',
      salaryMinUsd: 150000,
      salaryMaxUsd: 200000,
      isRemote: true,
      locationId: remote.id,
      startupId: cursor.id,
      categoryId: coding.id,
      slug: `${cursor.slug}-${slugify('Staff TypeScript Engineer')}`,
      status: JobStatus.ACTIVE,
      expiresAt: futureDate,
      sourceUrl: 'https://cursor.com/careers/1',
    },
  ]

  for (const job of jobs) {
    await prisma.job.upsert({
      where: { id: job.id },
      update: {},
      create: job,
    })
  }

  // EXPIRED JOB
  await prisma.job.upsert({
    where: { id: 'job-expired-1' },
    update: {},
    create: {
      id: 'job-expired-1',
      title: 'Legacy NLP Engineer',
      slug: `${openai.slug}-${slugify('Legacy NLP Engineer')}`,
      roleFamily: 'AI Engineering',
      salaryMinUsd: 100000,
      isRemote: true,
      locationId: remote.id,
      startupId: openai.id,
      status: JobStatus.EXPIRED,
      expiresAt: pastDate,
      sourceUrl: 'https://openai.com/expired',
    },
  })

  // PENDING REVIEW JOB
  await prisma.job.upsert({
    where: { id: 'job-pending-1' },
    update: {},
    create: {
      id: 'job-pending-1',
      title: 'Scraped Engineer Role',
      slug: `${cursor.slug}-${slugify('Scraped Engineer Role')}`,
      roleFamily: 'Software Engineering',
      isRemote: true,
      locationId: remote.id,
      startupId: cursor.id,
      status: JobStatus.PENDING_REVIEW,
      expiresAt: futureDate,
      sourceUrl: 'https://cursor.com/careers/scraped',
    },
  })

  // ------------------------------------------------------------------
  // SOURCE CLAIMS
  // ------------------------------------------------------------------
  await prisma.sourceClaim.createMany({
    skipDuplicates: true,
    data: [
      {
        sourceId: greenhouseSource.id,
        entityType: 'JOB',
        entityId: 'job-openai-1',
        entityName: 'OpenAI Job Posting',
        fieldName: 'job_posting',
        rawValue: {
          url: 'https://openai.com/careers/1',
        },
        confidenceScore: 0.95,
        reviewStatus: ClaimReviewStatus.APPROVED,
        extractedAt: new Date(),
      },
      {
        sourceId: leverSource.id,
        entityType: 'JOB',
        entityId: 'job-anthropic-1',
        entityName: 'Anthropic Job Posting',
        fieldName: 'job_posting',
        rawValue: {
          url: 'https://anthropic.com/careers/1',
        },
        confidenceScore: 0.98,
        reviewStatus: ClaimReviewStatus.APPROVED,
        extractedAt: new Date(),
      },
    ],
  })

  console.log('✅ Jobs & Categories seeded successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })