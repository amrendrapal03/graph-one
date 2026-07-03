import { app } from './app.js'
import type { Env } from './config/db.js'
import { getPrisma } from './config/db.js'
import { runStartupMetricsSnapshot } from './modules/company-profile/snapshot-job.js'

export default {
  fetch: app.fetch,
  async scheduled(event, env, ctx) {
    const prisma = getPrisma(env);
    // run nightly snapshot
    ctx.waitUntil(runStartupMetricsSnapshot(prisma));
  },
} satisfies ExportedHandler<Env>