import type { PrismaClient } from '@prisma/client'
import type { Context } from 'hono'
import { ZodError } from 'zod'
import type { Env } from '../../config/db.js'
import {
  compareProducts,
  createProduct,
  getAllProducts,
  getFeaturedProducts,
  getProductBySlug,
  softDeleteProduct,
  updateProduct,
} from './product.service.js'
import {
  createProductSchema,
  listProductsSchema,
  updateProductSchema,
} from './product.schema.js'

type ProductContext = Context<{
  Bindings: Env
  Variables: { prisma: PrismaClient }
}>

function validationError(c: ProductContext, error: ZodError) {
  return c.json(
    {
      error: {
        code: 'VALIDATION_ERROR',
        message: 'The request contains invalid product data.',
        details: error.issues,
      },
    },
    400,
  )
}

export async function listProducts(c: ProductContext) {
  try {
    const filters = listProductsSchema.parse(c.req.query())
    const { items, total, page, limit } = await getAllProducts(c.var.prisma, filters)
    return c.json({
      success: true,
      data: items,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    if (error instanceof ZodError) return validationError(c, error)
    throw error
  }
}

export async function getProduct(c: ProductContext) {
  const slug = c.req.param('slug')
  if (!slug) {
    return c.json(
      { error: { code: 'INVALID_PRODUCT_SLUG', message: 'Product slug is required.' } },
      400,
    )
  }

  const product = await getProductBySlug(c.var.prisma, slug)
  if (!product) {
    return c.json(
      { error: { code: 'PRODUCT_NOT_FOUND', message: 'Product not found.' } },
      404,
    )
  }
  return c.json({ success: true, data: product })
}

export async function getCompare(c: ProductContext) {
  const slugA = c.req.query('a')
  const slugB = c.req.query('b')

  if (!slugA || !slugB || slugA === slugB) {
    return c.json(
      {
        error: {
          code: 'INVALID_COMPARISON',
          message: 'Provide two different product slugs using ?a= and ?b=.',
        },
      },
      400,
    )
  }

  const products = await compareProducts(c.var.prisma, slugA, slugB)
  const productA = products.find((product) => product.slug === slugA)
  const productB = products.find((product) => product.slug === slugB)

  if (!productA || !productB) {
    return c.json(
      { error: { code: 'PRODUCT_NOT_FOUND', message: 'One or both products were not found.' } },
      404,
    )
  }

  return c.json({ success: true, data: { productA, productB } })
}

export async function getFeatured(c: ProductContext) {
  const products = await getFeaturedProducts(c.var.prisma)
  return c.json({ success: true, data: products })
}

export async function createProductHandler(c: ProductContext) {
  try {
    const body = createProductSchema.parse(await c.req.json())
    const product = await createProduct(c.var.prisma, body)
    return c.json({ success: true, data: product }, 201)
  } catch (error) {
    if (error instanceof ZodError) return validationError(c, error)
    throw error
  }
}

export async function updateProductHandler(c: ProductContext) {
  const id = c.req.param('id')
  if (!id) {
    return c.json({ error: { code: 'INVALID_PRODUCT_ID', message: 'Product ID is required.' } }, 400)
  }

  try {
    const body = updateProductSchema.parse(await c.req.json())
    const product = await updateProduct(c.var.prisma, id, body)
    return c.json({ success: true, data: product })
  } catch (error) {
    if (error instanceof ZodError) return validationError(c, error)
    throw error
  }
}

export async function softDeleteHandler(c: ProductContext) {
  const id = c.req.param('id')
  if (!id) {
    return c.json({ error: { code: 'INVALID_PRODUCT_ID', message: 'Product ID is required.' } }, 400)
  }

  const product = await softDeleteProduct(c.var.prisma, id)
  return c.json({ success: true, data: { id: product.id, deleted: true } })
}
