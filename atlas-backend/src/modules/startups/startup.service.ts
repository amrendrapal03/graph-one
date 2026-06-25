import { JobStatus, type PrismaClient, type Startup } from '@prisma/client'

type StartupFilters = {
  category?: string | undefined
  location?: string | undefined
  stage?: string | undefined
  funding_min?: string | undefined
  employee_range?: string | undefined
}

type PaginationParams = {
  page?: number
  limit?: number
}

export const getAllStartups = async (
  prisma: PrismaClient,
  filters: StartupFilters,
  pagination?: PaginationParams
) => {
  const where: any = {}

  if (filters.stage) where.companyStage = filters.stage
  if (filters.location) where.hqLocationId = filters.location
  if (filters.category) where.primaryCategoryId = filters.category

  if (filters.funding_min) {
    where.totalFundingUsd = {
      gte: Number(filters.funding_min),
    }
  }

  if (filters.employee_range) {
    where.employeeRange = filters.employee_range
  }

  const includeRelations = {
    hqLocation: {
      select: { id: true, city: true, country: true, region: true },
    },
    primaryCategory: { select: { id: true, name: true, slug: true } },
    categories: { select: { id: true, name: true, slug: true } },
    _count: {
      select: {
        jobs: {
          where: {
            status: JobStatus.ACTIVE,
            OR: [
              { expiresAt: null },
              { expiresAt: { gt: new Date() } }
            ]
          }
        }
      }
    }
  }

  // If pagination params are provided, return paginated results with metadata
  if (pagination?.page && pagination?.limit) {
    const skip = (pagination.page - 1) * pagination.limit

    const [data, total] = await Promise.all([
      prisma.startup.findMany({
        where,
        include: includeRelations,
        orderBy: { createdAt: 'desc' },
        skip,
        take: pagination.limit,
      }),
      prisma.startup.count({ where }),
    ])

    return {
      data,
      total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    }
  }

  // No pagination — return all records
  const data = await prisma.startup.findMany({
    where,
    include: includeRelations,
    orderBy: { createdAt: 'desc' },
  })

  return { data, total: data.length }
}

export const getStartupBySlug = async (prisma: any, slug: string) => {
  return prisma.startup.findUnique({
    where: { slug },
     include: {
    hqLocation: {
      select: { id: true, city: true, country: true, region: true }
    },
    primaryCategory: { select: { id: true, name: true, slug: true } },
     categories: { select: { id: true, name: true, slug: true } },
     _count: {
       select: {
         jobs: {
           where: {
             status: JobStatus.ACTIVE,
             OR: [
               { expiresAt: null },
               { expiresAt: { gt: new Date() } }
             ]
           }
         }
       }
     }
  },
  })
}
/**
 * Updates the recruiter_last_active_at timestamp for a startup.
 *
 * Called by D7 scraper when recruiter activity is detected from source,
 * OR called internally when a recruiter from this company logs into GraphOne.
 *
 * @param prisma      - PrismaClient instance
 * @param startupId   - The UUID of the startup to update
 * @param lastActiveAt - ISO-8601 datetime string (defaults to now if not provided)
 * @returns The updated Startup record, or null if not found
 */
export const updateRecruiterActivity = async (
  prisma: PrismaClient,
  startupId: string,
  lastActiveAt?: string,
): Promise<Startup | null> => {
  const timestamp = lastActiveAt ? new Date(lastActiveAt) : new Date()

  if (isNaN(timestamp.getTime())) {
    throw new Error('Invalid last_active_at datetime string')
  }

  try {
    return await prisma.startup.update({
      where: { id: startupId },
      data: { recruiterLastActiveAt: timestamp },
    })
  } catch {
    // Prisma P2025: record not found
    return null
  }
}
