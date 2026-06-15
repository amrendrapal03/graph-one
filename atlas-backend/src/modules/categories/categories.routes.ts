import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import { CategoriesService } from './categories.service.js'
import type { Env } from '../../config/db.js'

// Define the router with the injected Prisma variable
export const categoriesApp = new Hono<{ 
  Bindings: Env
  Variables: { prisma: PrismaClient } 
}>()

categoriesApp.get('/', async (c) => {
  const prisma = c.var.prisma
  const categories = await CategoriesService.getAll(prisma)
  return c.json({ data: categories }, 200)
})

categoriesApp.get('/:slug', async (c) => {
  const prisma = c.var.prisma
  const slug = c.req.param('slug')
  
  const category = await CategoriesService.getBySlug(prisma, slug)
  
  if (!category) {
    return c.json({ error: 'Category not found' }, 404)
  }
  
  return c.json({ data: category }, 200)
})