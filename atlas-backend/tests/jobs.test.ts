import type { PrismaClient } from '@prisma/client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { JobsService } from '../src/modules/jobs/jobs.service.js'

const jobMock = {
  findUnique: vi.fn(),
}

const prisma = { job: jobMock } as unknown as PrismaClient

describe('JobsService.getJobBySlug', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns null if job is not found', async () => {
    jobMock.findUnique.mockResolvedValue(null)

    const result = await JobsService.getJobBySlug(prisma, 'non-existent-slug')

    expect(result).toBeNull()
    expect(jobMock.findUnique).toHaveBeenCalledWith({
      where: { slug: 'non-existent-slug' },
      include: expect.any(Object),
    })
  })

  it('computes description_is_real as true and maps startup profile correctly when fully populated', async () => {
    const dbJob = {
      id: 'uuid-1',
      title: 'Senior ML Engineer',
      slug: 'senior-ml-engineer-openai',
      description: '<p>Full job description HTML here...</p>',
      roleFamily: 'engineering',
      seniority: 'senior',
      isRemote: true,
      postedAt: new Date('2024-01-15T00:00:00Z'),
      expiresAt: new Date('2024-02-15T00:00:00Z'),
      startup: {
        id: 'startup-1',
        slug: 'openai',
        name: 'OpenAI',
        logoUrl: 'https://logo.png',
        websiteUrl: 'https://openai.com',
        totalFundingUsd: 11300000000,
        companyStage: 'growth',
        employeeRange: '1000-5000',
        status: 'ACTIVE',
        description: 'OpenAI is an AI safety company building...',
        tagline: 'Building safe and beneficial AGI',
        employeeCount: 1500,
        stage: 'growth',
        isActivelyHiring: true,
        hqLocation: {
          city: 'San Francisco',
          country: 'US',
        },
        fundingRounds: [
          {
            id: 'round-1',
            roundType: 'Series C',
            amountUsd: 10000000000,
            announcedAt: new Date('2023-01-23T00:00:00.000Z'),
          },
          {
            id: 'round-2',
            roundType: 'Series B',
            amountUsd: 1300000000,
            announcedAt: new Date('2021-10-15T00:00:00.000Z'),
          }
        ],
      },
      location: { id: 'location-1', city: 'San Francisco' },
    }
    jobMock.findUnique.mockResolvedValue(dbJob)

    const result = await JobsService.getJobBySlug(prisma, 'senior-ml-engineer-openai')

    expect(result).toEqual({
      ...dbJob,
      description_is_real: true,
      startup: {
        id: 'startup-1',
        slug: 'openai',
        name: 'OpenAI',
        logo_url: 'https://logo.png',
        description: 'OpenAI is an AI safety company building...',
        tagline: 'Building safe and beneficial AGI',
        employee_range: '1000-5000',
        stage: 'growth',
        website_url: 'https://openai.com',
        total_funding_usd: 11300000000,
        hq_location: {
          name: 'San Francisco',
          country_code: 'US',
        },
        isActivelyHiring: true,
        totalFunding: '11300000000',
        latestRound: {
          amount: '10000000000',
          type: 'Series C',
          date: '2023-01-23T00:00:00.000Z',
        },
      },
    })
  })

  it('maps startup profile correctly with null fields and fallbacks', async () => {
    const dbJob = {
      id: 'uuid-2',
      title: 'Product Designer',
      slug: 'product-designer-figma',
      description: null,
      roleFamily: 'design',
      seniority: 'mid',
      isRemote: false,
      postedAt: new Date('2024-01-15T00:00:00Z'),
      expiresAt: new Date('2024-02-15T00:00:00Z'),
      startup: {
        id: 'startup-2',
        slug: 'figma',
        name: 'Figma',
        logoUrl: null,
        websiteUrl: null,
        totalFundingUsd: null,
        companyStage: null,
        employeeRange: null,
        status: 'ACTIVE',
        description: null,
        tagline: null,
        employeeCount: 150,
        stage: null,
        isActivelyHiring: false,
        hqLocation: null,
        fundingRounds: [],
      },
      location: null,
    }
    jobMock.findUnique.mockResolvedValue(dbJob)

    const result = await JobsService.getJobBySlug(prisma, 'product-designer-figma')

    expect(result).toEqual({
      ...dbJob,
      description_is_real: false,
      startup: {
        id: 'startup-2',
        slug: 'figma',
        name: 'Figma',
        logo_url: null,
        description: null,
        tagline: null,
        employee_range: '150', // Falls back to employeeCount as string
        stage: null,
        website_url: null,
        total_funding_usd: null,
        hq_location: null,
        isActivelyHiring: false,
        totalFunding: null,
        latestRound: null,
      },
    })
  })

  it('maps startup as null if job has no startup relationship', async () => {
    const dbJob = {
      id: 'uuid-3',
      title: 'Freelance Developer',
      slug: 'freelance-dev',
      description: 'Do work.',
      roleFamily: 'engineering',
      seniority: 'senior',
      isRemote: true,
      postedAt: new Date('2024-01-15T00:00:00Z'),
      expiresAt: new Date('2024-02-15T00:00:00Z'),
      startup: null,
      location: null,
    }
    jobMock.findUnique.mockResolvedValue(dbJob)

    const result = await JobsService.getJobBySlug(prisma, 'freelance-dev')

    expect(result).toEqual({
      ...dbJob,
      description_is_real: true,
      startup: null,
    })
  })
})
