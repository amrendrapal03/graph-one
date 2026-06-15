import type { PrismaClient, FundingStage, Prisma } from '@prisma/client'

interface JobFilters {
  search?: string | undefined
  categorySlug?: string | undefined
  country?: string | undefined
  fundingStage?: FundingStage | undefined
  isRemote?: string | undefined
  minEmployees?: string | undefined
}

export class JobsService {
  static async searchJobs(prisma: PrismaClient, filters: JobFilters) {
    const { search, categorySlug, country, fundingStage, isRemote, minEmployees } = filters

    const where: Prisma.JobWhereInput = { status: 'PUBLISHED' }

    if (search) where.title = { contains: search, mode: 'insensitive' }
    if (isRemote === 'true') where.isRemote = true
    if (categorySlug) where.category = { slug: categorySlug }

    const startupFilter: Prisma.StartupWhereInput = {}
    if (country) startupFilter.country = country
    if (fundingStage) startupFilter.fundingStage = fundingStage
    if (minEmployees) startupFilter.employeeCount = { gte: parseInt(minEmployees, 10) }

    if (Object.keys(startupFilter).length > 0) {
      where.startup = startupFilter
    }

    return prisma.job.findMany({
      where,
      include: {
        startup: {
          select: { name: true, logoUrl: true, slug: true, fundingStage: true, country: true }
        },
        category: {
          select: { name: true, slug: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }
}