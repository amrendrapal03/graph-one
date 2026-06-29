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
  websiteUrl: true,
  foundedYear: true,
  status: true,
  hqLocation: {
    select: {
      country: true,
    },
  },
}

type ProductRecord = {
  id: string
  slug: string
  name: string
  startup?: Record<string, any> | null
  website?: string | null
  logoUrl?: string | null
  category?: string | null
  displayCategory?: string | null
  description?: string | null
  about?: string | null
  launchDate?: Date | string | null
  features?: string[]
  useCases?: string[]
  savesCount?: number
  likesCount?: number
  commentsCount?: number
  trendingRank?: number | null
  collectionsCount?: number
  twitterUrl?: string | null
  linkedinUrl?: string | null
  rawValues?: unknown
  alternativesFrom?: Array<{ productTo?: ProductRecord | null }>
  alternativesTo?: Array<{ productFrom?: ProductRecord | null }>
} & Record<string, any>

function getDomain(url?: string | null): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    return parsed.hostname.replace(/^www\./, '')
  } catch {
    return url
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\/.*$/, '') || null
  }
}

function getFaviconUrl(website?: string | null): string | null {
  const domain = getDomain(website)
  return domain ? `https://www.google.com/s2/favicons?sz=128&domain=${domain}` : null
}

function normalizeLaunchDate(launchDate?: Date | string | null): Date | string | null {
  if (!launchDate) return null

  const date = launchDate instanceof Date ? launchDate : new Date(launchDate)
  if (Number.isNaN(date.getTime())) return null
  if (date.getUTCFullYear() === 1970 && date.getUTCMonth() === 0 && date.getUTCDate() === 1) {
    return null
  }

  return launchDate
}

function uniqueStrings(values: Array<string | null | undefined>): string[] {
  return Array.from(
    new Set(
      values
        .map((value) => value?.trim())
        .filter((value): value is string => Boolean(value)),
    ),
  )
}

export function normalizeProductCategory(category?: string | null): string {
  const value = category?.toLowerCase() ?? ''

  if (/(code|coding|developer|programming|ide|devtool|dev tool)/.test(value)) return 'Code'
  if (/(chat|chatbot|assistant|conversation|conversational|support)/.test(value)) return 'Chat'
  if (/(image|photo|art|design|graphic|visual)/.test(value)) return 'Image'
  if (/(video|film|avatar|editing|clip)/.test(value)) return 'Video'
  if (/(voice|audio|speech|music|sound)/.test(value)) return 'Voice'
  if (/(search|research|knowledge|answer)/.test(value)) return 'Search'
  if (/(agent|automation|workflow|task)/.test(value)) return 'Agents'
  if (/(write|writing|productivity|docs|document|email|excel|spreadsheet|data)/.test(value)) {
    return 'Productivity'
  }

  return category?.trim() || 'AI Tool'
}

function getRawString(rawValues: unknown, keys: string[]): string | null {
  if (!rawValues || typeof rawValues !== 'object' || Array.isArray(rawValues)) return null

  const record = rawValues as Record<string, unknown>
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }

  return null
}

function getRawStringArray(rawValues: unknown, keys: string[]): string[] {
  if (!rawValues || typeof rawValues !== 'object' || Array.isArray(rawValues)) return []

  const record = rawValues as Record<string, unknown>
  for (const key of keys) {
    const value = record[key]
    if (Array.isArray(value)) {
      return value.filter((item): item is string => typeof item === 'string' && Boolean(item.trim()))
    }
    if (typeof value === 'string' && value.trim()) {
      return value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    }
  }

  return []
}

function mapAlternative(product: ProductRecord) {
  const domain = getDomain(product.website)
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    maker: product.startup?.name ?? null,
    domain,
    website: product.website ?? null,
    logoUrl: product.logoUrl ?? getFaviconUrl(product.website),
  }
}

function isProductRecord(product: ProductRecord | null | undefined): product is ProductRecord {
  return Boolean(product)
}

function formatCount(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return String(value)
}

export function formatProductForResponse(product: ProductRecord) {
  const startup = product.startup ?? null
  const controlledCategory = product.displayCategory?.trim() || normalizeProductCategory(product.category)
  const categories = uniqueStrings([controlledCategory, product.category])
  const launchDate = normalizeLaunchDate(product.launchDate)
  const domain = getDomain(product.website)
  const rawUseCases = getRawStringArray(product.rawValues, ['useCases', 'use_cases', 'use_cases_list'])
  const useCases = product.useCases?.length ? product.useCases : rawUseCases
  const alternatives = [
    ...(product.alternativesFrom ?? []).map(
      (relation: { productTo?: ProductRecord | null }) => relation.productTo,
    ),
    ...(product.alternativesTo ?? []).map(
      (relation: { productFrom?: ProductRecord | null }) => relation.productFrom,
    ),
  ]
    .filter(isProductRecord)
    .map(mapAlternative)

  const savesCount = product.savesCount ?? 0
  const likesCount = product.likesCount ?? 0
  const commentsCount = product.commentsCount ?? 0
  const collectionsCount = product.collectionsCount ?? 0

  return {
    ...product,
    startup,
    launchDate,
    logoUrl: product.logoUrl ?? getFaviconUrl(product.website),
    domain,
    categoryRaw: product.category ?? null,
    category: controlledCategory,
    displayCategory: controlledCategory,
    categories,
    tagline: product.description ?? product.about ?? null,
    company: startup?.name ?? product.name,
    foundedYear: startup?.foundedYear ?? null,
    founded: startup?.foundedYear ? String(startup.foundedYear) : null,
    country: startup?.hqLocation?.country ?? null,
    status: startup?.status ?? 'Active',
    twitterUrl: product.twitterUrl ?? getRawString(product.rawValues, ['twitterUrl', 'twitter_url', 'xUrl', 'x_url']),
    linkedinUrl: product.linkedinUrl ?? getRawString(product.rawValues, ['linkedinUrl', 'linkedin_url']),
    twitter: product.twitterUrl ?? getRawString(product.rawValues, ['twitter', 'twitterUrl', 'twitter_url', 'xUrl', 'x_url']),
    linkedin: product.linkedinUrl ?? getRawString(product.rawValues, ['linkedin', 'linkedinUrl', 'linkedin_url']),
    useCases: useCases.length > 0 ? useCases : product.features ?? [],
    alternatives,
    savesCount,
    likesCount,
    commentsCount,
    collectionsCount,
    trendingRank: product.trendingRank ?? null,
    saves: formatCount(savesCount),
    likes: formatCount(likesCount),
    comments: String(commentsCount),
    collections: collectionsCount,
    trending: product.trendingRank ? `#${product.trendingRank}` : null,
  }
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

  return { items: items.map(formatProductForResponse), total, page, limit }
}

