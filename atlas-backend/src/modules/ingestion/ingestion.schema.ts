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
}).refine(
  (product) => Boolean(product.startupId || product.startupSlug || product.startupName),
  {
    message: 'Provide startupId, startupSlug, or startupName so the product owner can be resolved.',
    path: ['startupSlug'],
  },
);

// New Content Schema for Funding Round payloads
export const FundingRoundContentSchema = z.object({
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  roundType: z.enum([
  "PRE_SEED",
  "SEED",
  "SERIES_A",
  "SERIES_B",
  "SERIES_C",
  "SERIES_D",
  "SERIES_E",
  "SERIES_F",
  "GROWTH",
  "DEBT",
  "GRANT",
  "ACQUISITION",
  "IPO",
  "OTHER",
]), 
  amountUsd: z.union([z.number(), z.string().regex(/^\d+$/)]).optional(),
  announcedAt: z.string().datetime().optional(),
  investors: z.array(
    z.object({
      name: z.string().min(1),
      role: z.enum(["LEAD", "PARTICIPANT"]).default("PARTICIPANT"),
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

export const CrawlerEnvelopeSchema = z.discriminatedUnion("recordType", [
  NewsArticleEnvelopeSchema,
  EntityProfileEnvelopeSchema,
  JobEnvelopeSchema,
  ProductEnvelopeSchema,
  StartupEnvelopeSchema,
  FundingRoundEnvelopeSchema, // Integrated new literal matching route
  InvestorEnvelopeSchema,
]);

export const fundingIngestionSchema = z.object({
  startupId: z.string().min(1),
  roundType: z.enum(["PRE_SEED", "SEED", "SERIES_A", "SERIES_B", "SERIES_C", "SERIES_D", "IPO", "UNKNOWN"]),
  amountUsd: z.string().regex(/^\d+$/).optional(), 
  announcedAt: z.string().datetime().optional(),
  participants: z.array(
    z.object({
      investorId: z.string().min(1),
      role: z.enum(["LEAD", "PARTICIPANT"]).default("PARTICIPANT"),
    })
  ).default([]),
});

export type RegisterSourceInput = z.infer<typeof RegisterSourceSchema>;
export type UpdateSourceInput = z.infer<typeof UpdateSourceSchema>;
export type CreateRunInput = z.infer<typeof CreateRunSchema>;
export type CompleteRunInput = z.infer<typeof CompleteRunSchema>;
export type SubmitClaimsInput = z.infer<typeof SubmitClaimsSchema>;
export type CrawlerEnvelope = z.infer<typeof CrawlerEnvelopeSchema>;