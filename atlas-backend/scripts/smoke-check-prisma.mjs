import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  try {
    const count = await prisma.rankSnapshot.count()
    console.info('[Smoke] rank_snapshots count:', count)

    // Check for our index in pg_indexes
    const indexes = await prisma.$queryRaw`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'rank_snapshots'
        AND indexname = 'rank_snapshots_entity_type_rank_idx'
    `

    console.info('[Smoke] Found index rows:', Array.isArray(indexes) ? indexes.length : 0)
    if (Array.isArray(indexes) && indexes.length > 0) {
      console.info('[Smoke] Index exists:', indexes[0].indexname)
    } else {
      console.warn('[Smoke] Index not found')
    }
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => {
  console.error('[Smoke] Error:', e)
  process.exit(1)
})
