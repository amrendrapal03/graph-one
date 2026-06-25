import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import {
  subscribeSchema,
  unsubscribeSchema,
  statusQuerySchema,
} from './subscriptions.schema.js';
import {
  subscribe,
  unsubscribe,
  getStatus,
  SubscriptionsServiceError,
} from './subscriptions.service.js';

type Variables = {
  prisma: PrismaClient;
};

const subscriptionsRouter = new Hono<{ Bindings: Env; Variables: Variables }>();

subscriptionsRouter.onError((err, c) => {
  if (err instanceof SubscriptionsServiceError) {
    const status = err.code === 'SUBSCRIPTION_NOT_FOUND' ? 404 : 400;
    return c.json({ error: err.code, message: err.message }, status);
  }
  console.error('Subscriptions error:', err);
  return c.json({ error: 'INTERNAL_ERROR', message: 'Internal server error' }, 500);
});

/**
 * POST /api/v1/subscriptions/subscribe
 */
subscriptionsRouter.post('/subscribe', zValidator('json', subscribeSchema), async (c) => {
  const prisma = c.var.prisma;
  const input = c.req.valid('json');

  const result = await subscribe(prisma, input);

  return c.json(result, result.already_subscribed || result.reactivated ? 200 : 201);
});

/**
 * POST /api/v1/subscriptions/unsubscribe
 */
subscriptionsRouter.post('/unsubscribe', zValidator('json', unsubscribeSchema), async (c) => {
  const prisma = c.var.prisma;
  const input = c.req.valid('json');

  const result = await unsubscribe(prisma, input);

  return c.json(result, 200);
});

/**
 * GET /api/v1/subscriptions/status
 */
subscriptionsRouter.get('/status', zValidator('query', statusQuerySchema), async (c) => {
  const prisma = c.var.prisma;
  const { email } = c.req.valid('query');

  const result = await getStatus(prisma, email);

  return c.json(result, 200);
});

export { subscriptionsRouter };
