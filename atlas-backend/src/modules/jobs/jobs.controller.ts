import type { Context } from 'hono'
import { JobsService } from './jobs.service.js'

export class JobsController {
  static async getJobs(c: Context) {
    const prisma = c.var.prisma
    
    // @ts-ignore: Bypassing Hono context type inference bug
    const filters = c.req.valid('query')
    
    try {
      const jobs = await JobsService.searchJobs(prisma, filters)
      
      return c.json({ 
        success: true, 
        data: jobs 
      }, 200)

    } catch (error) {
      console.error('[JobsController] Error fetching jobs:', error)
      return c.json({ 
        success: false, 
        error: 'Failed to fetch job listings' 
      }, 500)
    }
  }
}