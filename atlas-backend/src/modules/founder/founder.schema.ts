import { z } from 'zod'
import { ModuleError } from '../admin-review/errors.js'
import { VALID_SORT_FIELDS } from './founder.constants.js'

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const educationEntrySchema = z.object({
  degree: z.string().optional(),
  school: z.string().optional(),
  year: z.union([z.number(), z.string()]).optional(),
})

const careerHistoryEntrySchema = z.object({
  company: z.string().optional(),
  role: z.string().optional(),
  startYear: z.union([z.number(), z.string()]).optional(),
  endYear: z.union([z.number(), z.string()]).optional(),
})

export const createFounderSchema = z.object({
  slug: z.string().regex(slugRegex, 'Slug must be lowercase kebab-case'),
  fullName: z.string().min(2).max(200),
  bio: z.string().max(10000).optional().nullable(),
  linkedinUrl: z.string().url().optional().nullable(),
  twitterUrl: z.string().url().optional().nullable(),
  personalWebsite: z.string().url().optional().nullable(),
  currentRole: z.string().max(200).optional().nullable(),
  locationId: z.string().optional().nullable(),
  education: z.array(educationEntrySchema).optional(),
  careerHistory: z.array(careerHistoryEntrySchema).optional(),
  dataQualityScore: z.number().min(0).max(100).optional(),
  status: z.string().optional().nullable(),
  publishedAt: z.coerce.date().optional().nullable(),
})

export const updateFounderSchema = createFounderSchema
  .partial()
  .omit({ slug: true })

export const listFoundersQuerySchema = z.object({
  q: z.string().optional(),
  location: z.string().optional(),
  minQuality: z.coerce.number().min(0).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
  sort: z.enum(VALID_SORT_FIELDS).optional(),
})

export const founderStartupsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  cursor: z.string().optional(),
  isCurrent: z
    .enum(['true', 'false'])
    .optional()
    .transform((value): boolean | undefined =>
      value === undefined ? undefined : value === 'true',
    ),
})

export type CreateFounderInput = z.infer<typeof createFounderSchema>
export type UpdateFounderInput = z.infer<typeof updateFounderSchema>
export type ListFoundersQuery = z.output<typeof listFoundersQuerySchema>
export type FounderStartupsQuery = z.output<typeof founderStartupsQuerySchema>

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
