import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import type { UserRecord } from '../auth/repository.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { createCommentSchema, listCommentsQuerySchema } from './comments.validation.js';
import {
  CommentsServiceError,
  createCommentForArticleSlug,
  listCommentsByArticleSlug,
} from './comments.service.js';

type CommentsEnv = {
  Bindings: Env;
  Variables: { prisma: PrismaClient; user: UserRecord };
};

const commentsRoutes = new Hono<CommentsEnv>();

commentsRoutes.get('/:slug/comments', async (c) => {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');

  const parsed = listCommentsQuerySchema.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid query parameters', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  try {
    const result = await listCommentsByArticleSlug(prisma, slug, parsed.data);
    return c.json(result);
  } catch (error) {
    if (error instanceof CommentsServiceError && error.code === 'ARTICLE_NOT_FOUND') {
      return c.json({ error: 'Article not found' }, 404);
    }
    throw error;
  }
});

commentsRoutes.post('/:slug/comments', requireAuth, async (c) => {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');
  const user = c.get('user');

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400);
  }

  const parsed = createCommentSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid request body', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  try {
    const comment = await createCommentForArticleSlug(prisma, slug, user, parsed.data);
    return c.json({ data: comment }, 201);
  } catch (error) {
    if (error instanceof CommentsServiceError) {
      if (error.code === 'ARTICLE_NOT_FOUND') {
        return c.json({ error: 'Article not found' }, 404);
      }
      if (error.code === 'PARENT_NOT_FOUND') {
        return c.json({ error: 'Parent comment not found' }, 404);
      }
      if (error.code === 'PARENT_ARTICLE_MISMATCH' || error.code === 'REPLY_DEPTH_EXCEEDED') {
        return c.json({ error: error.message }, 400);
      }
    }
    throw error;
  }
});

export { commentsRoutes };
