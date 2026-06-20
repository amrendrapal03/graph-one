import { z } from 'zod'

export const pricingModels = ['FREE', 'FREEMIUM', 'PAID', 'ENTERPRISE'] as const

export const createProductSchema = z.object({
  startupId: z.string().min(1),
  name: z.string().min(1).max(255),
  slug: z.string().min(1).max(255)
    .regex(/^[a-z0-9-]+$/, 'slug must be lowercase with hyphens only')
    .optional(),
  description: z.string().max(160).optional(),
  about: z.string().optional(),
  website: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
  category: z.string().max(100).optional(),
  pricingModel: z.enum(pricingModels).optional(),
  launchDate: z.coerce.date()
    .refine(d => d <= new Date(), { message: 'launchDate must not be in the future' })
    .optional(),
  screenshotUrls: z.array(z.string().url()).optional().default([]),
  features: z.array(z.string()).optional().default([]),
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
