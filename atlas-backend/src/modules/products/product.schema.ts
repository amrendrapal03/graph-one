import { z } from 'zod'

export const pricingModels = ['FREE', 'FREEMIUM', 'PAID', 'ENTERPRISE'] as const

export const createProductSchema = z.object({
  startupId: z.string().min(1),
  name: z.string().min(1).max(255),
  slug: z.string().min(1).max(255)
    .regex(/^[a-z0-9-]+$/, 'slug must be lowercase with hyphens only')
    .optional(),
  description: z.string().max(160).optional().nullable(),
  about: z.string().optional().nullable(),
  website: z.string().url().optional().nullable(),
  logoUrl: z.string().url().optional().nullable(),
  category: z.string().max(100).optional(),
  displayCategory: z.string().max(100).optional().nullable(),
  pricingModel: z.enum(pricingModels).optional(),
  launchDate: z.coerce.date()
    .refine(d => d <= new Date(), { message: 'launchDate must not be in the future' })
    .optional()
    .nullable(),
  screenshotUrls: z.array(z.string().url()).optional().default([]),
  features: z.array(z.string()).optional().default([]),
  useCases: z.array(z.string()).optional(),
  savesCount: z.number().int().nonnegative().optional(),
  likesCount: z.number().int().nonnegative().optional(),
  commentsCount: z.number().int().nonnegative().optional(),
  trendingRank: z.number().int().positive().optional().nullable(),
  collectionsCount: z.number().int().nonnegative().optional(),
  twitterUrl: z.string().max(500).optional().nullable(),
  linkedinUrl: z.string().max(500).optional().nullable(),
  isVerified: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(false),
  sourceId: z.string().optional(),
  sourceUrl: z.string().url().optional(),
  confidenceScore: z.number().min(0).max(1).optional(),
  rawValues: z.record(z.string(), z.unknown()).optional(),
})

export const updateProductSchema = createProductSchema.partial().omit({ startupId: true })

export const listProductsSchema = z.object({
  startupId: z.string().optional(),
  category: z.string().optional(),
  pricingModel: z.enum(pricingModels).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

export type CreateProductInput = z.infer<typeof createProductSchema>
export type UpdateProductInput = z.infer<typeof updateProductSchema>
export type ListProductsInput = z.infer<typeof listProductsSchema>
