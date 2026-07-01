import { app } from './app.js'
import { getPrisma } from './config/db.js'
import type { Env } from './config/db.js'
import { withAccelerate } from '@prisma/extension-accelerate'
import { RankingCronService } from './modules/cron/ranking.service.js'
import { runStartupMetricsSnapshot } from './modules/company-profile/snapshot-job.js'

export default {
  fetch: app.fetch,
  async scheduled(_event, env, ctx) {
    const prisma = getPrisma(env)
    const acceleratedPrisma = prisma.$extends(withAccelerate())

    ctx.waitUntil(
      (async () => {
        try {
          await Promise.all([RankingCronService.run(acceleratedPrisma), runStartupMetricsSnapshot(prisma)])
        } catch (error) {
          console.error('[Cron] Background jobs failed:', error)
        } finally {
          await acceleratedPrisma.$disconnect()
        }
      })(),
    )
  },
} satisfies ExportedHandler<Env>
