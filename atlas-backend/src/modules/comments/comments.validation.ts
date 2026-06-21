import { z } from 'zod';

export const createCommentSchema = z.object({
  text: z.string().min(1).max(5000),
  parentId: z.string().min(1).optional(),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;

export const listCommentsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).optional(),
});

export type ListCommentsQuery = z.infer<typeof listCommentsQuerySchema>;
