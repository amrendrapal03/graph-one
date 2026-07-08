import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { formatCompanyProfile } from './company-profile.formatters.js';

// --- CONTRACT SCHEMA (Derived strictly from frontend handoff) ---
const CompanyOverviewSchema = z.object({
  slug: z.string(),
  name: z.string(),
  logoUrl: z.string().optional(),
  verified: z.boolean(),
  tagline: z.string().optional(),
  website: z.string().optional(),
  founded: z.number().optional(),
  hq: z.string().optional(),
  employees: z.string().optional(),
  category: z.string().optional(),
  status: z.string().optional(),
  socials: z.object({
    x: z.string().optional(),
    linkedin: z.string().optional(),
    youtube: z.string().optional(),
    github: z.string().optional(),
  }).optional(),
  categoryPills: z.array(z.string()),
});

const TimelineSchema = z.array(z.object({
  year: z.number(),
  label: z.string(),
}));

const FundingRoundSchema = z.array(z.object({
  round: z.string(),
  year: z.number().optional(),
  amount: z.string().optional(),
  leadInvestor: z.string().optional(),
  postMoneyValuation: z.string().optional(),
}));

const FundingStatsSchema = z.object({
  totalFunding: z.string(),
  latestRound: z.string(),
  latestAmount: z.string(),
  totalInvestors: z.string(),
});

const OwnershipSchema = z.array(z.object({
  label: z.string(),
  percentage: z.number(),
  color: z.string().optional(),
}));

const InvestorsByRoundSchema = z.array(z.object({
  round: z.string(),
  totalAmount: z.string().optional(),
  investors: z.array(z.object({
    name: z.string(),
    logoUrl: z.string().optional(),
    type: z.string(),
    investments: z.number().optional(),
    investment: z.string().optional(),
    investmentLabel: z.string().optional(),
  })),
}));

const LeadershipSchema = z.array(z.object({
  name: z.string(),
  role: z.string(),
  photoUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  twitterUrl: z.string().optional(),
  isFounder: z.boolean(),
}));

const ProductSchema = z.array(z.object({
  name: z.string(),
  company: z.string(),
  logoUrl: z.string().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  gradientFrom: z.string(),
  gradientTo: z.string(),
}));

const AcquisitionSchema = z.array(z.object({
  year: z.number(),
  companyName: z.string(),
  logoUrl: z.string().optional(),
  category: z.string(),
  strategicRationale: z.string().optional(),
}));

const InvestmentSchema = z.array(z.object({
  companyName: z.string(),
  logoUrl: z.string().optional(),
  stage: z.string(),
  sector: z.string(),
  year: z.number(),
}));

const CompetitorSchema = z.array(z.object({
  name: z.string(),
  logoUrl: z.string().optional(),
  type: z.string(),
  role: z.string().optional(),
}));

const EcosystemNodeSchema = z.array(z.object({
  id: z.string(),
  label: z.string(),
  logoUrl: z.string().optional(),
  group: z.string(),
  meta: z.string().optional(),
}));

const NewsSchema = z.array(z.object({
  source: z.string(),
  sourceLogoUrl: z.string().optional(),
  timeAgo: z.string().optional(),
  headline: z.string(),
  category: z.string().optional(),
  url: z.string(),
}));

const JobSchema = z.array(z.object({
  logoUrl: z.string().optional(),
  title: z.string(),
  department: z.string(),
  location: z.string(),
  type: z.string(),
  postedAgo: z.string().optional(),
}));

const ResearchPaperSchema = z.array(z.object({
  title: z.string(),
  description: z.string(),
  date: z.string().optional(),
  type: z.string().optional(),
  url: z.string(),
  iconColor: z.string().optional(),
}));

const PatentStatsSchema = z.object({
  totalPatents: z.number(),
  granted: z.number(),
  pending: z.number(),
  families: z.number(),
});

const PatentTrendSchema = z.array(z.object({
  year: z.number(),
  granted: z.number(),
  applications: z.number(),
}));

const PatentStatusSchema = z.array(z.object({
  label: z.string(),
  percentage: z.number(),
  color: z.string(),
}));

const AlumniSchema = z.array(z.object({
  name: z.string(),
  logoUrl: z.string().optional(),
  categoryPill: z.string(),
  alumniName: z.string(),
  formerRole: z.string(),
  year: z.number(),
}));

