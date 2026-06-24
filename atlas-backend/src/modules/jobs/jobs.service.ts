import { PrismaClient, Prisma, JobStatus } from '@prisma/client'
import type { IngestedJobResponse, SimilarJob } from './jobs.types.js'

interface JobFilters {
  keyword?: string
  role_family?: string
  seniority?: string
  location?: string
  remote?: 'true' | 'false'
  startup?: string
  salary_min?: number
  cursor?: string
  limit?: number
}

export class JobsService {
  /**
   * Helper to build where clause, optionally excluding a specific facet dimension
   * for facet count queries.
   */
  private static buildWhereInput(filters: JobFilters, exclude?: 'role_family' | 'seniority' | 'is_remote' | 'location'): Prisma.JobWhereInput {
    const { keyword, role_family, seniority, location, remote, startup, salary_min } = filters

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

    if (role_family && exclude !== 'role_family') {
      andFilters.push({ roleFamily: { equals: role_family, mode: 'insensitive' } })
    }

    if (seniority && exclude !== 'seniority') {
      andFilters.push({ seniority: { equals: seniority, mode: 'insensitive' } })
    }

    if (remote !== undefined && exclude !== 'is_remote') {
      andFilters.push({ isRemote: remote === 'true' })
    }

    if (salary_min !== undefined) {
      andFilters.push({ salaryMinUsd: { gte: salary_min } })
    }

    if (location && exclude !== 'location') {
      andFilters.push({ location: { slug: location } })
    }

    if (startup) {
      andFilters.push({ startup: { slug: startup } })
    }

    return {
      status: JobStatus.ACTIVE,
      AND: andFilters
    }
  }

