import { z } from 'zod';

export const createCommentSchema = z.object({
  text: z.string().min(1).max(5000),
  parentId: z.string().min(1).optional(),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;

export const listCommentsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type ListCommentsQuery = z.infer<typeof listCommentsQuerySchema>;
