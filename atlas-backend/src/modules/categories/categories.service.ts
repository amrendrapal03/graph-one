import type { PrismaClient } from '@prisma/client'

export class CategoriesService {
  static async getAll(prisma: PrismaClient) {
    return prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { jobs: true, startups: true }
        }
      }
    })
  }

  static async getBySlug(prisma: PrismaClient, slug: string) {
    return prisma.category.findUnique({
      where: { slug },
      include: {
        jobs: {
          where: { status: 'PUBLISHED' },
          include: { startup: true },
          take: 10
        }
      }
    })
  }
}