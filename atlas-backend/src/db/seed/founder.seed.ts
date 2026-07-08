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
  console.log('Seeding founder module data...')

  await prisma.startupFounder.deleteMany()
  await prisma.searchDocument.deleteMany({
    where: { entity_type: 'founder' },
  })
  await prisma.founder.deleteMany()

  const sf = await prisma.location.findUnique({ where: { slug: 'san-francisco' } })
  if (!sf) {
    throw new Error('Location san-francisco not found. Run seed:investor first.')
  }

  const openai = await prisma.startup.findUnique({ where: { slug: 'openai' } })
  const anthropic = await prisma.startup.findUnique({ where: { slug: 'anthropic' } })
  const perplexity = await prisma.startup.findUnique({ where: { slug: 'perplexity' } })

  if (!openai || !anthropic || !perplexity) {
    throw new Error('Startups not found. Run seed:startup first.')
  }

  const samAltman = await prisma.founder.create({
    data: {
      slug: 'sam-altman',
      fullName: 'Sam Altman',
      bio: 'Sam Altman is the CEO of OpenAI. Previously president of Y Combinator. Angel investor in Stripe, Airbnb, Reddit. Focused on beneficial AGI development.',
      linkedinUrl: 'https://www.linkedin.com/in/samaltman',
      twitterUrl: 'https://twitter.com/sama',
      personalWebsite: 'https://samaltman.com',
      currentRole: 'CEO @ OpenAI',
      locationId: sf.id,
      educationJson: [{ school: 'Stanford University', degree: 'Computer Science (dropped out)' }],
      careerHistoryJson: [
        { company: 'OpenAI', role: 'CEO', startYear: 2019 },
        { company: 'Y Combinator', role: 'President', startYear: 2014, endYear: 2019 },
      ],
      dataQualityScore: 0,
      spotlightRank: 1,
      lastRankedAt: new Date(),
      lastVerifiedAt: new Date(),
      status: 'PUBLISHED',
      publishedAt: new Date(),
    },
  })

  const darioAmodei = await prisma.founder.create({
    data: {
      slug: 'dario-amodei',
      fullName: 'Dario Amodei',
      bio: 'Dario Amodei is the CEO of Anthropic. Previously VP of Research at OpenAI. PhD in computational neuroscience from Princeton.',
      linkedinUrl: 'https://www.linkedin.com/in/dario-amodei-974b012',
      currentRole: 'CEO @ Anthropic',
      locationId: sf.id,
      educationJson: [{ school: 'Princeton University', degree: 'PhD, Computational Neuroscience' }],
      careerHistoryJson: [
        { company: 'Anthropic', role: 'CEO & Co-founder', startYear: 2021 },
        { company: 'OpenAI', role: 'VP of Research', startYear: 2016, endYear: 2020 },
      ],
      dataQualityScore: 0,
      spotlightRank: 2,
      lastRankedAt: new Date(),
      lastVerifiedAt: new Date(),
      status: 'PUBLISHED',
      publishedAt: new Date(),
    },
  })

  const aravindSrinivas = await prisma.founder.create({
    data: {
      slug: 'aravind-srinivas',
      fullName: 'Aravind Srinivas',
      bio: 'Aravind Srinivas is the CEO of Perplexity AI. Previously researcher at OpenAI, Google DeepMind, and UC Berkeley.',
      twitterUrl: 'https://twitter.com/aravsrinivas',
      currentRole: 'CEO @ Perplexity',
      locationId: sf.id,
      educationJson: [{ school: 'UC Berkeley', degree: 'PhD, Computer Science' }],
      careerHistoryJson: [
        { company: 'Perplexity', role: 'CEO & Co-founder', startYear: 2022 },
        { company: 'OpenAI', role: 'Research Scientist', startYear: 2021, endYear: 2022 },
      ],
      dataQualityScore: 0,
      spotlightRank: 3,
      lastRankedAt: new Date(),
      lastVerifiedAt: new Date(),
      status: 'PUBLISHED',
      publishedAt: new Date(),
    },
  })

  await prisma.startupFounder.createMany({
    data: [
      {
        startupId: openai.id,
        founderId: samAltman.id,
        roleTitle: 'CEO',
        isCurrent: true,
        startDate: new Date('2019-03-11'),
      },
      {
        startupId: anthropic.id,
        founderId: darioAmodei.id,
        roleTitle: 'CEO & Co-founder',
        isCurrent: true,
        startDate: new Date('2021-01-01'),
      },
      {
        startupId: perplexity.id,
        founderId: aravindSrinivas.id,
        roleTitle: 'CEO & Co-founder',
        isCurrent: true,
        startDate: new Date('2022-08-01'),
      },
    ],
  })

  const founders = await prisma.founder.findMany({
    include: {
      location: true,
      startupLinks: { include: { startup: true } },
    },
  })

  for (const founder of founders) {
    const verifiedStartupCount = founder.startupLinks.length
    const dataQualityScore = Math.min(
      10 +
        (founder.bio && founder.bio.length >= 100 ? 20 : 10) +
        (founder.linkedinUrl ? 10 : 0) +
        (founder.twitterUrl ? 5 : 0) +
        (founder.personalWebsite ? 5 : 0) +
        (founder.currentRole ? 10 : 0) +
        (founder.locationId ? 10 : 0) +
        15 +
        Math.min(verifiedStartupCount * 10, 25),
      100,
    )

    await prisma.founder.update({
      where: { id: founder.id },
      data: { dataQualityScore },
    })

    const startupNames = founder.startupLinks.map((link) => link.startup.name)
    await prisma.searchDocument.create({
      data: {
        entity_type: 'founder',
        entity_id: founder.slug,
        title: founder.fullName,
        subtitle: founder.currentRole,
        body: [founder.bio, founder.currentRole, ...startupNames].filter(Boolean).join(' '),
        keywords_json: startupNames,
        facets_json: founder.location
          ? { country: founder.location.country, city: founder.location.slug }
          : {},
        popularity_score: dataQualityScore / 100,
        last_indexed_at: new Date(),
      },
    })
  }

  console.log('Founder seed complete.')
}

main()
  .catch((error) => {
    console.error('Founder seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
