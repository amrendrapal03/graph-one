import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import { newsListQuerySchema } from './news.validation.js';
import { listPublishedArticles, getArticleBySlug } from './news.service.js';

type NewsEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };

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

export { newsRoutes };
