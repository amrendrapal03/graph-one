import { z } from 'zod';

export const sourceTypes = ["website", "api", "csv", "manual", "news", "official_filing"] as const;
export const robotsPolicies = ["allowed", "disallowed", "unknown"] as const;
export const refreshFrequencies = ["daily", "weekly", "monthly", "manual"] as const;
export const runTypes = ["full", "incremental", "manual", "enrichment"] as const;
export const runStatuses = ["pending", "running", "completed", "failed", "partial"] as const;
export const entityTypes = [
  "STARTUP",
  "FOUNDER",
  "INVESTOR",
  "PRODUCT",
  "FUNDING_ROUND",
  "JOB",
  "RESEARCH_REPORT"
] as const;

export const RegisterSourceSchema = z.object({
  name: z.string().min(1),
  source_type: z.enum(sourceTypes),
  root_url: z.string().url().optional(),
  credibility_score: z.number().min(0).max(1),
  robots_policy: z.enum(robotsPolicies),
  refresh_frequency: z.enum(refreshFrequencies),
  owner_team: z.string().optional(),
});

export const UpdateSourceSchema = RegisterSourceSchema.partial();

export const CreateRunSchema = z.object({
  source_id: z.string().uuid(),
  run_type: z.enum(runTypes),
  triggered_by: z.enum(["scheduler", "admin", "webhook"]),
});

export const CompleteRunSchema = z.object({
  status: z.enum(["running", "completed", "failed", "partial"]),
  rows_seen: z.number().int().nonnegative().optional(),
  rows_created: z.number().int().nonnegative().optional(),
  rows_updated: z.number().int().nonnegative().optional(),
  errors_json: z.array(z.record(z.string(), z.any())).optional(),
  cost_usd: z.number().nonnegative().optional(),
});

export const SingleClaimSchema = z.object({
  source_id: z.string().uuid(),
  entity_type: z.string().min(1),
  entity_id: z.string().uuid(),
  field_name: z.string().min(1),
  raw_value: z.any(),
  normalized_value: z.any().optional(),
  confidence_score: z.number().min(0).max(1),
});

export const SubmitClaimsSchema = z.object({
  run_id: z.string().uuid(),
  claims: z.array(SingleClaimSchema),
});

// Crawler schemas
export const CrawlerSourceSchema = z.object({
  name: z.string().min(1),
  url: z.string().url(),
  isOfficial: z.boolean().optional(),
  credibilityScore: z.number().min(0).max(1).optional(),
});

export const CrawlerRelatedEntitySchema = z.object({
  entityType: z.enum(entityTypes),
  entityName: z.string().min(1),
});

export const CrawlerExtractedClaimSchema = z.object({
  entityType: z.enum(entityTypes),
  entityName: z.string().min(1),
  fieldName: z.string().min(1),
  rawValue: z.any(),
  normalizedValue: z.any().optional(),
  confidenceScore: z.number().min(0).max(1),
  evidenceText: z.string().optional(),
});

export const NewsArticleContentSchema = z.object({
  title: z.string().min(1),
  url: z.string().url(),
  summary: z.string().optional(),
  publishedAt: z.string().datetime().optional(),
  rawText: z.string().optional(),
});

export const EntityProfileContentSchema = z.object({
  entityName: z.string().min(1),
  entityType: z.enum(entityTypes),
  description: z.string().optional(),
  website: z.string().url().optional(),
});

export const JobContentSchema = z.object({
  title: z.string().min(1),
  company: z.string().min(1),
  source_url: z.string().url(),
  role_family: z.string().optional(),
  seniority: z.string().optional(),
  department: z.string().optional(),
  job_type: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']).optional(),
  is_remote: z.boolean().optional(),
  salary_min_usd: z.number().optional(),
  salary_max_usd: z.number().optional(),
  date: z.string().optional(),
  description: z.string().optional(),
});

