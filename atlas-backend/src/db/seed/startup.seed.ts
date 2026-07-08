declare const process: { env: { DATABASE_URL?: string } };
import { getPrisma } from '../../config/db.js'

const prisma = getPrisma({
  DATABASE_URL: process.env.DATABASE_URL || "", 
  NODE_ENV: 'development'
})

async function main() {

    console.log('Cleaning up existing startups...')
    await prisma.startup.deleteMany()
    console.log('Seeding fresh startup data...')
  await prisma.startup.createMany({
    data: [
      {
        slug: 'openai',
        name: 'OpenAI',
        legalName: 'OpenAI, Inc.',
        websiteUrl: 'https://openai.com',
        shortDescription: 'AI research and deployment company',
        foundedYear: 2015,
        companyStage: 'Growth',
        employeeRange: '1000-5000',
        totalFundingUsd: 17000000000,
        latestValuationUsd: 157000000000,
        status: 'ACTIVE',
        dataQualityScore: 95,
        profileCompleteness: 98,
        trendRank: 1,
        lastRankedAt: new Date(),
        publishedAt: new Date(),
      },
      {
        slug: 'anthropic',
        name: 'Anthropic',
        legalName: 'Anthropic PBC',
        websiteUrl: 'https://anthropic.com',
        shortDescription: 'AI safety and foundation models',
        foundedYear: 2021,
        companyStage: 'Growth',
        employeeRange: '500-1000',
        totalFundingUsd: 13000000000,
        latestValuationUsd: 61500000000,
        status: 'ACTIVE',
        dataQualityScore: 94,
        profileCompleteness: 96,
        trendRank: 2,
        lastRankedAt: new Date(),
        publishedAt: new Date(),
      },
      {
        slug: 'perplexity',
        name: 'Perplexity',
        legalName: 'Perplexity AI',
        websiteUrl: 'https://perplexity.ai',
        shortDescription: 'AI-powered answer engine',
        foundedYear: 2022,
        companyStage: 'Series C',
        employeeRange: '100-500',
        totalFundingUsd: 900000000,
        latestValuationUsd: 14000000000,
        status: 'ACTIVE',
        dataQualityScore: 92,
        profileCompleteness: 95,
        trendRank: 3,
        lastRankedAt: new Date(),
        publishedAt: new Date(),
      }
    ]
  })

  console.log('Startup seed completed')
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })