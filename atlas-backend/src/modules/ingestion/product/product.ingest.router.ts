import { Hono } from 'hono';
import { requireIngestionToken } from '../../auth/admin.middleware.js';
import { validateProductPayload } from './product.ingest.schema.js';
import { ProductIngestService } from './product.ingest.service.js';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../../config/db.js';
import { ZodError } from 'zod';
import { IngestionError } from '../ingestion.service.js';

export const productIngestRouter = new Hono<{
  Bindings: Env;
  Variables: { prisma: PrismaClient };
}>();

function formatZodPath(path: (string | number)[]): string {
  let result = '';
  for (let i = 0; i < path.length; i++) {
    const segment = path[i];
    if (typeof segment === 'number') {
      result += `[${segment}]`;
    } else {
      if (result.length > 0 && !result.endsWith('.')) {
        result += '.';
      }
      result += segment;
    }
  }
  return result;
}

productIngestRouter.post('/products', requireIngestionToken, async (c) => {
  const prisma = c.var.prisma;
  try {
    const body = await c.req.json();
    const parsedPayload = validateProductPayload(body);
    const summary = await ProductIngestService.ingestProducts(prisma, parsedPayload);
    return c.json(summary, 200);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return c.json({
        error: 'VALIDATION_FAILED',
        issues: err.issues.map((issue) => ({
          field: formatZodPath(issue.path),
          message: issue.message,
        })),
      }, 422);
    }
    if (err instanceof IngestionError) {
      return c.json({
        error: err.code,
        message: err.message,
        details: err.details,
      }, err.statusCode as any);
    }
    return c.json({
      success: false,
      error: 'INTERNAL_SERVER_ERROR',
      message: err.message || 'An unexpected error occurred during product ingestion',
    }, 500);
  }
});
