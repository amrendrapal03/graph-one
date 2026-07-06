import { app } from './app.js'
import { getPrisma } from './config/db.js'
import type { Env } from './config/db.js'
import { RankingCronService } from './modules/cron/ranking.service.js'
import { runStartupMetricsSnapshot } from './modules/company-profile/snapshot-job.js'

export default {
  fetch: app.fetch,
  async scheduled(event, env, ctx) {
    const prisma = getPrisma(env)

    ctx.waitUntil(
      (async () => {
        try {
          // Hourly ranking update
          if (event.cron === '0 * * * *') {
            await RankingCronService.run(prisma)
          }

          // Daily metrics snapshot (midnight UTC)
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
