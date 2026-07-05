import { app } from './app.js'
import type { Env } from './config/db.js'
import { getPrisma } from './config/db.js'
import { computeStartupRankings } from './jobs/compute-startup-rankings.job.js'

async function runStartupRankingsJob(env: Env): Promise<void> {
  const prisma = getPrisma(env)
  try {
    const result = await computeStartupRankings(prisma)
    console.log('[cron] startup discovery rankings completed', result)
  } catch (error) {
    console.error('[cron] startup discovery rankings failed', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

export default {
  fetch: app.fetch,
  async scheduled(
    _controller: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<void> {
    ctx.waitUntil(runStartupRankingsJob(env))
  },
} satisfies ExportedHandler<Env>
