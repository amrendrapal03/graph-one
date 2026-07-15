import type { Context } from 'hono'
import { ModuleError } from '../admin-review/errors.js'
import { RESERVED_FOUNDER_SLUGS } from './founder.constants.js'
import {
  createFounderSchema,
  founderStartupsQuerySchema,
  listFoundersQuerySchema,
  parseBody,
  parseQuery,
  updateFounderSchema,
} from './founder.schema.js'
import {
  createFounder,
  deleteFounder,
  getFounderBySlug,
  getFounderStartups,
  ingestFounder, 
  listFounders,
  updateFounder,
} from './founder.service.js'

function requireSlug(slug: string | undefined): string {
  if (!slug) {
    throw new ModuleError(400, 'INVALID_SLUG', 'Invalid slug provided')
  }
  return slug
}

function assertValidSlug(slug: string) {
  if (RESERVED_FOUNDER_SLUGS.has(slug.toLowerCase())) {
    throw new ModuleError(400, 'RESERVED_SLUG', 'Reserved slug path')
  }
}

export const listFoundersHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const query = parseQuery(listFoundersQuerySchema, c.req.query())
  const result = await listFounders(prisma, query)

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json(result)
}

export const getFounderHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))

  assertValidSlug(slug)

  const founder = await getFounderBySlug(prisma, slug)
  if (!founder) {
    throw new ModuleError(404, 'FOUNDER_NOT_FOUND', `Founder "${slug}" not found`)
  }

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data: founder })
}

export const createFounderHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const body = parseBody(createFounderSchema, await c.req.json())
  const founder = await createFounder(prisma, body)

  return c.json({ success: true, data: founder }, 201)
}

export const updateFounderHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const body = parseBody(updateFounderSchema, await c.req.json())
  const founder = await updateFounder(prisma, slug, body)

  if (!founder) {
    throw new ModuleError(404, 'FOUNDER_NOT_FOUND', `Founder "${slug}" not found`)
  }

  return c.json({ success: true, data: founder })
}

export const deleteFounderHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const deleted = await deleteFounder(prisma, slug)
  if (!deleted) {
    throw new ModuleError(404, 'FOUNDER_NOT_FOUND', `Founder "${slug}" not found`)
  }

  return c.json({ success: true, deleted: true })
}

export const getFounderStartupsHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const query = parseQuery(founderStartupsQuerySchema, c.req.query())
  const result = await getFounderStartups(prisma, slug, query)

  if (!result) {
    throw new ModuleError(404, 'FOUNDER_NOT_FOUND', `Founder "${slug}" not found`)
  }

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json(result)
}

/**
 * Handles bulk/single ingestions from data crawlers & pipelines.
 */
export const ingestFounderHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const body = parseBody(createFounderSchema, await c.req.json())
  
  assertValidSlug(body.slug)

  const founder = await ingestFounder(prisma, body)
  return c.json({ success: true, data: founder }, 201)
}