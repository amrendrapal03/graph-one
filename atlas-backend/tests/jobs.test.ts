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

  it('computes description_is_real as true when description has content', async () => {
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
      startup: { id: 'startup-1', name: 'OpenAI' },
      location: { id: 'location-1', city: 'San Francisco' },
    }
    jobMock.findUnique.mockResolvedValue(dbJob)

    const result = await JobsService.getJobBySlug(prisma, 'senior-ml-engineer-openai')

    expect(result).toEqual({
      ...dbJob,
      description_is_real: true,
    })
  })

  it('computes description_is_real as false when description is null', async () => {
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
      startup: { id: 'startup-2', name: 'Figma' },
      location: { id: 'location-2', city: 'San Francisco' },
    }
    jobMock.findUnique.mockResolvedValue(dbJob)

    const result = await JobsService.getJobBySlug(prisma, 'product-designer-figma')

    expect(result).toEqual({
      ...dbJob,
      description_is_real: false,
    })
  })

  it('computes description_is_real as false when description is empty or whitespace', async () => {
    const dbJob = {
      id: 'uuid-3',
      title: 'Product Manager',
      slug: 'product-manager-google',
      description: '   ',
      roleFamily: 'product',
      seniority: 'senior',
      isRemote: true,
      postedAt: new Date('2024-01-15T00:00:00Z'),
      expiresAt: new Date('2024-02-15T00:00:00Z'),
      startup: { id: 'startup-3', name: 'Google' },
      location: { id: 'location-3', city: 'Mountain View' },
    }
    jobMock.findUnique.mockResolvedValue(dbJob)

    const result = await JobsService.getJobBySlug(prisma, 'product-manager-google')

    expect(result).toEqual({
      ...dbJob,
      description_is_real: false,
    })
  })
})
