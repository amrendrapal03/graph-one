import { config } from 'dotenv'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// Wrangler uses .dev.vars locally; Prisma CLI reads .env by default.
config({ path: resolve(root, '.dev.vars') })
config({ path: resolve(root, '.env') })
