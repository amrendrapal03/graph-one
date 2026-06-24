import { PrismaClient } from '@prisma/client'

export class SavedJobsService {
  static async saveJob(prisma: PrismaClient, userId: string, jobId: string) {
    try {
      const savedJob = await prisma.savedJob.create({
        data: {
          userId,
          jobId
        }
      })
      return savedJob
    } catch (error: any) {
      if (error.code === 'P2002') {
        const err = new Error('ALREADY_SAVED')
        ;(err as any).code = 'ALREADY_SAVED'
        throw err
      }
      if (error.code === 'P2003') {
        const err = new Error('JOB_NOT_FOUND')
        ;(err as any).code = 'JOB_NOT_FOUND'
        throw err
      }
      throw error
    }
  }

  static async unsaveJob(prisma: PrismaClient, userId: string, jobId: string) {
    const result = await prisma.savedJob.deleteMany({
      where: {
        userId,
        jobId
      }
    })
    
    if (result.count === 0) {
      const err = new Error('NOT_FOUND')
      ;(err as any).code = 'NOT_FOUND'
      throw err
    }
  }

  static async getSavedJobIds(prisma: PrismaClient, userId: string): Promise<string[]> {
    const savedJobs = await prisma.savedJob.findMany({
      where: { userId },
      select: { jobId: true }
    })
    return savedJobs.map(sj => sj.jobId)
  }

  static async getSavedJobs(prisma: PrismaClient, userId: string) {
    return prisma.savedJob.findMany({
      where: { userId },
      include: {
        job: {
          include: {
            startup: {
              select: {
                name: true,
                slug: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }
}
