import { Hono } from 'hono';
import { getCompanyProfileHandler } from './company-profile.controller.js';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';

export const companyProfileRoutes = new Hono<{
  Bindings: Env;
  Variables: { prisma: PrismaClient };
}>();

companyProfileRoutes.get('/:slug', getCompanyProfileHandler);
