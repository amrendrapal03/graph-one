import { PrismaClient, Prisma, JobStatus } from '@prisma/client'

interface JobFilters {
  keyword?: string
  role_family?: string
  location?: string
  remote?: 'true' | 'false'
  startup?: string
  salary_min?: number
  cursor?: string
  limit?: number
}

export class JobsService {
  static async searchJobs(prisma: PrismaClient, filters: JobFilters) {
    const { keyword, role_family, location, remote, startup, salary_min, limit, cursor } = filters

    // Core requirement: Only show active jobs that have not expired
    const where: Prisma.JobWhereInput = { 
      status: JobStatus.ACTIVE,
      AND: [
        {
          OR: [
            { expiresAt: { gt: new Date() } },
            { expiresAt: null }
          ]
        }
      ]
    }

    // Keyword Search (Search Bar)
    if (keyword) {
      // @ts-ignore - Safely push to AND array
      where.AND.push({
        OR: [
          { title: { contains: keyword, mode: 'insensitive' } },
          { roleFamily: { contains: keyword, mode: 'insensitive' } }
        ]
      })
    }

    // Standard Filters
    if (role_family) where.roleFamily = { equals: role_family, mode: 'insensitive' }
    if (remote === 'true') where.isRemote = true
    if (salary_min) where.salaryMinUsd = { gte: salary_min }
    if (location) where.location = { slug: location }
    if (startup) where.startup = { slug: startup }

    return prisma.job.findMany({
      where,
      
      // Strict TypeScript conditional spread for 'take'
      ...(limit !== undefined ? { take: limit } : {}),
      
      // Cursor pagination for Infinite Scroll
      ...(cursor ? { 
        skip: 1, 
        cursor: { id: cursor } 
      } : {}),

      include: {
        startup: {
          select: { name: true, logoUrl: true, slug: true, fundingStage: true }
        },
        location: {
          select: { name: true, slug: true, countryCode: true }
        },
        category: {
          select: { name: true, slug: true }
        }
      },
      orderBy: { postedAt: 'desc' }
    })
  }
}