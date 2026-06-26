import { z } from 'zod'
import { ModuleError } from '../admin-review/errors.js'
import {
  VALID_FUNDING_PARTICIPANT_ROLES,
  VALID_FUNDING_ROUND_TYPES,
  VALID_INVESTOR_TYPES,
  VALID_SORT_FIELDS,
} from './investor.constants.js'

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const investorTypeSchema = z.enum(VALID_INVESTOR_TYPES)

export const createInvestorSchema = z.object({
  slug: z.string().regex(slugRegex, 'Slug must be lowercase kebab-case'),
  name: z.string().min(2).max(200),
  investorType: investorTypeSchema,
  websiteUrl: z.string().url().optional().nullable(),
  description: z.string().max(5000).optional().nullable(),
  hqLocationId: z.string().cuid().optional().nullable(),
  focusStages: z.array(z.string()).optional(),
  focusCategories: z.array(z.string()).optional(),
  dataQualityScore: z.number().min(0).max(1).optional(),
  status: z.string().optional().nullable(),
  publishedAt: z.coerce.date().optional().nullable(),
})

export const updateInvestorSchema = createInvestorSchema
  .partial()
  .omit({ slug: true })

export const listInvestorsQuerySchema = z.object({
  q: z.string().optional(),
  investorType: investorTypeSchema.optional(),
  category: z.string().optional(),
  stage: z.string().optional(),
  location: z.string().optional(),
  minQuality: z.coerce.number().min(0).max(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
  sort: z.enum(VALID_SORT_FIELDS).optional(),
})

export const portfolioQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
  isActive: z
    .enum(['true', 'false'])
    .optional()
    .transform((value): boolean | undefined =>
      value === undefined ? undefined : value === 'true',
    ),
})

export const fundingHistoryQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
  role: z.enum(VALID_FUNDING_PARTICIPANT_ROLES).optional(),
  roundType: z.string().optional(),
})

export const addPortfolioEntrySchema = z.object({
  startupId: z.string().cuid().optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  firstInvestedAt: z.coerce.date().optional().nullable(),
  isActive: z.boolean().optional(),
}).refine(
  (entry) => Boolean(entry.startupId || entry.startupSlug || entry.startupName),
  {
    message: 'Provide startupId, startupSlug, or startupName.',
    path: ['startupSlug'],
  },
)

export const addFundingParticipationSchema = z.object({
  fundingRoundId: z.string().cuid().optional(),
  startupId: z.string().cuid().optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  roundType: z.enum(VALID_FUNDING_ROUND_TYPES).optional(),
  amountUsd: z.number().nonnegative().optional(),
  announcedAt: z.coerce.date().optional(),
  role: z.enum(VALID_FUNDING_PARTICIPANT_ROLES).optional(),
}).refine(
  (entry) =>
    Boolean(entry.fundingRoundId) ||
    Boolean(entry.roundType && (entry.startupId || entry.startupSlug || entry.startupName)),
  {
    message: 'Provide fundingRoundId or startup identity with roundType.',
    path: ['fundingRoundId'],
  },
)

const investorIngestionLocationSchema = z.object({
  city: z.string().optional(),
  country: z.string().optional(),
  countryCode: z.string().optional(),
  raw: z.string().optional(),
})

export const investorIngestionPortfolioSchema = z.object({
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  firstInvestedAt: z.string().datetime().optional(),
  isActive: z.boolean().optional(),
})

export const investorIngestionFundingSchema = z.object({
  fundingRoundId: z.string().min(1).optional(),
  startupId: z.string().min(1).optional(),
  startupSlug: z.string().min(1).optional(),
  startupName: z.string().min(1).optional(),
  roundType: z.enum(VALID_FUNDING_ROUND_TYPES).optional(),
  amountUsd: z.number().nonnegative().optional(),
  announcedAt: z.string().datetime().optional(),
  role: z.enum(VALID_FUNDING_PARTICIPANT_ROLES).optional(),
})

export const investorIngestionInputSchema = z.object({
  name: z.string().min(1),
  slug: z.string().regex(slugRegex, 'Slug must be lowercase kebab-case').optional(),
  investorType: investorTypeSchema,
  websiteUrl: z.string().url().optional(),
  description: z.string().max(5000).optional(),
  hqLocationId: z.string().optional(),
  hqLocation: investorIngestionLocationSchema.optional(),
  focusStages: z.array(z.string()).optional(),
  focusCategories: z.array(z.string()).optional(),
  dataQualityScore: z.number().min(0).max(1).optional(),
  status: z.string().optional(),
  publishedAt: z.coerce.date().optional(),
  portfolioCompanies: z.array(investorIngestionPortfolioSchema).optional(),
  fundingParticipations: z.array(investorIngestionFundingSchema).optional(),
})

export type CreateInvestorInput = z.infer<typeof createInvestorSchema>
export type UpdateInvestorInput = z.infer<typeof updateInvestorSchema>
export type ListInvestorsQuery = z.output<typeof listInvestorsQuerySchema>
export type PortfolioQuery = z.output<typeof portfolioQuerySchema>
export type FundingHistoryQuery = z.output<typeof fundingHistoryQuerySchema>
export type AddPortfolioEntryInput = z.infer<typeof addPortfolioEntrySchema>
export type AddFundingParticipationInput = z.infer<typeof addFundingParticipationSchema>
export type InvestorIngestionInput = z.infer<typeof investorIngestionInputSchema>

function formatZodError(error: z.ZodError): unknown {
  return error.flatten()
}

export function parseBody<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
): T {
  const result = schema.safeParse(data)
  if (!result.success) {
    throw new ModuleError(
      400,
      'VALIDATION_ERROR',
      'Invalid request body',
      formatZodError(result.error),
    )
  }
  return result.data
}

export function parseQuery<TOutput, TInput = unknown>(
  schema: z.ZodType<TOutput, z.ZodTypeDef, TInput>,
  data: Record<string, string | undefined>,
): TOutput {
  const result = schema.safeParse(data)
  if (!result.success) {
    throw new ModuleError(
      400,
      'VALIDATION_ERROR',
      'Invalid query parameters',
      formatZodError(result.error),
    )
  }
  return result.data
}
