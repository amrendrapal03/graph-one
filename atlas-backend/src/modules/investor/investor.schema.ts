import { z } from 'zod'
import { ModuleError } from '../admin-review/errors.js'
import {
  VALID_FUNDING_PARTICIPANT_ROLES,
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

export type CreateInvestorInput = z.infer<typeof createInvestorSchema>
export type UpdateInvestorInput = z.infer<typeof updateInvestorSchema>
export type ListInvestorsQuery = z.output<typeof listInvestorsQuerySchema>
export type PortfolioQuery = z.output<typeof portfolioQuerySchema>
export type FundingHistoryQuery = z.output<typeof fundingHistoryQuerySchema>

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
