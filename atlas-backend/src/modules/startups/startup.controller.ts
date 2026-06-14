import type { Context } from 'hono'
import type { Startup } from '@prisma/client'
import { getAllStartups, getStartupBySlug } from './startup.service.js'

const RESERVED_SLUGS = new Set(['jobs', 'news', 'funding', 'search', 'admin', 'api'])

export const getStartups = async (c: Context) => {
    // FIXED: Tapped directly into c.var to match app.ts setup
    const prisma = c.var.prisma
    const queries = c.req.query()

    const startups = await getAllStartups(prisma, {
        category: queries.category,
        location: queries.location,
        stage: queries.stage,
        funding_min: queries.funding_min,
        employee_range: queries.employee_range,
    })

    const formattedData = startups.map((startup: Startup) => ({
        ...startup,              // 1. Spread FIRST
        entityType: 'STARTUP',   // 2. Add or overwrite fields SECOND
        totalFundingUsd: startup.totalFundingUsd?.toString() ?? null,
        latestValuationUsd: startup.latestValuationUsd?.toString() ?? null,
    }))

    return c.json({
        success: true,
        count: formattedData.length,
        data: formattedData,
    })
}

export const getStartup = async (c: Context) => {
    // FIXED: Using c.var.prisma here as well
    const prisma = c.var.prisma
    const slug = c.req.param('slug')

    if (!slug) {
        return c.json({ success: false, message: 'Invalid slug provided' }, 400)
    }

    if (RESERVED_SLUGS.has(slug.toLowerCase())) {
        return c.json({ success: false, message: 'Reserved slug path' }, 400)
    }

    const startup = await getStartupBySlug(prisma, slug)

    if (!startup) {
        return c.json({ success: false, message: 'Startup not found' }, 404)
    }

    return c.json({
        success: true,
        data: {
            ...startup,            
            entityType: 'STARTUP', 
            totalFundingUsd: startup.totalFundingUsd?.toString() ?? null,
            latestValuationUsd: startup.latestValuationUsd?.toString() ?? null,
        }
    })
}