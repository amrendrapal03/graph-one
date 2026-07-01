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
  console.log('Seeding investor module data...')

  await prisma.fundingParticipant.deleteMany()
  await prisma.fundingRound.deleteMany()
  await prisma.investorPortfolio.deleteMany()
  await prisma.investor.deleteMany()
  await prisma.location.deleteMany()

  const sf = await prisma.location.create({
    data: {
      slug: 'san-francisco',
      city: 'San Francisco',
      region: 'California',
      country: 'US',
    },
  })

  const bengaluru = await prisma.location.create({
    data: {
      slug: 'bengaluru',
      city: 'Bengaluru',
      region: 'Karnataka',
      country: 'IN',
    },
  })

  const a16z = await prisma.investor.create({
    data: {
      slug: 'a16z',
      name: 'Andreessen Horowitz',
      investorType: 'VENTURE_CAPITAL',
      websiteUrl: 'https://a16z.com',
      description: 'Leading AI-focused venture capital firm.',
      hqLocationId: sf.id,
      focusStagesJson: ['seed', 'series-a', 'series-b', 'growth'],
      focusCategoriesJson: ['generative-ai', 'ai-agents', 'ai-infrastructure'],
      portfolioCount: 2,
      topInvestorRank: 1,
      lastRankedAt: new Date(),
      dataQualityScore: 0.97,
      lastVerifiedAt: new Date(),
      status: 'ACTIVE',
      publishedAt: new Date(),
    },
  })

  const sequoia = await prisma.investor.create({
    data: {
      slug: 'sequoia',
      name: 'Sequoia Capital',
      investorType: 'VENTURE_CAPITAL',
      websiteUrl: 'https://sequoiacap.com',
      description: 'Global venture capital firm backing AI leaders.',
      hqLocationId: sf.id,
      focusStagesJson: ['series-a', 'series-b', 'series-c', 'growth'],
      focusCategoriesJson: ['generative-ai', 'ai-coding'],
      portfolioCount: 2,
      topInvestorRank: 2,
      lastRankedAt: new Date(),
      dataQualityScore: 0.96,
      lastVerifiedAt: new Date(),
      status: 'ACTIVE',
      publishedAt: new Date(),
    },
  })

  await prisma.investor.create({
    data: {
      slug: 'peak-xv',
      name: 'Peak XV Partners',
      investorType: 'VENTURE_CAPITAL',
      websiteUrl: 'https://peakxv.com',
      description: 'Leading VC for India and Southeast Asia AI.',
      hqLocationId: bengaluru.id,
      focusStagesJson: ['seed', 'series-a'],
      focusCategoriesJson: ['generative-ai'],
      portfolioCount: 0,
      topInvestorRank: 3,
      lastRankedAt: new Date(),
      dataQualityScore: 0.81,
      lastVerifiedAt: new Date(),
      status: 'ACTIVE',
      publishedAt: new Date(),
    },
  })

  const openai = await prisma.startup.findUnique({ where: { slug: 'openai' } })
  const anthropic = await prisma.startup.findUnique({ where: { slug: 'anthropic' } })

  if (openai) {
    await prisma.investorPortfolio.create({
      data: {
        investorId: a16z.id,
        startupId: openai.id,
        firstInvestedAt: new Date('2019-07-22'),
        isActive: true,
      },
    })

    await prisma.investorPortfolio.create({
      data: {
        investorId: sequoia.id,
        startupId: openai.id,
        firstInvestedAt: new Date('2021-12-01'),
        isActive: true,
      },
    })

    const openaiRound = await prisma.fundingRound.create({
      data: {
        startupId: openai.id,
        roundType: 'GROWTH',
        amountUsd: 10_000_000_000n,
        announcedAt: new Date('2024-10-02'),
      },
    })

    await prisma.fundingParticipant.createMany({
      data: [
        { investorId: a16z.id, fundingRoundId: openaiRound.id, role: 'LEAD' },
        { investorId: sequoia.id, fundingRoundId: openaiRound.id, role: 'PARTICIPANT' },
      ],
    })
  }

  if (anthropic) {
    await prisma.investorPortfolio.create({
      data: {
        investorId: sequoia.id,
        startupId: anthropic.id,
        firstInvestedAt: new Date('2023-05-23'),
        isActive: true,
      },
    })

    const anthropicRound = await prisma.fundingRound.create({
      data: {
        startupId: anthropic.id,
        roundType: 'SERIES_E',
        amountUsd: 4_000_000_000n,
        announcedAt: new Date('2024-03-04'),
      },
    })

    await prisma.fundingParticipant.create({
      data: {
        investorId: sequoia.id,
        fundingRoundId: anthropicRound.id,
        role: 'LEAD',
      },
    })
  }

  console.log('Investor seed complete.')
}

main()
  .catch((error) => {
    console.error('Investor seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
