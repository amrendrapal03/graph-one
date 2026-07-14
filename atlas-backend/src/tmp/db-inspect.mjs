import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

try {
  const tables = await prisma.$queryRaw`
    select table_name from information_schema.tables
    where table_schema = ${'public'}
    order by table_name
  `
  console.log('tables:', JSON.stringify(tables, null, 2))

  const startupCols = await prisma.$queryRaw`
    select column_name from information_schema.columns
    where table_name = ${'Startup'}
    order by ordinal_position
  `
  console.log('Startup cols:', JSON.stringify(startupCols, null, 2))

  const startupLowerCols = await prisma.$queryRaw`
    select column_name from information_schema.columns
    where table_name = ${'startup'}
    order by ordinal_position
  `
  console.log('startup cols:', JSON.stringify(startupLowerCols, null, 2))

  const foundersCols = await prisma.$queryRaw`
    select column_name from information_schema.columns
    where table_name = ${'founders'}
    order by ordinal_position
  `
  console.log('founders cols:', JSON.stringify(foundersCols, null, 2))
} catch (error) {
  console.error(error)
} finally {
  await prisma.$disconnect()
}
