import type { Context } from 'hono';
import type { PrismaClient } from '@prisma/client';
import type { Env } from '../../config/db.js';
import { getCompanyProfile } from './company-profile.service.js';

type HonoContext = Context<{
  Bindings: Env;
  Variables: { prisma: PrismaClient };
}>;

export async function getCompanyProfileHandler(c: HonoContext) {
  const prisma = c.var.prisma;
  const slug = c.req.param('slug');

  if (!slug) {
    return c.json({ error: 'Company slug is required' }, 400);
  }

  const profile = await getCompanyProfile(prisma, slug);

  if (!profile) {
    return c.json({ error: 'Company not found' }, 404);
  }

  return c.json(profile, 200);
}
