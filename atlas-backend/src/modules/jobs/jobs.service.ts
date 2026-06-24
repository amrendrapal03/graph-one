import { PrismaClient, Prisma, JobStatus } from '@prisma/client'
import type { IngestedJobResponse } from './jobs.types.js'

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
            isActivelyHiring: true,
            hqLocation: {
              select: {
                city: true,
                country: true
              }
            },
            fundingRounds: {
              orderBy: { announcedAt: 'desc' },
              take: 5,
              select: {
                id: true,
                roundType: true,
                amountUsd: true,
                announcedAt: true,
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

    let totalFunding: string | null = null
    let latestRound: { amount: string | null; type: string; date: string | null } | null = null

    if (job.startup && job.startup.fundingRounds && job.startup.fundingRounds.length > 0) {
      const total = job.startup.fundingRounds.reduce(
        (sum, round) => sum + (round.amountUsd ? BigInt(round.amountUsd) : 0n),
        0n
      )
      totalFunding = total.toString()

      const firstRound = job.startup.fundingRounds[0]
      latestRound = {
        amount: firstRound.amountUsd ? firstRound.amountUsd.toString() : null,
        type: firstRound.roundType,
        date: firstRound.announcedAt ? new Date(firstRound.announcedAt).toISOString() : null,
      }
    }

    const rawStartup = job.startup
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
      totalFunding,
      latestRound
    } : null

    return {
      ...job,
      description_is_real,
      startup: startupProfile
    }
  }
}
