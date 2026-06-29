import { PrismaClient, JobStatus } from '@prisma/client'

export class CategoriesService {
  static async getAll(prisma: PrismaClient, page: number, limit: number) {
    const skip = (page - 1) * limit

    const [items, total] = await Promise.all([
      prisma.category.findMany({
        skip,
        take: limit,
        orderBy: { name: 'asc' },
        include: {
          _count: {
            select: { 
              startups: true, 
              jobs: { where: { status: JobStatus.ACTIVE } } 
            }
          }
        }
      }),
      prisma.category.count(),
    ])

    return { items, total, page, limit }
  }

  static async getBySlug(prisma: PrismaClient, slug: string) {
    return prisma.category.findUnique({
      where: { slug },
      include: {
        // Market Intelligence: Top startups by funding
        startups: {
          take: 12,
          orderBy: { totalFundingUsd: 'desc' },
          select: {
            id: true,
            name: true,
            slug: true,
            logoUrl: true,
            totalFundingUsd: true,
            companyStage: true,
            employeeRange: true,
            websiteUrl: true,
          }
        },
        // Fresh Jobs specific to this category
        jobs: {
          where: { 
            status: JobStatus.ACTIVE,
            OR: [
              { expiresAt: { gt: new Date() } },
              { expiresAt: null }
            ]
          },
          take: 10,
          orderBy: { postedAt: 'desc' },
          select: {
            id: true, title: true, roleFamily: true, seniority: true,
            salaryMinUsd: true, salaryMaxUsd: true, isRemote: true,
            sourceUrl: true, postedAt: true,
            startup: { select: { name: true, logoUrl: true, slug: true } },
            location: { select: { slug: true, city: true, region: true, country: true } }
          }
        },
        _count: {
          select: { startups: true, jobs: true }
        }
      }
    })
  }
}