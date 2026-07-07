import { z } from 'zod'

export const startupDiscoveryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(20).default(5),
})

export type StartupDiscoveryQuery = z.infer<typeof startupDiscoveryQuerySchema>
