import type { Context } from 'hono'
import { startupDiscoveryQuerySchema } from './startup-discovery.schema.js'
import {
  getEmergingStartups,
  getFastestGrowingStartups,
  getTrendingStartups,
} from './startup-discovery.service.js'

function parseDiscoveryQuery(c: Context) {
  return startupDiscoveryQuerySchema.parse(c.req.query())
}

export const getTrendingStartupsHandler = async (c: Context) => {
  try {
    const query = parseDiscoveryQuery(c)
    const result = await getTrendingStartups(c.var.prisma, query)
    return c.json(result, 200)
  } catch (error) {
    console.error('[StartupDiscovery] trending error:', error)
    return c.json({ success: false, error: 'Failed to fetch trending startups' }, 500)
  }
}

export const getFastestGrowingStartupsHandler = async (c: Context) => {
  try {
    const query = parseDiscoveryQuery(c)
    const result = await getFastestGrowingStartups(c.var.prisma, query)
    return c.json(result, 200)
  } catch (error) {
    console.error('[StartupDiscovery] fastest-growing error:', error)
    return c.json({ success: false, error: 'Failed to fetch fastest-growing startups' }, 500)
  }
}

export const getEmergingStartupsHandler = async (c: Context) => {
  try {
    const query = parseDiscoveryQuery(c)
    const result = await getEmergingStartups(c.var.prisma, query)
    return c.json(result, 200)
  } catch (error) {
    console.error('[StartupDiscovery] emerging error:', error)
    return c.json({ success: false, error: 'Failed to fetch emerging startups' }, 500)
  }
}
