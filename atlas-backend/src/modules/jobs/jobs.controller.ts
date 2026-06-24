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
}