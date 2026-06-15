import { createMiddleware } from 'hono/factory';
import type { Env } from '../../config/db.js';

/**
 * Hono middleware to enforce administrative authentication.
 * Checks the Authorization header against the configured ADMIN_TOKEN.
 * Fails safely if the environment is missing the ADMIN_TOKEN.
 */
export const requireAdmin = createMiddleware<{
  Bindings: Env;
}>(async (c, next) => {
  const adminToken = c.env.ADMIN_TOKEN;

  if (!adminToken) {
    console.error('ADMIN_TOKEN is not configured in the environment variables');
    return c.json({
      error: 'INTERNAL_SERVER_ERROR',
      message: 'Authorization is misconfigured on the server',
    }, 500);
  }

  const authHeader = c.req.header('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({
      error: 'UNAUTHORIZED',
      message: 'Missing or invalid authentication token',
    }, 401);
  }

  const token = authHeader.substring(7).trim();
  if (token !== adminToken) {
    return c.json({
      error: 'FORBIDDEN',
      message: 'Invalid administrative privileges',
    }, 403);
  }

  await next();
});

/**
 * Hono middleware to enforce crawler submission authentication.
 * Checks the Authorization header against the configured INGESTION_TOKEN.
 * Fails safely if the environment is missing the INGESTION_TOKEN.
 */
export const requireIngestionToken = createMiddleware<{
  Bindings: Env;
}>(async (c, next) => {
  const ingestionToken = c.env.INGESTION_TOKEN;

  if (!ingestionToken) {
    console.error('INGESTION_TOKEN is not configured in the environment variables');
    return c.json({
      error: 'INTERNAL_SERVER_ERROR',
      message: 'Authorization is misconfigured on the server',
    }, 500);
  }

  const authHeader = c.req.header('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({
      error: 'UNAUTHORIZED',
      message: 'Missing or invalid authentication token',
    }, 401);
  }

  const token = authHeader.substring(7).trim();
  if (token !== ingestionToken) {
    return c.json({
      error: 'FORBIDDEN',
      message: 'Invalid ingestion privileges',
    }, 403);
  }

  await next();
});