export const StartupContentSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).optional(),
  legalName: z.string().optional(),
  websiteUrl: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
  shortDescription: z.string().optional(),
  longDescription: z.string().optional(),
  foundedYear: z.number().int().optional(),
  companyStage: z.string().optional(),
  employeeRange: z.string().optional(),
  totalFundingUsd: z.number().optional(),
  latestValuationUsd: z.number().optional(),
  hqLocationId: z.string().optional(),
  hqLocation: z.object({
    city: z.string().optional(),
    country: z.string().optional(),
    countryCode: z.string().optional(),
    raw: z.string().optional(),
  }).optional(),
  categories: z.array(z.string()).optional(),
  primaryCategory: z.string().optional(),
  primaryCategoryId: z.string().optional(),
  // Company profile additions
  verified: z.boolean().optional(),
  socialX: z.string().url().optional(),
  socialLinkedin: z.string().url().optional(),
  socialYoutube: z.string().url().optional(),
  socialGithub: z.string().url().optional(),
  lifecycleStatus: z.enum(['PRIVATE', 'PUBLIC', 'ACQUIRED', 'DEFUNCT']).optional(),
});

export const ProductContentSchema = z.object({
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  name: z.string().min(1).max(255),
  slug: z.string().min(1).max(255)
    .regex(/^[a-z0-9-]+$/, 'slug must be lowercase with hyphens only')
    .optional(),
  description: z.string().max(160).optional(),
  about: z.string().optional(),
  website: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
  category: z.string().max(100).optional(),
  pricingModel: z.enum(['FREE', 'FREEMIUM', 'PAID', 'ENTERPRISE']).optional(),
  launchDate: z.coerce.date()
    .refine((date) => date <= new Date(), { message: 'launchDate must not be in the future' })
    .optional(),
  screenshotUrls: z.array(z.string().url()).default([]),
  features: z.array(z.string()).default([]),
  sourceUrl: z.string().url().optional(),
  confidenceScore: z.number().min(0).max(1).optional(),
  rawValues: z.record(z.string(), z.unknown()).optional(),
});

// New Content Schema for Funding Round payloads
export const FundingRoundContentSchema = z.object({
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  roundType: z.enum([
    'PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C', 'SERIES_D',
    'SERIES_E', 'SERIES_F', 'GROWTH', 'DEBT', 'GRANT', 'ACQUISITION', 'IPO', 'OTHER',
  ]),
  amountUsd: z.union([z.number(), z.string().regex(/^\d+$/)]).optional(),
  announcedAt: z.string().datetime().optional(),
  leadInvestor: z.string().optional(),
  postMoneyValuationUsd: z.number().nonnegative().optional(),
  investors: z.array(
    z.object({
      name: z.string().min(1),
      role: z.enum(['LEAD', 'PARTICIPANT']).default('PARTICIPANT'),
    })
  ).optional(),
});

export const CrawlerEnvelopeBaseSchema = z.object({
  schemaVersion: z.string().default("1.0"),
  source: CrawlerSourceSchema,
  relatedEntities: z.array(CrawlerRelatedEntitySchema).optional(),
  extractedClaims: z.array(CrawlerExtractedClaimSchema).optional(),
  collectedAt: z.string().datetime(),
});

export const NewsArticleEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal("NEWS_ARTICLE"),
  content: NewsArticleContentSchema,
});

export const EntityProfileEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal("ENTITY_PROFILE"),
  content: EntityProfileContentSchema,
});

export const JobEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal("JOB"),
  content: JobContentSchema,
});

export const ProductEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('PRODUCT'),
  content: ProductContentSchema,
});

export const StartupEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('STARTUP'),
  content: StartupContentSchema,
});

// Added Envelope for Funding Ingestion routing
export const FundingRoundEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('FUNDING_ROUND'),
  content: FundingRoundContentSchema,
});

const investorSlugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const InvestorPortfolioCompanySchema = z.object({
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  firstInvestedAt: z.string().datetime().optional(),
  isActive: z.boolean().optional(),
  investmentAmountUsd: z.number().nonnegative().optional(),
  investmentLabel: z.enum(['LEAD', 'STRATEGIC', 'PARTICIPATED']).optional(),
  fundingRoundId: z.string().min(1).optional(),
}).refine(
  (entry) => Boolean(entry.startupId || entry.startupSlug || entry.startupName),
  {
    message: 'Each portfolio company must include startupId, startupSlug, or startupName.',
    path: ['startupSlug'],
  },
);

export const InvestorFundingParticipationSchema = z.object({
  fundingRoundId: z.string().min(1).optional(),
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  roundType: z.enum([
    'PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C', 'SERIES_D',
    'SERIES_E', 'SERIES_F', 'GROWTH', 'DEBT', 'GRANT', 'ACQUISITION', 'IPO', 'OTHER',
  ]).optional(),
  amountUsd: z.number().nonnegative().optional(),
  announcedAt: z.string().datetime().optional(),
  role: z.enum(['LEAD', 'PARTICIPANT', 'ANGEL', 'STRATEGIC']).optional(),
}).refine(
  (entry) =>
    Boolean(entry.fundingRoundId) ||
    Boolean(entry.roundType && (entry.startupId || entry.startupSlug || entry.startupName)),
  {
    message: 'Provide fundingRoundId or startup identity with roundType.',
    path: ['fundingRoundId'],
  },
);

export const InvestorContentSchema = z.object({
  name: z.string().min(1),
  slug: z.string().regex(investorSlugRegex, 'slug must be lowercase kebab-case').optional(),
  investorType: z.enum([
    'VENTURE_CAPITAL', 'ANGEL', 'CORPORATE_VC', 'HEDGE_FUND',
    'FAMILY_OFFICE', 'ACCELERATOR', 'GOVERNMENT', 'OTHER',
  ]),
  websiteUrl: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
  description: z.string().max(5000).optional(),
  hqLocationId: z.string().optional(),
  hqLocation: z.object({
    city: z.string().optional(),
    country: z.string().optional(),
    countryCode: z.string().optional(),
    raw: z.string().optional(),
  }).optional(),
  focusStages: z.array(z.string()).optional(),
  focusCategories: z.array(z.string()).optional(),
  dataQualityScore: z.number().min(0).max(1).optional(),
  status: z.string().optional(),
  publishedAt: z.string().datetime().optional(),
  portfolioCompanies: z.array(InvestorPortfolioCompanySchema).optional(),
  fundingParticipations: z.array(InvestorFundingParticipationSchema).optional(),
});

export const InvestorEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('INVESTOR'),
  content: InvestorContentSchema,
});

// ─── Company Profile Sub-entity Schemas (Milestone 2) ─────────────────────────

// Shared startup identity resolver used by all sub-entity schemas
const startupIdentitySchema = z.object({
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
});

export const TimelineMilestoneContentSchema = startupIdentitySchema.extend({
  year: z.number().int().min(1900).max(2100),
  label: z.string().min(1).max(200),
});

export const OwnershipEntryContentSchema = startupIdentitySchema.extend({
  entries: z.array(
    z.object({
      label: z.string().min(1),
      percentage: z.number().int().min(0).max(100),
      color: z.string().optional(),
    })
  ).min(1),
});

export const LeadershipContentSchema = startupIdentitySchema.extend({
  name: z.string().min(1),
  role: z.string().min(1),
  photoUrl: z.string().url().optional(),
  linkedinUrl: z.string().url().optional(),
  twitterUrl: z.string().url().optional(),
  isFounder: z.boolean().default(false),
  sortOrder: z.number().int().nonnegative().default(0),
});

