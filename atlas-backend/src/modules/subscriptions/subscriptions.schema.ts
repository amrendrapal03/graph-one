import { z } from 'zod';

export const subscribeSchema = z.object({
  email: z.string().email('Invalid email format'),
  type: z.enum(['WEEKLY_DIGEST', 'INSTANT_ALERT']),
  preferences: z.record(z.any()).optional(),
});

export const unsubscribeSchema = z.object({
  email: z.string().email('Invalid email format'),
  type: z.enum(['WEEKLY_DIGEST', 'INSTANT_ALERT']),
});

export const statusQuerySchema = z.object({
  email: z.string().email('Invalid email format'),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
export type UnsubscribeInput = z.infer<typeof unsubscribeSchema>;
export type StatusQueryInput = z.infer<typeof statusQuerySchema>;
