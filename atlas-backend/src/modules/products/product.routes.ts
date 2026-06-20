import type { PrismaClient } from '@prisma/client'
import { Hono } from 'hono'
import type { Env } from '../../config/db.js'
import { requireAdmin } from '../auth/admin.middleware.js'
import {
  createProductHandler,
  getCompare,
  getFeatured,
  getProduct,
  listProducts,
  softDeleteHandler,
  updateProductHandler,
} from './product.controller.js'

type ProductRouterEnv = {
  Bindings: Env
  Variables: { prisma: PrismaClient }
}

export const productApp = new Hono<ProductRouterEnv>()

// Static routes must be registered before /:slug.
productApp.get('/compare', getCompare)
productApp.get('/featured', getFeatured)
productApp.get('/', listProducts)
productApp.get('/:slug', getProduct)

export const adminProductApp = new Hono<ProductRouterEnv>()

adminProductApp.use('*', requireAdmin)
adminProductApp.post('/', createProductHandler)
adminProductApp.patch('/:id', updateProductHandler)
adminProductApp.delete('/:id', softDeleteHandler)