export async function getProductBySlug(prisma: PrismaClient, slug: string) {
  const product = await prisma.product.findFirst({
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

  return product ? formatProductForResponse(product) : null
}

export async function getFeaturedProducts(prisma: PrismaClient) {
  const products = await prisma.product.findMany({
    where: { isFeatured: true, deletedAt: null },
    include: { startup: { select: startupSelect } },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })

  return products.map(formatProductForResponse)
}

export async function compareProducts(prisma: PrismaClient, slugA: string, slugB: string) {
  const products = await prisma.product.findMany({
    where: { slug: { in: [slugA, slugB] }, deletedAt: null },
    include: { startup: { select: startupSelect } },
  })

  return products.map(formatProductForResponse)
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
    ...(data.displayCategory === undefined ? {} : { displayCategory: data.displayCategory }),
    ...(data.pricingModel === undefined ? {} : { pricingModel: data.pricingModel }),
    ...(data.launchDate === undefined ? {} : { launchDate: data.launchDate }),
    ...(data.sourceId === undefined ? {} : { sourceId: data.sourceId }),
    ...(data.sourceUrl === undefined ? {} : { sourceUrl: data.sourceUrl }),
    ...(data.confidenceScore === undefined ? {} : { confidenceScore: data.confidenceScore }),
    ...(data.useCases === undefined ? {} : { useCases: data.useCases }),
    ...(data.savesCount === undefined ? {} : { savesCount: data.savesCount }),
    ...(data.likesCount === undefined ? {} : { likesCount: data.likesCount }),
    ...(data.commentsCount === undefined ? {} : { commentsCount: data.commentsCount }),
    ...(data.trendingRank === undefined ? {} : { trendingRank: data.trendingRank }),
    ...(data.collectionsCount === undefined ? {} : { collectionsCount: data.collectionsCount }),
    ...(data.twitterUrl === undefined ? {} : { twitterUrl: data.twitterUrl }),
    ...(data.linkedinUrl === undefined ? {} : { linkedinUrl: data.linkedinUrl }),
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

  const product = await prisma.product.create({
    data: createData(data, slug),
    include: { startup: { select: startupSelect } },
  })

  return formatProductForResponse(product)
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
  if (data.displayCategory !== undefined) updateData.displayCategory = data.displayCategory
  if (data.pricingModel !== undefined) updateData.pricingModel = data.pricingModel
  if (data.launchDate !== undefined) updateData.launchDate = data.launchDate
  if (data.screenshotUrls !== undefined) updateData.screenshotUrls = data.screenshotUrls
  if (data.features !== undefined) updateData.features = data.features
  if (data.useCases !== undefined) updateData.useCases = data.useCases
  if (data.savesCount !== undefined) updateData.savesCount = data.savesCount
  if (data.likesCount !== undefined) updateData.likesCount = data.likesCount
  if (data.commentsCount !== undefined) updateData.commentsCount = data.commentsCount
  if (data.trendingRank !== undefined) updateData.trendingRank = data.trendingRank
  if (data.collectionsCount !== undefined) updateData.collectionsCount = data.collectionsCount
  if (data.twitterUrl !== undefined) updateData.twitterUrl = data.twitterUrl
  if (data.linkedinUrl !== undefined) updateData.linkedinUrl = data.linkedinUrl
  if (data.isVerified !== undefined) updateData.isVerified = data.isVerified
  if (data.isFeatured !== undefined) updateData.isFeatured = data.isFeatured
  if (data.sourceId !== undefined) updateData.sourceId = data.sourceId
  if (data.sourceUrl !== undefined) updateData.sourceUrl = data.sourceUrl
  if (data.confidenceScore !== undefined) updateData.confidenceScore = data.confidenceScore
  if (data.rawValues !== undefined) {
    updateData.rawValues = data.rawValues as Prisma.InputJsonValue
  }

  const product = await prisma.product.update({
    where: { id },
    data: updateData,
    include: { startup: { select: startupSelect } },
  })

  return formatProductForResponse(product)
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
      ...(input.displayCategory === undefined ? {} : { displayCategory: input.displayCategory }),
      ...(input.pricingModel === undefined ? {} : { pricingModel: input.pricingModel }),
      ...(input.launchDate === undefined ? {} : { launchDate: input.launchDate }),
      ...(input.screenshotUrls === undefined ? {} : { screenshotUrls: input.screenshotUrls }),
      ...(input.features === undefined ? {} : { features: input.features }),
      ...(input.useCases === undefined ? {} : { useCases: input.useCases }),
      ...(input.savesCount === undefined ? {} : { savesCount: input.savesCount }),
      ...(input.likesCount === undefined ? {} : { likesCount: input.likesCount }),
      ...(input.commentsCount === undefined ? {} : { commentsCount: input.commentsCount }),
      ...(input.trendingRank === undefined ? {} : { trendingRank: input.trendingRank }),
      ...(input.collectionsCount === undefined ? {} : { collectionsCount: input.collectionsCount }),
      ...(input.twitterUrl === undefined ? {} : { twitterUrl: input.twitterUrl }),
      ...(input.linkedinUrl === undefined ? {} : { linkedinUrl: input.linkedinUrl }),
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

  return { product: formatProductForResponse(updated), action: 'updated' as const }
}
