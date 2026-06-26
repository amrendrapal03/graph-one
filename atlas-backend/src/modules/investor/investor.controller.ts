import type { Context } from 'hono'
import { ModuleError } from '../admin-review/errors.js'
import { RESERVED_INVESTOR_SLUGS } from './investor.constants.js'
import {
  addFundingParticipationSchema,
  addPortfolioEntrySchema,
  createInvestorSchema,
  fundingHistoryQuerySchema,
  listInvestorsQuerySchema,
  parseBody,
  parseQuery,
  portfolioQuerySchema,
  updateInvestorSchema,
} from './investor.schema.js'
import {
  addFundingParticipation,
  addPortfolioEntry,
  createInvestor,
  deleteInvestor,
  getInvestorBySlug,
  getInvestorFundingRounds,
  getInvestorPortfolio,
  listInvestors,
  updateInvestor,
} from './investor.service.js'

function requireSlug(slug: string | undefined): string {
  if (!slug) {
    throw new ModuleError(400, 'INVALID_SLUG', 'Invalid slug provided')
  }
  return slug
}

function assertValidSlug(slug: string) {
  if (RESERVED_INVESTOR_SLUGS.has(slug.toLowerCase())) {
    throw new ModuleError(400, 'RESERVED_SLUG', 'Reserved slug path')
  }
}

export const listInvestorsHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const query = parseQuery(listInvestorsQuerySchema, c.req.query())
  const result = await listInvestors(prisma, query)

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json(result)
}

export const getInvestorHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))

  assertValidSlug(slug)

  const investor = await getInvestorBySlug(prisma, slug)
  if (!investor) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${slug}" not found`)
  }

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json({ success: true, data: investor })
}

export const createInvestorHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const body = parseBody(createInvestorSchema, await c.req.json())
  const investor = await createInvestor(prisma, body)

  return c.json({ success: true, data: investor }, 201)
}

export const updateInvestorHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const body = parseBody(updateInvestorSchema, await c.req.json())
  const investor = await updateInvestor(prisma, slug, body)

  if (!investor) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${slug}" not found`)
  }

  return c.json({ success: true, data: investor })
}

export const deleteInvestorHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const deleted = await deleteInvestor(prisma, slug)
  if (!deleted) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${slug}" not found`)
  }

  return c.json({ success: true, deleted: true })
}

export const getInvestorPortfolioHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const query = parseQuery(portfolioQuerySchema, c.req.query())
  const result = await getInvestorPortfolio(prisma, slug, query)

  if (!result) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${slug}" not found`)
  }

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json(result)
}

export const getInvestorFundingRoundsHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const query = parseQuery(fundingHistoryQuerySchema, c.req.query())
  const result = await getInvestorFundingRounds(prisma, slug, query)

  if (!result) {
    throw new ModuleError(404, 'INVESTOR_NOT_FOUND', `Investor "${slug}" not found`)
  }

  c.header('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=30')
  return c.json(result)
}

export const addPortfolioEntryHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const body = parseBody(addPortfolioEntrySchema, await c.req.json())
  const entry = await addPortfolioEntry(prisma, slug, body)

  return c.json({ success: true, data: entry }, 201)
}

export const addFundingParticipationHandler = async (c: Context) => {
  const prisma = c.var.prisma
  const slug = requireSlug(c.req.param('slug'))
  assertValidSlug(slug)

  const body = parseBody(addFundingParticipationSchema, await c.req.json())
  const participation = await addFundingParticipation(prisma, slug, body)

  return c.json({ success: true, data: participation }, 201)
}
