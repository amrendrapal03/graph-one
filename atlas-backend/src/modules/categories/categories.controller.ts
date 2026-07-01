import type { Context } from 'hono'
import { CategoriesService } from './categories.service.js'

export class CategoriesController {
  static async getAllCategories(c: Context) {
    const prisma = c.var.prisma
    // @ts-ignore
    const { page, limit } = c.req.valid('query')

    try {
      const { items, total } = await CategoriesService.getAll(prisma, page, limit)
      return c.json({
        success: true,
        data: items,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) },
      }, 200)
    } catch (error) {
      console.error('[CategoriesController] Error:', error)
      return c.json({ success: false, error: 'Failed to fetch categories' }, 500)
    }
  }

  static async getCategoryBySlug(c: Context) {
    const prisma = c.var.prisma
    // @ts-ignore
    const { slug } = c.req.valid('param')

    try {
      const category = await CategoriesService.getBySlug(prisma, slug)

      if (!category) {
        return c.json({ success: false, error: 'Category not found' }, 404)
      }

      return c.json({ success: true, data: category }, 200)
    } catch (error) {
      console.error(`[CategoriesController] Error:`, error)
      return c.json({ success: false, error: 'Failed to fetch category details' }, 500)
    }
  }
}