import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import type { UserRecord } from '../auth/repository.js';
import { requireAuth } from '../auth/auth.middleware.js';
import { PrismaAuthRepository } from '../auth/prisma-repository.js';
import { AuthService } from '../auth/service.js';
import { newsListQuerySchema, newsSubmitSchema } from './news.validation.js';
import { listPublishedArticles, getArticleBySlug, upsertNewsArticle } from './news.service.js';
import { zValidator } from '@hono/zod-validator';
import {
  VotesServiceError,
  getUpvoteState,
  removeUpvote,
  upvoteArticle,
} from './news.votes.service.js';

async function tryResolveUserId(c: any): Promise<string | null> {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  try {
    const service = new AuthService(new PrismaAuthRepository(c.var.prisma));
    const user = await service.resolveUser(authHeader.slice(7));
    return user.id;
  } catch {
    return null;
  }
}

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

newsRoutes.get('/search', async (c) => {
  const prisma = c.var.prisma;
  const q = c.req.query('q') || '';

  if (q.trim().length < 2) {
    return c.json([]);
  }

  const results = await prisma.$queryRaw`
    SELECT id, title, slug, summary
    FROM news_articles
    WHERE search_vector @@ plainto_tsquery('english', ${q})
      AND status = 'PUBLISHED'
    ORDER BY ts_rank(search_vector, plainto_tsquery('english', ${q})) DESC
    LIMIT 10;
  `;

  return c.json(results);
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
  const userId = await tryResolveUserId(c);

  try {
    const state = await getUpvoteState(prisma, slug, userId);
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

newsRoutes.post('/', requireAuth, zValidator('json', newsSubmitSchema), async (c) => {
  const prisma = c.var.prisma;
  const user = c.get('user');
  const { title, canonicalUrl, summary, category, startupSlug } = c.req.valid('json');

  let domain = 'User Submission';
  try {
    domain = new URL(canonicalUrl).hostname.replace('www.', '');
  } catch (_) {}

  const relatedEntities: any[] = [];
  if (startupSlug) {
    const startup = await prisma.startup.findUnique({
      where: { slug: startupSlug },
      select: { id: true, name: true },
    });
    if (startup) {
      relatedEntities.push({
        entityType: 'STARTUP',
        entityId: startup.id,
        entityName: startup.name,
      });
    } else {
      const name = startupSlug.charAt(0).toUpperCase() + startupSlug.slice(1);
      relatedEntities.push({
        entityType: 'STARTUP',
        entityName: name,
      });
    }
  }

  const author = user.name || user.email || 'user';
  const article = await upsertNewsArticle(prisma, {
    title,
    summary: summary || '',
    canonicalUrl,
    imageUrl: undefined,
    sourceName: domain,
    sourceUrl: canonicalUrl,
    author,
    publishedAt: new Date().toISOString(),
    collectedAt: new Date().toISOString(),
    language: 'en',
    tags: category ? [category] : [],
    relevanceScore: 1.0,
    confidenceScore: 1.0,
    relatedEntities,
  });

  return c.json({ success: true, data: article }, 201);
});

export { newsRoutes };
