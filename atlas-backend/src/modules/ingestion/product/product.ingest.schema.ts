import { z } from 'zod';

export const ProductPricingModelEnum = z.enum([
  'free',
  'freemium',
  'paid',
  'open_source',
  'enterprise',
]);

export const ProductIngestItemSchema = z.object({
  name: z.string().min(2),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  description: z.string().optional().nullable(),
  startup_slug: z.string().min(1),
  primary_category_slug: z.string().min(1),
  pricing_model: ProductPricingModelEnum,
  launch_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format, must be YYYY-MM-DD").optional().nullable(),
  website_url: z.string().url().optional().nullable(),
  confidence_score: z.number().min(0).max(100),
  raw_values: z.record(z.string(), z.string()),
  source_url: z.string().url(),
});

export const ProductIngestPayloadSchema = z.object({
  source_id: z.string().uuid(),
  run_id: z.string().uuid(),
  products: z.array(ProductIngestItemSchema).min(1).max(100),
});

export type ValidatedProductPayload = z.infer<typeof ProductIngestPayloadSchema>;
export type ValidatedProductItem = z.infer<typeof ProductIngestItemSchema>;

/**
 * Validates the product ingestion payload using Zod.
 * 
 * @param payload The raw payload to validate.
 * @throws {z.ZodError} If validation fails.
 */
export function validateProductPayload(payload: unknown): ValidatedProductPayload {
  return ProductIngestPayloadSchema.parse(payload);
}