export const AcquisitionContentSchema = startupIdentitySchema.extend({
  // acquirer startup is resolved from startupSlug/startupName above
  companyName: z.string().min(1),        // free text — NOT resolved to a Startup row
  logoUrl: z.string().url().optional(),
  year: z.number().int().min(1900).max(2100),
  category: z.string().min(1),
  strategicRationale: z.string().min(1).max(500),
});

export const InvestmentContentSchema = startupIdentitySchema.extend({
  // investor startup is resolved from startupSlug/startupName above
  companyName: z.string().min(1),        // free text — NOT resolved to a Startup row
  logoUrl: z.string().url().optional(),
  stage: z.string().min(1),
  sector: z.string().min(1),
  year: z.number().int().min(1900).max(2100),
});

export const CompetitorContentSchema = startupIdentitySchema.extend({
  name: z.string().min(1),               // free text — NOT resolved to a Startup row
  logoUrl: z.string().url().optional(),
  type: z.enum(['DIRECT', 'ADJACENT']),
  role: z.enum(['MARKET_LEADER', 'CHALLENGER', 'EMERGING_PLAYER', 'NICHE_PLAYER']).optional(),
});

// NEWS here = company-scoped news item (NewsItem model), distinct from NEWS_ARTICLE (NewsArticle model)
export const NewsItemContentSchema = startupIdentitySchema.extend({
  source: z.string().min(1),
  sourceLogoUrl: z.string().url().optional(),
  headline: z.string().min(1).max(300),
  category: z.enum(['PRODUCT', 'FUNDING', 'PARTNERSHIP', 'STRATEGY', 'RESEARCH']),
  url: z.string().url(),
  publishedAt: z.string().datetime(),
});

export const ResearchPaperContentSchema = startupIdentitySchema.extend({
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: z.string().datetime(),
  type: z.enum(['TECHNICAL_REPORT', 'RESEARCH_PAPER', 'SYSTEM_CARD']),
  url: z.string().url(),
  iconColor: z.string().optional(),
});

export const PatentContentSchema = startupIdentitySchema.extend({
  familyId: z.string().optional(),
  filedYear: z.number().int().min(1900).max(2100),
  grantedYear: z.number().int().min(1900).max(2100).optional(),
  status: z.enum(['GRANTED', 'PENDING', 'EXPIRED', 'OTHER']),
});

export const AlumniContentSchema = startupIdentitySchema.extend({
  // formerStartup is resolved from startupSlug/startupName above
  companyName: z.string().min(1),
  logoUrl: z.string().url().optional(),
  categoryPill: z.string().min(1).max(50),
  alumniName: z.string().min(1),
  formerRole: z.string().min(1),
  year: z.number().int().min(1900).max(2100),
});

// ─── Envelope schemas for new record types ─────────────────────────────────────

export const TimelineMilestoneEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('TIMELINE_MILESTONE'),
  content: TimelineMilestoneContentSchema,
});

export const OwnershipEntryEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('OWNERSHIP_ENTRY'),
  content: OwnershipEntryContentSchema,
});

export const LeadershipEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('LEADERSHIP'),
  content: LeadershipContentSchema,
});

export const AcquisitionEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('ACQUISITION'),
  content: AcquisitionContentSchema,
});

export const InvestmentEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('INVESTMENT'),
  content: InvestmentContentSchema,
});

export const CompetitorEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('COMPETITOR'),
  content: CompetitorContentSchema,
});

export const NewsItemEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('NEWS'),
  content: NewsItemContentSchema,
});

export const ResearchPaperEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('RESEARCH_PAPER'),
  content: ResearchPaperContentSchema,
});

export const PatentEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('PATENT'),
  content: PatentContentSchema,
});

export const AlumniEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('ALUMNI'),
  content: AlumniContentSchema,
});

