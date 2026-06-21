import { z } from 'zod';

export const subscribeSchema = z.object({
  email: z.string().email().max(254),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;

export const unsubscribeBodySchema = z.object({
  email: z.string().email().max(254).optional(),
  token: z.string().min(16).max(128).optional(),
}).refine((d) => d.email || d.token, {
  message: 'Either email or token is required',
});

export type UnsubscribeBody = z.infer<typeof unsubscribeBodySchema>;

export const unsubscribeQuerySchema = z.object({
  token: z.string().min(16).max(128),
});

export type UnsubscribeQuery = z.infer<typeof unsubscribeQuerySchema>;
