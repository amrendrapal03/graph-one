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

    const rawStartup = job.startup
    
    let totalFunding: string | null = null
    let latestRound: { amount: string | null; type: string; date: string | null } | null = null

    if (rawStartup && rawStartup.fundingRounds && rawStartup.fundingRounds.length > 0) {
      const total = rawStartup.fundingRounds.reduce(
        (sum, round) => sum + (round.amountUsd ? BigInt(round.amountUsd) : 0n),
        0n
      )
      totalFunding = total.toString()

      const firstRound = rawStartup.fundingRounds[0]
      if (firstRound) {
        latestRound = {
          amount: firstRound.amountUsd ? firstRound.amountUsd.toString() : null,
          type: firstRound.roundType,
          date: firstRound.announcedAt ? new Date(firstRound.announcedAt).toISOString() : null,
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
      isActivelyHiring: rawStartup.isActivelyHiring,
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
