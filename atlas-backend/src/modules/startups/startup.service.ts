import type { Startup } from '@prisma/client'
import type { PrismaClient } from '@prisma/client'

type StartupFilters = {
  category?: string | undefined
  location?: string | undefined
  stage?: string | undefined
  funding_min?: string | undefined
  employee_range?: string | undefined
}

export const getAllStartups = async (prisma: PrismaClient, filters: StartupFilters) => {
  const where: any = {}

  // FIXED: Changed from snake_case to camelCase properties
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

  return prisma.startup.findMany({
    where,
    include: {
    hqLocation: {
      select: { id: true, city: true, country: true, region: true }
    },
    primaryCategory: { select: { id: true, name: true, slug: true } },
    categories: { select: { id: true, name: true, slug: true } },
  },
    orderBy: {
      createdAt: 'desc',
    },
    take: 20,
  })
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
  },
  })
}