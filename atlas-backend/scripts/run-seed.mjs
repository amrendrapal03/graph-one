import './load-dev-vars.mjs'
import { execSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const seedFile = process.argv[2]

if (!seedFile) {
  console.error('Usage: node scripts/run-seed.mjs <path-to-seed.ts>')
  process.exit(1)
}

if (!process.env.DATABASE_URL) {
  console.error(
    'DATABASE_URL is not set. Add your Neon connection string to atlas-backend/.dev.vars',
  )
  process.exit(1)
}

execSync(`npx tsx ${seedFile}`, {
  stdio: 'inherit',
  env: process.env,
  cwd: root,
  shell: true,
})
