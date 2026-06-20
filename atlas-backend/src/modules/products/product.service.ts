import type { Prisma, PrismaClient } from '@prisma/client'
import { ModuleError } from '../admin-review/errors.js'
import type {
  CreateProductInput,
  ListProductsInput,
  UpdateProductInput,
} from './product.schema.js'

const startupSelect = {
  id: true,
  name: true,
  slug: true,
  logoUrl: true,
}

export type ProductIngestionInput = Omit<
  CreateProductInput,
  'startupId' | 'isFeatured' | 'isVerified'
> & {
  startupId: string
}

export function generateProductSlug(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

  if (!slug) {
    throw new ModuleError(400, 'INVALID_PRODUCT_SLUG', 'Product name cannot produce a valid slug.')
  }

  return slug
}

export async function getAllProducts(prisma: PrismaClient, filters: ListProductsInput) {
  const { startupId, category, pricingModel, page, limit } = filters
  const where: Prisma.ProductWhereInput = { deletedAt: null }

  if (startupId) where.startupId = startupId
  if (category) where.category = category
  if (pricingModel) where.pricingModel = pricingModel

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { startup: { select: startupSelect } },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ])

  return { items, total, page, limit }
}

export async function getProductBySlug(prisma: PrismaClient, slug: string) {
  return prisma.product.findFirst({
    where: { slug, deletedAt: null },
    include: {
      startup: { select: startupSelect },
      alternativesFrom: {
        include: { productTo: { include: { startup: { select: startupSelect } } } },
      },
      alternativesTo: {
        include: { productFrom: { include: { startup: { select: startupSelect } } } },
      },
    },
  })
}

export async function getFeaturedProducts(prisma: PrismaClient) {
  return prisma.product.findMany({
    where: { isFeatured: true, deletedAt: null },
    include: { startup: { select: startupSelect } },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })
}

export async function compareProducts(prisma: PrismaClient, slugA: string, slugB: string) {
  return prisma.product.findMany({
    where: { slug: { in: [slugA, slugB] }, deletedAt: null },
    include: { startup: { select: startupSelect } },
  })
}

async function assertStartupExists(prisma: PrismaClient, startupId: string) {
  const startup = await prisma.startup.findUnique({
    where: { id: startupId },
    select: { id: true },
  })

  if (!startup) {
    throw new ModuleError(422, 'STARTUP_NOT_FOUND', 'The referenced startup does not exist.')
  }
}

function createData(data: CreateProductInput, slug: string): Prisma.ProductUncheckedCreateInput {
  return {
    startupId: data.startupId,
    name: data.name,
    slug,
    screenshotUrls: data.screenshotUrls,
    features: data.features,
    isVerified: data.isVerified,
    isFeatured: data.isFeatured,
    ...(data.description === undefined ? {} : { description: data.description }),
    ...(data.about === undefined ? {} : { about: data.about }),
    ...(data.website === undefined ? {} : { website: data.website }),
    ...(data.logoUrl === undefined ? {} : { logoUrl: data.logoUrl }),
    ...(data.category === undefined ? {} : { category: data.category }),
    ...(data.pricingModel === undefined ? {} : { pricingModel: data.pricingModel }),
    ...(data.launchDate === undefined ? {} : { launchDate: data.launchDate }),
    ...(data.sourceId === undefined ? {} : { sourceId: data.sourceId }),
    ...(data.sourceUrl === undefined ? {} : { sourceUrl: data.sourceUrl }),
    ...(data.confidenceScore === undefined ? {} : { confidenceScore: data.confidenceScore }),
    ...(data.rawValues === undefined ? {} : { rawValues: data.rawValues as Prisma.InputJsonValue }),
  }
}

export async function createProduct(prisma: PrismaClient, data: CreateProductInput) {
  const slug = data.slug ?? generateProductSlug(data.name)

  await assertStartupExists(prisma, data.startupId)

  const existing = await prisma.product.findUnique({ where: { slug } })
  if (existing) {
    throw new ModuleError(409, 'DUPLICATE_PRODUCT_SLUG', 'A product with this slug already exists.')
  }

  return prisma.product.create({
    data: createData(data, slug),
    include: { startup: { select: startupSelect } },
  })
}

