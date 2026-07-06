import type { PrismaClient } from '@prisma/client';
import { formatCompanyProfile, formatUsd } from './company-profile.formatters.js';

export async function getCompanyProfile(prisma: PrismaClient, slug: string) {
  // 1. Fetch the startup
  const startup = await prisma.startup.findFirst({
    where: { slug, status: 'ACTIVE' },
    include: {
      hqLocation: true,
      categories: true,
    }
  });

  if (!startup) {
    return null;
  }

  // 2. Fetch all direct-table sections in parallel
  const [
    timeline,
    fundingRounds,
    ownership,
    investorRows,
    leadership,
    products,
    acquisitions,
    investments,
    competitors,
    news,
    jobs,
    researchPapers,
    patents,
    alumni,
    collections
  ] = await Promise.all([
    prisma.timelineMilestone.findMany({ where: { startupId: startup.id }, orderBy: { year: 'asc' } }),
    prisma.fundingRound.findMany({ where: { startupId: startup.id }, orderBy: { announcedAt: 'asc' }, include: { participants: { include: { investor: true } } } }),
    prisma.ownershipEntry.findMany({ where: { startupId: startup.id } }),
    prisma.investorPortfolio.findMany({ where: { startupId: startup.id }, include: { investor: true, fundingRound: true } }),
    prisma.startupLeadership.findMany({ where: { startupId: startup.id }, orderBy: { sortOrder: 'desc' } }),
    prisma.product.findMany({ where: { startupId: startup.id }, orderBy: { createdAt: 'desc' } }),
    prisma.acquisition.findMany({ where: { acquirerStartupId: startup.id }, orderBy: { year: 'desc' } }),
    prisma.investment.findMany({ where: { investorId: startup.id }, orderBy: { year: 'desc' } }),
    prisma.competitor.findMany({ where: { startupId: startup.id } }),
    prisma.newsItem.findMany({ where: { startupId: startup.id }, orderBy: { publishedAt: 'desc' } }),
    prisma.job.findMany({ where: { startupId: startup.id }, orderBy: { postedAt: 'desc' } }),
    prisma.researchPaper.findMany({ where: { startupId: startup.id }, orderBy: { publishedAt: 'desc' } }),
    prisma.patent.findMany({ where: { startupId: startup.id }, orderBy: { filedYear: 'desc' } }),
    prisma.alumniCompany.findMany({ where: { formerStartupId: startup.id }, orderBy: { year: 'desc' } }),
    prisma.collectionStartup.findMany({ where: { startupId: startup.id }, include: { collection: true } })
  ]);

  // 3. Computed sections
  const totalFunding = formatUsd(startup.totalFundingUsd) || "$0M";
  const sortedFunding = [...fundingRounds].sort((a, b) => {
    const timeA = a.announcedAt ? a.announcedAt.getTime() : 0;
    const timeB = b.announcedAt ? b.announcedAt.getTime() : 0;
    return timeA - timeB; // asc
  });
  const latestRound = sortedFunding.length > 0 ? sortedFunding[sortedFunding.length - 1] : null;

  const uniqueInvestorIds = new Set<string>();
  for (const round of fundingRounds) {
    for (const p of round.participants) {
      uniqueInvestorIds.add(p.investorId);
    }
  }

  const fundingStats = {
    totalFunding,
    latestRound: latestRound ? latestRound.roundType : "Unknown",
    latestAmount: latestRound && latestRound.amountUsd ? formatUsd(latestRound.amountUsd) || "$0M" : "$0M",
    totalInvestors: uniqueInvestorIds.size > 0 ? `${uniqueInvestorIds.size}+` : "0",
  };

  const investorsMap = new Map<string, any>();
  for (const row of investorRows) {
    const roundName = row.fundingRound?.roundType || 'Unknown';
    if (!investorsMap.has(roundName)) {
      investorsMap.set(roundName, { round: roundName, investors: [] });
    }
    investorsMap.get(roundName).investors.push({
      name: row.investor.name,
      logoUrl: row.investor.logoUrl || undefined,
      type: row.investor.investorType.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
      investments: row.investor.portfolioCount,
      investment: row.investmentAmountUsd ? formatUsd(Number(row.investmentAmountUsd)) : undefined,
      investmentLabel: row.investmentLabel ? row.investmentLabel.charAt(0) + row.investmentLabel.slice(1).toLowerCase() : undefined,
    });
  }
  const investors = Array.from(investorsMap.values());

  const patentStats = {
    totalPatents: patents.length,
    granted: patents.filter(p => p.status === 'GRANTED').length,
    pending: patents.filter(p => p.status === 'PENDING').length,
    families: new Set(patents.map(p => p.familyId).filter(Boolean)).size,
  };

  const trendMap = new Map<number, { granted: number; applications: number }>();
  for (const p of patents) {
    if (!trendMap.has(p.filedYear)) {
      trendMap.set(p.filedYear, { granted: 0, applications: 0 });
    }
    trendMap.get(p.filedYear)!.applications++;
    if (p.grantedYear) {
      if (!trendMap.has(p.grantedYear)) {
        trendMap.set(p.grantedYear, { granted: 0, applications: 0 });
      }
      trendMap.get(p.grantedYear)!.granted++;
    }
  }
  const patentTrend = Array.from(trendMap.entries())
    .map(([year, counts]) => ({ year, ...counts }))
    .sort((a, b) => a.year - b.year);

  const statusMap = new Map<string, number>();
  for (const p of patents) {
    statusMap.set(p.status, (statusMap.get(p.status) || 0) + 1);
  }
  const patentStatus = Array.from(statusMap.entries()).map(([status, count]) => {
    return {
      label: status.charAt(0) + status.slice(1).toLowerCase(),
      percentage: patents.length > 0 ? Math.round((count / patents.length) * 100) : 0,
      color: status === 'GRANTED' ? '#4ade80' : status === 'PENDING' ? '#fbbf24' : '#9ca3af'
    };
  });

  const { buildEcosystemGraph } = await import('./ecosystem-graph.js');
  const ecosystemNodes = buildEcosystemGraph({ products, investorRows, acquisitions, investments, competitors, alumni, researchPapers });

  const { getSimilarCompanies } = await import('./similar-companies.js');
  const similarCompanies = await getSimilarCompanies(startup, prisma);

  // Assemble and format
  return formatCompanyProfile({
    startup,
    timeline,
    fundingRounds,
    fundingStats,
    ownership,
    investors,
    investorRows,
    leadership,
    products,
    acquisitions,
    investments,
    competitors,
    ecosystemNodes,
    news,
    jobs,
    researchPapers,
    patentStats,
    patentTrend,
    patentStatus,
    alumni,
    collections,
    similarCompanies
  });
}
