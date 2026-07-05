import type { Context } from 'hono'
import type { Startup } from '@prisma/client'
import { getAllStartups, getStartupBySlug, updateRecruiterActivity } from './startup.service.js'
import { recordStartupPageView } from './startup-page-views.service.js'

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

/**
 * POST /api/v1/startups/:slug/view
 * Records a profile page view for discovery trendingViews rollup.
 */
export const recordStartupPageViewHandler = async (c: Context) => {
    const prisma = c.var.prisma
    const slug = c.req.param('slug')

    if (!slug) {
        return c.json({ success: false, message: 'Invalid slug provided' }, 400)
    }

    try {
        const result = await recordStartupPageView(prisma, slug)

        if (!result) {
            return c.json({ success: false, message: 'Startup not found' }, 404)
        }

        return c.json({ success: true, data: result }, 200)
    } catch (error) {
        console.error('[StartupController] Error recording page view:', error)
        return c.json({ success: false, error: 'Failed to record page view' }, 500)
    }
}

/**
 * PATCH /api/v1/startups/:startupId/recruiter-activity
 *
 * Updates the recruiter_last_active_at timestamp for a startup.
 * Requires admin or system auth (called by D7 scraper or recruiter login flow).
 *
 * Body: { "last_active_at": "2024-01-10T09:00:00Z" }  (optional — defaults to now)
 */
export const patchRecruiterActivity = async (c: Context) => {
    const prisma = c.var.prisma
    const startupId = c.req.param('startupId')

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(startupId || '')
    const isCuid = /^c[a-z0-9]{24,}$/.test(startupId || '')
    if (!startupId || (!isUuid && !isCuid)) {
        return c.json({ success: false, error: 'Invalid startupId format' }, 400)
    }

    let lastActiveAt: string | undefined
    try {
        const body = await c.req.json().catch(() => ({}))
        if (body?.last_active_at !== undefined) {
            if (typeof body.last_active_at !== 'string') {
                return c.json({ success: false, error: 'last_active_at must be an ISO-8601 string' }, 400)
            }
            lastActiveAt = body.last_active_at
        }
    } catch {
        return c.json({ success: false, error: 'Invalid JSON body' }, 400)
    }

    try {
        const updated = await updateRecruiterActivity(prisma, startupId, lastActiveAt)

        if (!updated) {
            return c.json({ success: false, error: 'Startup not found' }, 404)
        }

        return c.json({
            success: true,
            data: {
                id: updated.id,
                slug: updated.slug,
                // Called by D7 scraper when recruiter activity is detected from source
                // OR called internally when a recruiter from this company logs into GraphOne
                recruiter_last_active_at: updated.recruiterLastActiveAt
                    ? updated.recruiterLastActiveAt.toISOString()
                    : null,
            },
        }, 200)
    } catch (error) {
        if (error instanceof Error && error.message === 'Invalid last_active_at datetime string') {
            return c.json({ success: false, error: error.message }, 400)
        }
        console.error('[StartupController] Error updating recruiter activity:', error)
        return c.json({ success: false, error: 'Failed to update recruiter activity' }, 500)
    }
}

/**
 * POST /api/v1/admin/startups/compute-rankings
 * Manually triggers Trending / Fastest Growing / Emerging score computation.
 */
export const computeStartupRankingsHandler = async (c: Context) => {
    const prisma = c.var.prisma
    try {
        const { computeStartupRankings } = await import('../../jobs/compute-startup-rankings.job.js')
        const result = await computeStartupRankings(prisma)
        return c.json({ success: true, data: result }, 200)
    } catch (error) {
        console.error('[StartupController] Error computing startup rankings:', error)
        return c.json(
            { success: false, error: 'Failed to compute startup rankings', code: 'INTERNAL_SERVER_ERROR' },
            500,
        )
    }
}