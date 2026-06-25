import type { Context } from 'hono'
import type { Startup } from '@prisma/client'
import { getAllStartups, getStartupBySlug } from './startup.service.js'

const RESERVED_SLUGS = new Set(['jobs', 'news', 'funding', 'search', 'admin', 'api'])

export const getStartups = async (c: Context) => {
    const prisma = c.var.prisma
    const queries = c.req.query()

    // Parse optional pagination params
    const page = queries.page ? parseInt(queries.page, 10) : undefined
    const limit = queries.limit ? parseInt(queries.limit, 10) : undefined
    const pagination = page && limit ? { page, limit } : undefined

    const result = await getAllStartups(
        prisma,
        {
            category: queries.category,
            location: queries.location,
            stage: queries.stage,
            funding_min: queries.funding_min,
            employee_range: queries.employee_range,
        },
        pagination
    )

    const formattedData = result.data.map((startup: Startup) => ({
        ...startup,
        entityType: 'STARTUP',
        totalFundingUsd: startup.totalFundingUsd?.toString() ?? null,
        latestValuationUsd: startup.latestValuationUsd?.toString() ?? null,
        open_job_count: (startup as any)._count?.jobs ?? 0,
    }))

    return c.json({
        success: true,
        count: formattedData.length,
        total: result.total,
        ...(pagination && {
            page: result.page,
            limit: result.limit,
            totalPages: result.totalPages,
        }),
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
            open_job_count: (startup as any)._count?.jobs ?? 0,
        }
    })
}