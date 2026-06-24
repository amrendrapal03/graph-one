import type { Context } from 'hono'
import { JobsService } from './jobs.service.js'

export class JobsController {
  static async getJobs(c: Context) {
    const prisma = c.var.prisma
    
    // @ts-ignore: Bypassing Hono context type inference bug
    const filters = c.req.valid('query')
    
    try {
      const jobsResult = await JobsService.searchJobs(prisma, filters)
      
      return c.json({ 
        success: true, 
        ...jobsResult
      }, 200)

    } catch (error) {
      console.error('[JobsController] Error fetching jobs:', error)
      return c.json({ 
        success: false, 
        error: 'Failed to fetch job listings' 
      }, 500)
    }
  }

  static async getJobBySlug(c: Context) {
    const prisma = c.var.prisma
    const slug = c.req.param('slug')

    if (!slug) {
      return c.json({ success: false, message: 'Invalid slug provided' }, 400)
    }

    try {
      const job = await JobsService.getJobBySlug(prisma, slug)

      if (!job) {
        return c.json({ success: false, message: 'Job not found' }, 404)
      }

      return c.json({ success: true, data: job }, 200)
    } catch (error) {
      console.error('[JobsController] Error fetching job by slug:', error)
      return c.json({ success: false, error: 'Failed to fetch job' }, 500)
    }
  }
  static async getSimilarJobs(c: Context) {
    const prisma = c.var.prisma
    const jobId = c.req.param('jobId')

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jobId || '')
    if (!jobId || !isUuid) {
      return c.json({ error: 'jobId must be a valid UUID', code: 'INVALID_UUID' }, 400)
    }

    let limit = 4
    const limitQuery = c.req.query('limit')
    if (limitQuery !== undefined) {
      const parsedLimit = parseInt(limitQuery, 10)
      if (isNaN(parsedLimit) || parsedLimit < 1 || parsedLimit > 10) {
        return c.json({ error: 'limit must be integer between 1 and 10', code: 'INVALID_LIMIT' }, 400)
      }
      limit = parsedLimit
    }

    try {
      const similarJobs = await JobsService.getSimilarJobs(prisma, jobId, limit)

      if (similarJobs === null) {
        return c.json({ error: 'JOB_NOT_FOUND', code: 'JOB_NOT_FOUND' }, 404)
      }

      return c.json({
        similar_jobs: similarJobs,
        total: similarJobs.length
      }, 200)
    } catch (error) {
      console.error('[JobsController] Error fetching similar jobs:', error)
      return c.json({ error: 'Failed to fetch similar jobs', code: 'INTERNAL_SERVER_ERROR' }, 500)
    }
  }
  /**
   * POST /api/v1/jobs/:jobId/view
   * Increments view_count by 1. No auth required.
   */
  static async trackView(c: Context) {
    const prisma = c.var.prisma
    const jobId = c.req.param('jobId')

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jobId || '')
    if (!jobId || !isUuid) {
      return c.json({ error: 'jobId must be a valid UUID', code: 'INVALID_UUID' }, 400)
    }

    try {
      const found = await JobsService.trackJobView(prisma, jobId)
      if (!found) {
        return c.json({ error: 'Job not found', code: 'JOB_NOT_FOUND' }, 404)
      }
      return c.json({ success: true }, 200)
    } catch (error) {
      console.error('[JobsController] Error tracking view:', error)
      return c.json({ error: 'Failed to track view', code: 'INTERNAL_SERVER_ERROR' }, 500)
    }
  }

  /**
   * POST /api/v1/jobs/:jobId/apply-click
   * Increments apply_click_count by 1. No auth required.
   */
  static async trackApplyClick(c: Context) {
    const prisma = c.var.prisma
    const jobId = c.req.param('jobId')

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jobId || '')
    if (!jobId || !isUuid) {
      return c.json({ error: 'jobId must be a valid UUID', code: 'INVALID_UUID' }, 400)
    }

    try {
      const found = await JobsService.trackApplyClick(prisma, jobId)
      if (!found) {
        return c.json({ error: 'Job not found', code: 'JOB_NOT_FOUND' }, 404)
      }
      return c.json({ success: true }, 200)
    } catch (error) {
      console.error('[JobsController] Error tracking apply click:', error)
      return c.json({ error: 'Failed to track apply click', code: 'INTERNAL_SERVER_ERROR' }, 500)
    }
  }

  /**
   * POST /api/v1/admin/jobs/compute-trending
   * Manually triggers the trending-score computation. Admin auth required.
   */
  static async computeTrending(c: Context) {
    const prisma = c.var.prisma
    try {
      const result = await JobsService.triggerComputeTrending(prisma)
      return c.json({ success: true, data: result }, 200)
    } catch (error) {
      console.error('[JobsController] Error computing trending:', error)
      return c.json({ error: 'Failed to compute trending scores', code: 'INTERNAL_SERVER_ERROR' }, 500)
    }
  }
}