  /**
   * Search jobs with pagination, facets, and total count.
   * Facet logic computes the counts per dimension by excluding the filter for that specific dimension.
   */
  static async searchJobs(prisma: PrismaClient, filters: JobFilters) {
    const { limit = 20, cursor } = filters

    const baseWhere = JobsService.buildWhereInput(filters)

    // Execute queries in parallel using Promise.all for performance
    const [
      jobs,
      totalCount,
      roleFamilyGroupBy,
      seniorityGroupBy,
      locationGroupBy,
      remoteGroupBy
    ] = await Promise.all([
      // 1. Paginated jobs
      prisma.job.findMany({
        where: baseWhere,
        take: limit,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
        orderBy: { postedAt: 'desc' },
        include: {
          startup: {
            select: { id: true, name: true, slug: true, logoUrl: true, websiteUrl: true, totalFundingUsd: true, companyStage: true, employeeRange: true, status: true, isActivelyHiring: true }
          },
          location: {
            select: { id: true, slug: true, city: true, region: true, country: true }
          },
          category: {
            select: { id: true, name: true, slug: true }
          }
        }
      }),
      // 2. Total count
      prisma.job.count({ where: baseWhere }),
      // 3. Role family facets - exclude role_family filter
      prisma.job.groupBy({
        by: ['roleFamily'],
        where: JobsService.buildWhereInput(filters, 'role_family'),
        _count: { roleFamily: true },
        orderBy: { _count: { roleFamily: 'desc' } }
      }),
      // 4. Seniority facets - exclude seniority filter
      prisma.job.groupBy({
        by: ['seniority'],
        where: JobsService.buildWhereInput(filters, 'seniority'),
        _count: { seniority: true },
        orderBy: { _count: { seniority: 'desc' } }
      }),
      // 5. Location facets - exclude location filter
      prisma.job.groupBy({
        by: ['locationId'],
        where: JobsService.buildWhereInput(filters, 'location'),
        _count: { locationId: true },
        orderBy: { _count: { locationId: 'desc' } },
        take: 10
      }),
      // 6. Remote facets - exclude remote filter
      prisma.job.groupBy({
        by: ['isRemote'],
        where: JobsService.buildWhereInput(filters, 'is_remote'),
        _count: { isRemote: true }
      })
    ])

    // Resolve location slugs and names for location facets
    const locationIds = locationGroupBy.map(g => g.locationId).filter(Boolean) as string[]
    const locations = await prisma.location.findMany({
      where: { id: { in: locationIds } },
      select: { id: true, slug: true, city: true, country: true }
    })
    const locationMap = new Map(locations.map(l => [l.id, l]))

    const facets = {
      role_families: roleFamilyGroupBy
        .filter(g => g.roleFamily)
        .map(g => ({
          value: g.roleFamily!,
          label: g.roleFamily!.charAt(0).toUpperCase() + g.roleFamily!.slice(1),
          count: g._count.roleFamily
        })),
      seniority_levels: seniorityGroupBy
        .filter(g => g.seniority)
        .map(g => ({
          value: g.seniority!,
          label: g.seniority!.charAt(0).toUpperCase() + g.seniority!.slice(1),
          count: g._count.seniority
        })),
      locations: locationGroupBy
        .filter(g => g.locationId && locationMap.has(g.locationId))
        .map(g => {
          const loc = locationMap.get(g.locationId!)!
          return {
            value: loc.slug,
            label: loc.city || loc.country,
            count: g._count.locationId
          }
        }),
      is_remote: [true, false].map(boolVal => {
        const found = remoteGroupBy.find(g => g.isRemote === boolVal)
        return {
          value: String(boolVal),
          label: boolVal ? 'Remote' : 'On-site',
          count: found ? found._count.isRemote : 0
        }
      })
    }

    const lastJob = jobs[jobs.length - 1]

    return {
      jobs,
      total_count: totalCount,
      page: 1,
      page_size: limit,
      next_cursor: jobs.length === limit && lastJob ? lastJob.id : null,
      facets
    }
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
            status: true,
            description: true,
            tagline: true,
            employeeCount: true,
            stage: true,
            topInvestors: true,
            isActivelyHiring: true,
            recruiterLastActiveAt: true,
            hqLocation: {
              select: {
                city: true,
                country: true
              }
            }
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

    const rawStartup = job.startup

    let totalFunding: string | null = null
    let latestRound: { amount: string | null; type: string; date: string | null } | null = null

    if (rawStartup) {
      const roundCount = await prisma.fundingRound.count({
        where: { startupId: rawStartup.id }
      })
      if (roundCount > 0) {
        const aggregate = await prisma.fundingRound.aggregate({
          where: { startupId: rawStartup.id },
          _sum: {
            amountUsd: true
          }
        })
        const total = aggregate._sum.amountUsd ?? 0n
        totalFunding = total.toString()
      }

      const latestRounds = await prisma.fundingRound.findMany({
        where: { startupId: rawStartup.id },
        orderBy: { announcedAt: { sort: 'desc', nulls: 'last' } },
        take: 1,
        select: {
          roundType: true,
          amountUsd: true,
          announcedAt: true,
        }
      })

      if (latestRounds.length > 0) {
        const firstRound = latestRounds[0]
        if (firstRound) {
          latestRound = {
            amount: firstRound.amountUsd ? firstRound.amountUsd.toString() : null,
            type: firstRound.roundType,
            date: firstRound.announcedAt ? new Date(firstRound.announcedAt).toISOString() : null,
          }
        }
      }
    }

    const startupProfile = rawStartup ? {
      id: rawStartup.id,
      slug: rawStartup.slug,
      name: rawStartup.name,
      logo_url: rawStartup.logoUrl ?? null,
      description: rawStartup.description ?? null,
      tagline: rawStartup.tagline ?? null,
      employee_range: rawStartup.employeeRange ?? rawStartup.employeeCount?.toString() ?? null,
      stage: (rawStartup.stage as 'early' | 'growth' | 'scale' | 'public' | null) ?? null,
      website_url: rawStartup.websiteUrl ?? null,
      total_funding_usd: rawStartup.totalFundingUsd ?? null,
      hq_location: rawStartup.hqLocation ? {
        name: rawStartup.hqLocation.city ?? '',
        country_code: rawStartup.hqLocation.country
      } : null,
      isActivelyHiring: rawStartup.isActivelyHiring ?? false,
      top_investors: Array.isArray(rawStartup.topInvestors) ? (rawStartup.topInvestors as string[]) : [],
      recruiter_last_active_at: rawStartup.recruiterLastActiveAt
        ? rawStartup.recruiterLastActiveAt.toISOString()
        : null,
      totalFunding,
      latestRound
    } : null

    // Compute recruiter_is_active in the service layer (B12).
    // The 14-day window is enforced server-side — frontend only reads the boolean.
    const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
    const recruiter_is_active = rawStartup?.recruiterLastActiveAt
      ? rawStartup.recruiterLastActiveAt >= fourteenDaysAgo
      : false

    return {
      ...job,
      description_is_real,
      recruiter_is_active,
      startup: startupProfile
    }
  }

