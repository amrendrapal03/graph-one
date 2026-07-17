import type { PrismaClient } from '@prisma/client'
import type { HomepageStats, HomepageMostSearched } from '../../types/homepage.types.js'
function formatFunding(usd: number | null | undefined): string | null {
  if (!usd) return null
  if (usd >= 1e9) return `$${(usd / 1e9).toFixed(1)}B`
  if (usd >= 1e6) return `$${(usd / 1e6).toFixed(0)}M`
  return `$${usd.toLocaleString()}`
}


// ─── Stats ────────────────────────────────────────────────────────────────────

export async function getHomepageStats(prisma: PrismaClient): Promise<HomepageStats>  {
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const [
    startupTotal,
    startupThisMonth,
    founderTotal,
    founderThisMonth,
    investorTotal,
    investorThisMonth,
    fundingAgg,
    distinctCountries,
    newsTotal,          
    newsThisMonth,       
  ] = await Promise.all([
    prisma.startup.count(),
    prisma.startup.count({ where: { createdAt: { gte: startOfMonth } } }),

    prisma.founder.count(),
    prisma.founder.count({ where: { createdAt: { gte: startOfMonth } } }),

    prisma.investor.count(),
    prisma.investor.count({ where: { createdAt: { gte: startOfMonth } } }),

    // totalFundingUsd already exists on Startup — sum it directly
    prisma.startup.aggregate({ _sum: { totalFundingUsd: true } }),

    // countries_covered: distinct country values from locations linked to startups
    prisma.location.findMany({
      where: { startups: { some: {} } },
      select: { country: true },
      distinct: ['country'],
    }),
     prisma.newsArticle.count(),                                             
    prisma.newsArticle.count({ where: { createdAt: { gte: startOfMonth } } }),
  ])

  const growthPct = (monthly: number, total: number) =>
    total > 0 ? parseFloat(((monthly / total) * 100).toFixed(1)) : 0

  return {
    startup_count:       startupTotal,
    founder_count:       founderTotal,
    investor_count:      investorTotal,
    total_funding_usd:   fundingAgg._sum.totalFundingUsd ?? 0,
    countries_covered:   distinctCountries.length,
    startup_growth_pct:  growthPct(startupThisMonth, startupTotal),
    founder_growth_pct:  growthPct(founderThisMonth, founderTotal),
    investor_growth_pct: growthPct(investorThisMonth, investorTotal),
    news_count:          newsTotal,         
    news_growth_pct:     growthPct(newsThisMonth, newsTotal), 
  }
}

// ─── Most Searched ────────────────────────────────────────────────────────────

// export async function getMostSearched(prisma: PrismaClient, limit: number): Promise<HomepageMostSearched[]>  {
//   // search_count doesn't exist yet — it's a field you're adding in the schema PR.
//   // Until the schema PR is merged and search_count is populated, we fall back
//   // to totalFundingUsd as a proxy for popularity. Swap orderBy once search_count
//   // is live and the cron job has run at least once.
//   const startups = await prisma.startup.findMany({
//     orderBy: { totalFundingUsd: 'desc' },   // ← swap to { search_count: 'desc' } after schema merge
//     take: limit,
//     select: {
//       id:              true,
//       name:            true,
//       slug:            true,
//       logoUrl:         true,
//       totalFundingUsd: true,
//       employeeRange:   true,   // formatted label already on the model
//       primaryCategory: { select: { name: true } },
//       _count: {
//         select: { jobs: true },   // open_jobs_count
//       },
//     },
//   })

//   return startups.map((s) => ({
//   id:            s.id,
//   name:          s.name,
//   slug:          s.slug,
//   logoUrl:       s.logoUrl ?? null,
//   category:      s.primaryCategory?.name ?? null,
  
//   totalFunding: s.totalFundingUsd
//   ? s.totalFundingUsd >= 1e9
//     ? `$${(s.totalFundingUsd / 1e9).toFixed(1)}B`
//     : s.totalFundingUsd >= 1e6
//     ? `$${(s.totalFundingUsd / 1e6).toFixed(0)}M`
//     : `$${s.totalFundingUsd.toLocaleString()}`
//   : null,
//   employeeRange: s.employeeRange ?? null,
//   openJobsCount: s._count.jobs,
// }))
// }
export async function getMostSearched(prisma: PrismaClient, limit: number): Promise<HomepageMostSearched[]> {
  const startups = await prisma.startup.findMany({
    where: {
      publishedAt: { not: null },
      primaryCategory: { isNot: null },
    },
    orderBy: { totalFundingUsd: 'desc' },
    take: limit,
    select: {
      id:              true,
      name:            true,
      slug:            true,
      logoUrl:         true,
      websiteUrl:      true,
      totalFundingUsd: true,
      employeeRange:   true,
      primaryCategory: { select: { name: true } },
      _count:          { select: { jobs: true } },
    },
  })

  return startups.map((s) => ({
    id:            s.id,
    name:          s.name,
    slug:          s.slug,
    logoUrl:       s.logoUrl ?? null,
    website:       s.websiteUrl ?? null,
    category:      s.primaryCategory?.name ?? null,
    totalFunding:  formatFunding(s.totalFundingUsd),
    employeeRange: s.employeeRange ?? null,
    openJobsCount: s._count.jobs,
  }))
}


