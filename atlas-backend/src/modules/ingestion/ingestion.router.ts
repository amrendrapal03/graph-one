import { Hono } from 'hono';
import { requireAdmin } from '../auth/admin.middleware.js';
import {
  getSourcesHandler,
  getSourceByIdHandler,
  createSourceHandler,
  updateSourceHandler,
  getRunsHandler,
  getRunByIdHandler,
  createRunHandler,
  completeRunHandler,
  submitClaimsHandler,
  getClaimsHandler,
  getPipelineStatsHandler,
  submitCrawlerRecordHandler,
} from './ingestion.controller.js';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';

export const ingestionRoutes = new Hono<{
  Bindings: Env;
  Variables: { prisma: PrismaClient };
}>();

// Sources CRUD
ingestionRoutes.get('/sources', getSourcesHandler);
ingestionRoutes.get('/sources/:id', getSourceByIdHandler);
ingestionRoutes.post('/sources', requireAdmin, createSourceHandler);
ingestionRoutes.patch('/sources/:id', requireAdmin, updateSourceHandler);

// Ingestion Runs
ingestionRoutes.get('/runs', getRunsHandler);
ingestionRoutes.get('/runs/:id', getRunByIdHandler);
ingestionRoutes.post('/runs', requireAdmin, createRunHandler);
ingestionRoutes.patch('/runs/:id/complete', requireAdmin, completeRunHandler);

// Source Claims
ingestionRoutes.get('/claims', getClaimsHandler);
ingestionRoutes.post('/claims', requireAdmin, submitClaimsHandler);

// Pipeline Dashboard Stats
ingestionRoutes.get('/stats', getPipelineStatsHandler);

// Crawler submission entry point
ingestionRoutes.post('/submit', requireAdmin, (c) => submitCrawlerRecordHandler(c));
