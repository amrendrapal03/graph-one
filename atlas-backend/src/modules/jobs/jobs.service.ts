import { PrismaClient, Prisma, JobStatus } from '@prisma/client'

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

  static async searchJobs(prisma: PrismaClient, filters: JobFilters) {
    const { limit = 20, cursor } = filters

    const baseWhere = JobsService.buildWhereInput(filters)

    const [
      jobs,
      totalCount,
      roleFamilyGroupBy,
      seniorityGroupBy,
      locationGroupBy,
      remoteGroupBy
    ] = await Promise.all([
      prisma.job.findMany({
        where: baseWhere,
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
              status: true,
              isActivelyHiring: true
            }
          },
          location: {
            select: { id: true, slug: true, city: true, region: true, country: true }
          },
          category: {
            select: { id: true, name: true, slug: true }
          }
        }
      }),
      prisma.job.count({ where: baseWhere }),
      prisma.job.groupBy({
        by: ['roleFamily'],
        where: JobsService.buildWhereInput(filters, 'role_family'),
        _count: { roleFamily: true },
        orderBy: { _count: { roleFamily: 'desc' } }
      }),
      prisma.job.groupBy({
        by: ['seniority'],
        where: JobsService.buildWhereInput(filters, 'seniority'),
        _count: { seniority: true },
        orderBy: { _count: { seniority: 'desc' } }
      }),
      prisma.job.groupBy({
        by: ['locationId'],
        where: JobsService.buildWhereInput(filters, 'location'),
        _count: { locationId: true },
        orderBy: { _count: { locationId: 'desc' } },
        take: 10
      }),
      prisma.job.groupBy({
        by: ['isRemote'],
        where: JobsService.buildWhereInput(filters, 'is_remote'),
        _count: { isRemote: true }
      })
    ])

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

  static async getJobBySlug(prisma: PrismaClient, slug: string) {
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
            isActivelyHiring: true,
            topInvestors: true,
            recruiterLastActiveAt: true,
            founderLinks: {
              where: { isCurrent: true },
              select: {
                roleTitle: true,
                founder: {
                  select: {
                    fullName: true,
                    slug: true,
                    currentRole: true,
                    linkedinUrl: true,
                    location: {
                      select: {
                        city: true,
                        country: true
                      }
                    }
                  }
                }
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

    let totalFunding: string | null = null
    let latestRound: { amount: string | null; type: string; date: string | null } | null = null

    if (job.startup) {
      const aggregate = await prisma.fundingRound.aggregate({
        where: { startupId: job.startup.id },
        _sum: { amountUsd: true }
      })
      totalFunding = aggregate._sum.amountUsd?.toString() ?? null

      const latest = await prisma.fundingRound.findFirst({
        where: { startupId: job.startup.id },
        orderBy: { announcedAt: { sort: 'desc', nulls: 'last' } },
        select: { roundType: true, amountUsd: true, announcedAt: true }
      })
      latestRound = latest ? {
        amount: latest.amountUsd?.toString() ?? null,
        type: latest.roundType,
        date: latest.announcedAt ? new Date(latest.announcedAt).toISOString() : null
      } : null
    }

    return {
      ...job,
      startup: job.startup ? {
        ...job.startup,
        totalFunding,
        latestRound
      } : null
    }
  }
}
