import './load-dev-vars.mjs'
import { execSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)

if (!process.env.DATABASE_URL) {
  console.error(
    'DATABASE_URL is not set. Add your Neon connection string to atlas-backend/.dev.vars',
  )
  process.exit(1)
}

execSync(`npx prisma ${args.join(' ')} --schema src/db/prisma/schema.prisma`, {
  stdio: 'inherit',
  env: process.env,
  cwd: root,
  shell: true,
})
