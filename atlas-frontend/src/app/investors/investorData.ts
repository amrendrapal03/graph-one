import { ALL_STARTUPS } from '../../data/startups';
import type { Startup } from '../../data/startups';

export type StartupCompetitor = {
  name: string;
  valuation: number;
  growth: number;
  position: string;
};

export type StartupPreset = {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  logo: string;
  annualRevenue: number;
  monthlyGrowthRate: number;
  activeCustomers: number;
  burnRate: number;
  fundingRaised: number;
  tam: number;
  valuationMultiple: number;
  confidenceBase: number;
  competitors: StartupCompetitor[];
  opportunities: string[];
  advantages: string[];
  risks: string[];
  exitStrategy: string;
  expectedROI: string;
};

const CATEGORY_TAM: Record<string, number> = {
  'Generative AI': 120,
  'AI Infrastructure': 95,
  'AI Safety': 42,
  'AI Agents': 88,
  'AI Coding': 72,
  Cybersecurity: 68,
  Robotics: 64,
  BioTech: 76,
  Climate: 58,
};

function parseMoneyToMillions(value: string): number {
  const match = value.match(/\$?([\d.]+)/);
  if (!match) return 25;

  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) return 25;

  if (value.includes('T')) return amount * 1_000_000;
  if (value.includes('B')) return amount * 1_000;
  if (value.includes('M')) return amount;
  return amount;
}

function parseEmployees(value: string): number {
  const match = value.match(/[\d,]+/);
  if (!match) return 100;
  return Number(match[0].replaceAll(',', ''));
}

function estimateMonthlyGrowth(startup: Startup, index: number): number {
  if (startup.growth) return Math.max(4, Math.min(28, Math.round(startup.growth / 12)));
  if (startup.isTrending) return 18 + (index % 5);
  if (startup.isNew) return 14 + (index % 4);
  return 7 + (index % 7);
}

function buildCompetitors(startup: Startup, index: number): StartupCompetitor[] {
  const peers = ALL_STARTUPS
    .filter((peer) => peer.id !== startup.id && peer.category === startup.category)
    .slice(0, 4);

  const fallbackPeers = peers.length > 0
    ? peers
    : ALL_STARTUPS.filter((peer) => peer.id !== startup.id).slice(index + 1, index + 5);

  return fallbackPeers.map((peer, peerIndex) => ({
    name: peer.name,
    valuation: Math.max(40, Math.round(parseMoneyToMillions(peer.totalFunding) * (3.5 + peerIndex))),
    growth: estimateMonthlyGrowth(peer, peerIndex),
    position: peerIndex === 0 ? 'Category Leader' : peerIndex === 1 ? 'Challenger' : 'Specialist',
  }));
}

function toStartupPreset(startup: Startup, index: number): StartupPreset {
  const fundingRaised = Math.max(5, Math.round(parseMoneyToMillions(startup.totalFunding) / 10));
  const employees = parseEmployees(startup.employees);
  const monthlyGrowthRate = estimateMonthlyGrowth(startup, index);
  const annualRevenue = Math.max(3, Math.round((fundingRaised / 3 + employees * 0.018) * 10) / 10);
  const tam = CATEGORY_TAM[startup.category] ?? 48 + (index % 8) * 4;
  const valuationMultiple = Math.max(6, Math.min(24, Math.round((10 + monthlyGrowthRate * 0.42 + (startup.isFeatured ? 2 : 0)) * 10) / 10));

  return {
    id: startup.id,
    name: startup.name,
    category: startup.category,
    subcategory: startup.tags[0] ?? startup.latestRound,
    description: startup.description || startup.shortDesc,
    logo: startup.logoInitial,
    annualRevenue,
    monthlyGrowthRate,
    activeCustomers: Math.max(80, Math.round(employees * 2.4 + fundingRaised / 4)),
    burnRate: Math.max(1.2, Math.round((annualRevenue * 0.32 + fundingRaised * 0.012) * 10) / 10),
    fundingRaised,
    tam,
    valuationMultiple,
    confidenceBase: Math.max(72, Math.min(94, 78 + (startup.isFeatured ? 6 : 0) + (startup.isTrending ? 5 : 0) + (index % 5))),
    competitors: buildCompetitors(startup, index),
    opportunities: [
      `Expand ${startup.category} partnerships through ${startup.latestRound.toLowerCase()} investor channels`,
      `Package ${startup.tags.slice(0, 2).join(' and ') || startup.category} workflows for enterprise adoption`,
      `Convert ${startup.hqCity} talent density into faster commercial deployment cycles`,
    ],
    advantages: [
      `${startup.name} carries strong category recall in ${startup.category}`,
      `Founder and investor network includes ${startup.leadInvestor}`,
      `Product narrative is anchored in ${startup.shortDesc.toLowerCase()}`,
    ],
    risks: [
      `Competitive pressure remains high across ${startup.category}`,
      `Capital intensity could rise after the ${startup.latestRound} financing window`,
      `Customer concentration should be validated during diligence`,
    ],
    exitStrategy: `Strategic acquisition or public-market path led by scaled ${startup.category} platforms.`,
    expectedROI: `${Math.max(2.8, valuationMultiple / 3).toFixed(1)}x to ${Math.max(5.5, valuationMultiple / 1.6).toFixed(1)}x target return.`,
  };
}

export const STARTUP_PRESETS: StartupPreset[] = ALL_STARTUPS.map(toStartupPreset);
