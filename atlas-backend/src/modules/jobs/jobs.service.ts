import { PrismaClient, Prisma, JobStatus } from '@prisma/client'
import type { IngestedJobResponse } from './jobs.types.js'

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
    const { keyword, role_family, location, remote, startup, salary_min, limit = 20, cursor } = filters

    const andFilters: Prisma.JobWhereInput[] = [
      {
        OR: [
          { expiresAt: { gt: new Date() } },
          { expiresAt: null }
        ]
      }
    ]

    if (keyword) {
      andFilters.push({
        OR: [
          { title: { contains: keyword, mode: 'insensitive' } },
          { roleFamily: { contains: keyword, mode: 'insensitive' } },
          { startup: { name: { contains: keyword, mode: 'insensitive' } } },
          {
            location: {
              OR: [
                { city: { contains: keyword, mode: 'insensitive' } },
                { region: { contains: keyword, mode: 'insensitive' } },
                { country: { contains: keyword, mode: 'insensitive' } }
              ]
            }
          },
          { category: { name: { contains: keyword, mode: 'insensitive' } } }
        ]
      })
    }

    if (role_family) {
      andFilters.push({ roleFamily: { equals: role_family, mode: 'insensitive' } })
    }

    if (remote === 'true') {
      andFilters.push({ isRemote: true })
    }

    if (salary_min !== undefined) {
      andFilters.push({ salaryMinUsd: { gte: salary_min } })
    }

    if (location) {
      andFilters.push({ location: { slug: location } })
    }

    if (startup) {
      andFilters.push({ startup: { slug: startup } })
    }

    const where: Prisma.JobWhereInput = {
      status: JobStatus.ACTIVE,
      AND: andFilters
    }

    return prisma.job.findMany({
      where,
      take: limit,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { postedAt: 'desc' },
      include: {
        startup: {
          select: {
            id: true,
            name: true,
            slug: true,
            logoUrl: true,
            websiteUrl: true,
            totalFundingUsd: true,
            companyStage: true,
            employeeRange: true,
            status: true
          }
        },
        location: {
          select: {
            id: true,
            slug: true,
            city: true,
            region: true,
            country: true
          }
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      }
    })
  }

  /**
   * Fetches a job by its slug, including startup, location, and category relations,
   * and computes description_is_real.
   * 
   * @param prisma The Prisma Client instance.
   * @param slug The job slug.
   * @returns The job object with computed description_is_real, or null if not found.
   */
  static async getJobBySlug(prisma: PrismaClient, slug: string): Promise<IngestedJobResponse | null> {
    const job = await prisma.job.findUnique({
      where: { slug },
      include: {
        startup: {
          select: {
            id: true,
            name: true,
            slug: true,
            logoUrl: true,
            websiteUrl: true,
            totalFundingUsd: true,
            companyStage: true,
            employeeRange: true,
            status: true
          }
        },
        location: {
          select: {
            id: true,
            slug: true,
            city: true,
            region: true,
            country: true
          }
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      }
    })

    if (!job) return null

    const description_is_real = !!(job.description && job.description.trim().length > 0)

    return {
      ...job,
      description_is_real
    }
  }
}
