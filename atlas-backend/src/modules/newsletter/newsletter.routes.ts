import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import {
  subscribeSchema,
  unsubscribeBodySchema,
  unsubscribeQuerySchema,
} from './newsletter.validation.js';
import {
  NewsletterServiceError,
  previewUnsubscribeByToken,
  subscribe,
  unsubscribeByToken,
} from './newsletter.service.js';

type NewsletterEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };

const newsletterRoutes = new Hono<NewsletterEnv>();

newsletterRoutes.post('/subscribe', async (c) => {
  const prisma = c.var.prisma;

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400);
  }

  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid request body', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  try {
    const result = await subscribe(prisma, parsed.data);
    return c.json({ data: result }, 201);
  } catch (error) {
    if (error instanceof NewsletterServiceError && error.code === 'ALREADY_SUBSCRIBED') {
      return c.json({ error: error.message }, 409);
    }
    throw error;
  }
});

newsletterRoutes.post('/unsubscribe', async (c) => {
  const prisma = c.var.prisma;

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400);
  }

  const parsed = unsubscribeBodySchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid request body', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  try {
    const result = await unsubscribeByToken(prisma, parsed.data.token);
    return c.json({ data: { status: result.status } });
  } catch (error) {
    if (error instanceof NewsletterServiceError) {
      if (error.code === 'NOT_FOUND') {
        return c.json({ error: error.message }, 404);
      }
      if (error.code === 'ALREADY_UNSUBSCRIBED') {
        return c.json({ error: error.message }, 409);
      }
    }
    throw error;
  }
});

// GET is read-only: validates token and returns a masked preview.
// The actual state change happens via the token-protected POST above.
newsletterRoutes.get('/unsubscribe', async (c) => {
  const prisma = c.var.prisma;

  const parsed = unsubscribeQuerySchema.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid query parameters', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  try {
    const preview = await previewUnsubscribeByToken(prisma, parsed.data.token);
    return c.json({ data: preview });
  } catch (error) {
    if (error instanceof NewsletterServiceError && error.code === 'NOT_FOUND') {
      return c.json({ error: error.message }, 404);
    }
    throw error;
  }
});

export { newsletterRoutes };