export async function updateProduct(prisma: PrismaClient, id: string, data: UpdateProductInput) {
  const existing = await prisma.product.findUnique({ where: { id } })
  if (!existing || existing.deletedAt) {
    throw new ModuleError(404, 'PRODUCT_NOT_FOUND', 'Product not found.')
  }

  if (data.slug && data.slug !== existing.slug) {
    const duplicate = await prisma.product.findUnique({ where: { slug: data.slug } })
    if (duplicate) {
      throw new ModuleError(409, 'DUPLICATE_PRODUCT_SLUG', 'A product with this slug already exists.')
    }
  }

  const updateData: Prisma.ProductUncheckedUpdateInput = {}
  if (data.name !== undefined) updateData.name = data.name
  if (data.slug !== undefined) updateData.slug = data.slug
  if (data.description !== undefined) updateData.description = data.description
  if (data.about !== undefined) updateData.about = data.about
  if (data.website !== undefined) updateData.website = data.website
  if (data.logoUrl !== undefined) updateData.logoUrl = data.logoUrl
  if (data.category !== undefined) updateData.category = data.category
  if (data.pricingModel !== undefined) updateData.pricingModel = data.pricingModel
  if (data.launchDate !== undefined) updateData.launchDate = data.launchDate
  if (data.screenshotUrls !== undefined) updateData.screenshotUrls = data.screenshotUrls
  if (data.features !== undefined) updateData.features = data.features
  if (data.isVerified !== undefined) updateData.isVerified = data.isVerified
  if (data.isFeatured !== undefined) updateData.isFeatured = data.isFeatured
  if (data.sourceId !== undefined) updateData.sourceId = data.sourceId
  if (data.sourceUrl !== undefined) updateData.sourceUrl = data.sourceUrl
  if (data.confidenceScore !== undefined) updateData.confidenceScore = data.confidenceScore
  if (data.rawValues !== undefined) {
    updateData.rawValues = data.rawValues as Prisma.InputJsonValue
  }

  return prisma.product.update({
    where: { id },
    data: updateData,
    include: { startup: { select: startupSelect } },
  })
}

export async function softDeleteProduct(prisma: PrismaClient, id: string) {
  const existing = await prisma.product.findUnique({ where: { id } })
  if (!existing || existing.deletedAt) {
    throw new ModuleError(404, 'PRODUCT_NOT_FOUND', 'Product not found.')
  }

  return prisma.product.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      isVerified: false,
      isFeatured: false,
    },
  })
}

export async function upsertProductFromIngestion(
  prisma: PrismaClient,
  input: ProductIngestionInput,
) {
  const slug = input.slug ?? generateProductSlug(input.name)
  await assertStartupExists(prisma, input.startupId)

  const existing = await prisma.product.findUnique({ where: { slug } })
  if (!existing) {
    const created = await createProduct(prisma, {
      ...input,
      slug,
      isVerified: false,
      isFeatured: false,
    })
    return { product: created, action: 'created' as const }
  }

  const updated = await prisma.product.update({
    where: { id: existing.id },
    data: {
      startupId: input.startupId,
      name: input.name,
      deletedAt: null,
      ...(input.description === undefined ? {} : { description: input.description }),
      ...(input.about === undefined ? {} : { about: input.about }),
      ...(input.website === undefined ? {} : { website: input.website }),
      ...(input.logoUrl === undefined ? {} : { logoUrl: input.logoUrl }),
      ...(input.category === undefined ? {} : { category: input.category }),
      ...(input.pricingModel === undefined ? {} : { pricingModel: input.pricingModel }),
      ...(input.launchDate === undefined ? {} : { launchDate: input.launchDate }),
      ...(input.screenshotUrls === undefined ? {} : { screenshotUrls: input.screenshotUrls }),
      ...(input.features === undefined ? {} : { features: input.features }),
      ...(input.sourceId === undefined ? {} : { sourceId: input.sourceId }),
      ...(input.sourceUrl === undefined ? {} : { sourceUrl: input.sourceUrl }),
      ...(input.confidenceScore === undefined
        ? {}
        : { confidenceScore: input.confidenceScore }),
      ...(input.rawValues === undefined
        ? {}
        : { rawValues: input.rawValues as Prisma.InputJsonValue }),
    },
    include: { startup: { select: startupSelect } },
  })

  return { product: updated, action: 'updated' as const }
}
