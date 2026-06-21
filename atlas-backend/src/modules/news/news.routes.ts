import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import type { UserRecord } from '../auth/repository.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { newsListQuerySchema } from './news.validation.js';
import { listPublishedArticles, getArticleBySlug } from './news.service.js';
import {
  VotesServiceError,
  getUpvoteState,
  removeUpvote,
  upvoteArticle,
} from './news.votes.service.js';

type NewsEnv = {
  Bindings: Env;
  Variables: { prisma: PrismaClient; user: UserRecord };
};

const newsRoutes = new Hono<NewsEnv>();

newsRoutes.get('/', async (c) => {
  const prisma = c.var.prisma;
  const rawQuery = c.req.query();

  const parsed = newsListQuerySchema.safeParse(rawQuery);
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid query parameters', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const result = await listPublishedArticles(prisma, parsed.data);
  return c.json(result);
});

newsRoutes.get('/:slug', async (c) => {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');

  const article = await getArticleBySlug(prisma, slug);
  if (!article) {
    return c.json({ error: 'Article not found' }, 404);
  }

  return c.json({ data: article });
});

newsRoutes.get('/:slug/upvote', async (c) => {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');

  try {
    const state = await getUpvoteState(prisma, slug, null);
    return c.json({ data: state });
  } catch (error) {
    if (error instanceof VotesServiceError && error.code === 'ARTICLE_NOT_FOUND') {
      return c.json({ error: 'Article not found' }, 404);
    }
    throw error;
  }
});

newsRoutes.post('/:slug/upvote', requireAuth, async (c) => {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');
  const userId = c.get('user').id;

  try {
    const state = await upvoteArticle(prisma, slug, userId);
    return c.json({ data: state }, 201);
  } catch (error) {
    if (error instanceof VotesServiceError) {
      if (error.code === 'ARTICLE_NOT_FOUND') {
        return c.json({ error: 'Article not found' }, 404);
      }
      if (error.code === 'ALREADY_VOTED') {
        return c.json({ error: error.message }, 409);
      }
    }
    throw error;
  }
});

newsRoutes.delete('/:slug/upvote', requireAuth, async (c) => {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');
  const userId = c.get('user').id;

  try {
    const state = await removeUpvote(prisma, slug, userId);
    return c.json({ data: state });
  } catch (error) {
    if (error instanceof VotesServiceError) {
      if (error.code === 'ARTICLE_NOT_FOUND') {
        return c.json({ error: 'Article not found' }, 404);
      }
      if (error.code === 'NOT_VOTED') {
        return c.json({ error: error.message }, 404);
      }
    }
    throw error;
  }
});

export { newsRoutes };
