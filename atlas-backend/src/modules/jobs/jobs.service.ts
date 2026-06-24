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
            status: true,
            isActivelyHiring: true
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
