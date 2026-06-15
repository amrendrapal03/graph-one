import { Hono } from 'hono'
import type { PrismaClient, FundingStage } from '@prisma/client'
import { JobsService } from './jobs.service.js'
import type { Env } from '../../config/db.js'

export const jobsApp = new Hono<{ 
  Bindings: Env
  Variables: { prisma: PrismaClient } 
}>()

jobsApp.get('/', async (c) => {
  const prisma = c.var.prisma
  
  const filters = {
    search: c.req.query('search'),
    categorySlug: c.req.query('category'),
    country: c.req.query('country'),
    fundingStage: c.req.query('fundingStage') as FundingStage | undefined,
    isRemote: c.req.query('isRemote'),
    minEmployees: c.req.query('minEmployees')
  }

  const jobs = await JobsService.searchJobs(prisma, filters)
  
  return c.json({ data: jobs }, 200)
})