const CollectionSchema = z.array(z.object({
  name: z.string(),
  description: z.string(),
  companyCount: z.number(),
  iconEmoji: z.string().optional(),
}));

const SimilarCompanySchema = z.array(z.object({
  name: z.string(),
  logoUrl: z.string().optional(),
  category: z.string(),
  matchPercentage: z.number(),
  sparkline: z.array(z.number()),
}));

const ContractSchema = z.object({
  overview: CompanyOverviewSchema,
  timeline: TimelineSchema,
  fundingRounds: FundingRoundSchema,
  fundingStats: FundingStatsSchema,
  ownership: OwnershipSchema,
  investors: InvestorsByRoundSchema,
  leadership: LeadershipSchema,
  products: ProductSchema,
  acquisitions: AcquisitionSchema,
  investments: InvestmentSchema,
  competitors: CompetitorSchema,
  ecosystemNodes: EcosystemNodeSchema,
  news: NewsSchema,
  jobs: JobSchema,
  researchPapers: ResearchPaperSchema,
  patentStats: PatentStatsSchema,
  patentTrend: PatentTrendSchema,
  patentStatus: PatentStatusSchema,
  alumniCompanies: AlumniSchema,
  collections: CollectionSchema,
  similarCompanies: SimilarCompanySchema,
});

describe('Company Profile Contract Tests', () => {
  it('should format raw data into the exact frontend shape with no nulls', () => {
    const rawData = {
      startup: {
        slug: 'test-startup',
        name: 'Test Startup',
        verified: true,
        shortDescription: 'A test tagline',
        hqLocation: { city: 'SF', country: 'USA' },
        categories: [{ name: 'AI' }],
        status: 'ACTIVE'
      },
      timeline: [{ year: 2024, label: 'Founded' }],
      fundingRounds: [{ roundType: 'SEED', amountUsd: 5000000, announcedAt: new Date() }],
      fundingStats: { totalFunding: '$5M', latestRound: 'SEED', latestAmount: '$5M', totalInvestors: '1+' },
      ownership: [{ label: 'Founders', percentage: 100, color: '#000000' }],
      investors: [
        {
          round: 'SEED',
          investors: [{ name: 'Test VC', type: 'Venture Capital' }]
        }
      ],
      leadership: [{ name: 'Alice', role: 'CEO', isFounder: true }],
      products: [{ name: 'AI Gen', description: 'Generates AI', category: 'Software' }],
      acquisitions: [{ year: 2023, companyName: 'Small Corp', category: 'DevTools' }],
      investments: [{ companyName: 'Tiny Corp', stage: 'SEED', sector: 'Data', year: 2024 }],
      competitors: [{ name: 'Big Corp', type: 'DIRECT' }],
      ecosystemNodes: [{ id: '1', label: 'Node 1', group: 'products' }],
      news: [{ source: 'TechCrunch', headline: 'Test', url: 'https://test.com', publishedAt: new Date() }],
      jobs: [{ title: 'Engineer', jobType: 'FULL_TIME', postedAt: new Date() }],
      researchPapers: [{ title: 'Paper 1', description: 'Desc', url: 'https://test.com' }],
      patentStats: { totalPatents: 1, granted: 1, pending: 0, families: 1 },
      patentTrend: [{ year: 2024, granted: 1, applications: 1 }],
      patentStatus: [{ label: 'Granted', percentage: 100, color: '#4ade80' }],
      alumni: [{ companyName: 'Alumni Corp', categoryPill: 'Tech', alumniName: 'Bob', formerRole: 'CTO', year: 2024 }],
      collections: [{ collection: { name: 'Top AI', description: 'Best AI', iconEmoji: '🚀' } }],
      similarCompanies: [{ name: 'Similar Corp', category: 'AI', matchPercentage: 80, sparkline: [1, 2, 3] }]
    };

    const formatted = formatCompanyProfile(rawData);

    // 1. Zod should successfully parse the shape without throwing
    const result = ContractSchema.safeParse(formatted);
    expect(result.success).toBe(true);

    if (!result.success) {
      console.error(result.error);
    }

    // 2. Strict null check - the contract explicitly forbids nulls
    const JSONString = JSON.stringify(formatted);
    expect(JSONString).not.toContain('null');
  });
});
