import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'
import { cache } from 'hono/cache'
import { CategoriesController } from './categories.controller.js'
import type { Env } from '../../config/db.js'
import type { PrismaClient } from '@prisma/client'

export const categoriesApp = new Hono<{ 
  Bindings: Env
  Variables: { prisma: PrismaClient } 
}>()

const categoryParamSchema = z.object({
  slug: z.string().min(1)
})

const categoryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

categoriesApp.get(
  '/', 
  // @ts-ignore
  zValidator('query', categoryQuerySchema), 
  CategoriesController.getAllCategories
)

categoriesApp.get(
  '/:slug', 
  cache({
    cacheName: 'atlas-category-profile',
    cacheControl: 'max-age=300', // Cache Category Market Maps for 5 minutes
  }),
  // @ts-ignore
  zValidator('param', categoryParamSchema), 
  CategoriesController.getCategoryBySlug
)