  /**
   * Retrieves similar jobs based on same role family or same company.
   * Excludes the current job itself and only returns active, non-expired jobs.
   * Prioritizes jobs matching both criteria first, then role family, then company.
   *
   * // TODO: replace with vector embedding similarity when LLM layer is available (see Atlas roadmap)
   *
   * @param prisma The Prisma Client instance.
   * @param jobId The current job ID.
   * @param limit The maximum number of similar jobs to return.
   * @returns An array of similar jobs, or null if the current job does not exist.
   */
  static async getSimilarJobs(
    prisma: PrismaClient,
    jobId: string,
    limit: number
  ): Promise<SimilarJob[] | null> {
    // 1. Fetch the target job to get its roleFamily and startupId
    const targetJob = await prisma.job.findUnique({
      where: { id: jobId },
      select: { id: true, roleFamily: true, startupId: true }
    })

    if (!targetJob) return null

    // 2. Fetch potential similar jobs in a single query
    const now = new Date()
    const candidates = await prisma.job.findMany({
      where: {
        id: { not: jobId },
        status: JobStatus.ACTIVE,
        AND: [
          {
            OR: [
              { expiresAt: { gt: now } },
              { expiresAt: null }
            ]
          },
          {
            OR: [
              ...(targetJob.roleFamily ? [{ roleFamily: { equals: targetJob.roleFamily, mode: 'insensitive' as const } }] : []),
              ...(targetJob.startupId ? [{ startupId: targetJob.startupId }] : [])
            ]
          }
        ]
      },
      include: {
        startup: {
          select: {
            id: true,
            slug: true,
            name: true,
            logoUrl: true
          }
        },
        location: {
          select: {
            city: true,
            country: true
          }
        }
      },
      orderBy: {
        postedAt: 'desc'
      }
    })

    // 3. Classify match reasons and assign priority
    const mapped = candidates.map(j => {
      const matchesRoleFamily = targetJob.roleFamily && j.roleFamily?.toLowerCase() === targetJob.roleFamily.toLowerCase()
      const matchesCompany = targetJob.startupId && j.startupId === targetJob.startupId

      let match_reason: 'same_role_family' | 'same_company' | 'same_role_family_and_company' = 'same_role_family'
      let priority = 1

      if (matchesRoleFamily && matchesCompany) {
        match_reason = 'same_role_family_and_company'
        priority = 3
      } else if (matchesRoleFamily) {
        match_reason = 'same_role_family'
        priority = 2
      } else if (matchesCompany) {
        match_reason = 'same_company'
        priority = 1
      }

      return {
        id: j.id,
        slug: j.slug,
        title: j.title,
        role_family: j.roleFamily,
        seniority: j.seniority,
        is_remote: j.isRemote,
        posted_at: j.postedAt.toISOString(),
        startup: j.startup ? {
          id: j.startup.id,
          slug: j.startup.slug,
          name: j.startup.name,
          logo_url: j.startup.logoUrl ?? null
        } : null,
        location: j.location ? {
          name: j.location.city ?? '',
          country_code: j.location.country
        } : null,
        match_reason,
        _priority: priority,
        _postedAtTime: j.postedAt.getTime()
      }
    })

    // 4. Sort: Priority descending, then postedAt descending
    mapped.sort((a, b) => {
      if (b._priority !== a._priority) {
        return b._priority - a._priority
      }
      return b._postedAtTime - a._postedAtTime
    })

    // 5. Remove helper properties and limit results
    return mapped
      .slice(0, limit)
      .map(({ _priority, _postedAtTime, ...cleanJob }) => cleanJob)
  }

  /**
   * Increments view_count by 1 for the given job ID.
   * No auth required — call on every public job detail page load.
   *
   * @param prisma - PrismaClient instance
   * @param jobId  - The job UUID to increment
   * @returns true if updated, false if job not found
   */
  static async trackJobView(prisma: PrismaClient, jobId: string): Promise<boolean> {
    try {
      await prisma.job.update({
        where: { id: jobId },
        data: { viewCount: { increment: 1 } },
      })
      return true
    } catch {
      // PrismaClientKnownRequestError P2025 = record not found
      return false
    }
  }

  /**
   * Increments apply_click_count by 1 for the given job ID.
   * No auth required — call when user clicks "Apply" on a job.
   *
   * @param prisma - PrismaClient instance
   * @param jobId  - The job UUID to increment
   * @returns true if updated, false if job not found
   */
  static async trackApplyClick(prisma: PrismaClient, jobId: string): Promise<boolean> {
    try {
      await prisma.job.update({
        where: { id: jobId },
        data: { applyClickCount: { increment: 1 } },
      })
      return true
    } catch {
      return false
    }
  }

  /**
   * Manually triggers the trending-score computation job.
   * Intended for admin use via POST /api/v1/admin/jobs/compute-trending.
   * The same function is called by the daily cron scheduler.
   *
   * @param prisma - PrismaClient instance
   * @returns TrendingComputeResult
   */
  static async triggerComputeTrending(prisma: PrismaClient) {
    const { computeTrendingJobs } = await import('../../jobs/compute-trending.job.js')
    return computeTrendingJobs(prisma)
  }
}