export const StartupFullContentSchema = StartupContentSchema.extend({
  timeline: z.array(TimelineMilestoneContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  fundingRounds: z.array(FundingRoundContentSchema.omit({ startupId: true, startupSlug: true, startupName: true })).optional(),
  ownership: z.array(OwnershipEntryContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  leadership: z.array(LeadershipContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  products: z.array(ProductContentSchema.omit({ startupId: true, startupSlug: true, startupName: true })).optional(),
  acquisitions: z.array(AcquisitionContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  investments: z.array(InvestmentContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  competitors: z.array(CompetitorContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  news: z.array(NewsItemContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  researchPapers: z.array(ResearchPaperContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  patents: z.array(PatentContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  alumni: z.array(AlumniContentSchema.omit({ startupSlug: true, startupName: true })).optional(),
  investors: z.array(InvestorContentSchema).optional(),
  jobs: z.array(JobContentSchema.omit({ company: true })).optional(),
});

export const StartupFullEnvelopeSchema = CrawlerEnvelopeBaseSchema.extend({
  recordType: z.literal('STARTUP_FULL'),
  content: StartupFullContentSchema,
});

// ─── Main discriminated union — all recordTypes ────────────────────────────────

export const CrawlerEnvelopeSchema = z.discriminatedUnion('recordType', [
  // Existing
  NewsArticleEnvelopeSchema,
  EntityProfileEnvelopeSchema,
  JobEnvelopeSchema,
  ProductEnvelopeSchema,
  StartupEnvelopeSchema,
  FundingRoundEnvelopeSchema,
  InvestorEnvelopeSchema,
  // Company profile sub-entities
  TimelineMilestoneEnvelopeSchema,
  OwnershipEntryEnvelopeSchema,
  LeadershipEnvelopeSchema,
  AcquisitionEnvelopeSchema,
  InvestmentEnvelopeSchema,
  CompetitorEnvelopeSchema,
  NewsItemEnvelopeSchema,
  ResearchPaperEnvelopeSchema,
  PatentEnvelopeSchema,
  AlumniEnvelopeSchema,
  StartupFullEnvelopeSchema,
]);

export const fundingIngestionSchema = z.object({
  startupId: z.string().min(1),
  roundType: z.enum(['PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C', 'SERIES_D', 'IPO', 'UNKNOWN']),
  amountUsd: z.string().regex(/^\d+$/).optional(),
  announcedAt: z.string().datetime().optional(),
  participants: z.array(
    z.object({
      investorId: z.string().min(1),
      role: z.enum(['LEAD', 'PARTICIPANT']).default('PARTICIPANT'),
    })
  ).default([]),
});

// ─── Exported types ────────────────────────────────────────────────────────────

export type RegisterSourceInput = z.infer<typeof RegisterSourceSchema>;
export type UpdateSourceInput = z.infer<typeof UpdateSourceSchema>;
export type CreateRunInput = z.infer<typeof CreateRunSchema>;
export type CompleteRunInput = z.infer<typeof CompleteRunSchema>;
export type SubmitClaimsInput = z.infer<typeof SubmitClaimsSchema>;
export type CrawlerEnvelope = z.infer<typeof CrawlerEnvelopeSchema>;
export type TimelineMilestoneContent = z.infer<typeof TimelineMilestoneContentSchema>;
export type OwnershipEntryContent = z.infer<typeof OwnershipEntryContentSchema>;
export type LeadershipContent = z.infer<typeof LeadershipContentSchema>;
export type AcquisitionContent = z.infer<typeof AcquisitionContentSchema>;
export type InvestmentContent = z.infer<typeof InvestmentContentSchema>;
export type CompetitorContent = z.infer<typeof CompetitorContentSchema>;
export type NewsItemContent = z.infer<typeof NewsItemContentSchema>;
export type ResearchPaperContent = z.infer<typeof ResearchPaperContentSchema>;
export type PatentContent = z.infer<typeof PatentContentSchema>;
export type AlumniContent = z.infer<typeof AlumniContentSchema>;
export type StartupFullContent = z.infer<typeof StartupFullContentSchema>;