import { app } from './app.js'
import type { Env } from './config/db.js'

export default {
  fetch: app.fetch,
} satisfies ExportedHandler<Env>