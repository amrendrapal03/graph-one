import { app } from './app.js'
import { getPrisma } from './config/db.js'
import type { Env } from './config/db.js'
import { computeStartupRankings } from './jobs/compute-startup-rankings.job.js'
import { RankingCronService } from './modules/cron/ranking.service.js'
import { runStartupMetricsSnapshot } from './modules/company-profile/snapshot-job.js'

export default {
  fetch: app.fetch,
  async scheduled(
    event: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<void> {
    const prisma = getPrisma(env)

    ctx.waitUntil(
      (async () => {
        try {
          if (event.cron === '0 3 * * *') {
            await RankingCronService.run(prisma)
          }

          if (event.cron === '0 6 * * *') {
            const result = await computeStartupRankings(prisma)
            console.log('[cron] startup discovery rankings completed', result)
          }

          if (event.cron === '0 0 * * *') {
            await runStartupMetricsSnapshot(prisma)
          }
        } catch (error) {
          console.error(`[Cron][${event.cron}] Background job failed:`, error)
        } finally {
          await prisma.$disconnect()
        }
      })(),
    )
  },
} satisfies ExportedHandler<Env>