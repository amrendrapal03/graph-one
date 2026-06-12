
import { PrismaClient } from '@prisma/client'

// 1. Prevent multiple instances of Prisma Client in development (due to hot-reloads)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// 2. Configure production vs development logging
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error'] // Verbose logs for local dev debugging
        : ['error', 'warn'],                 // Clean logs for production performance
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

// 3. Centralized Database Connection Helper
export const connectDB = async (): Promise<void> => {
  try {
    await prisma.$connect()
    prisma.$on('info' as any, () => {}) // Trigger internal initialization
    console.log('🔌 [Database]: PostgreSQL connected successfully via Prisma.')
  } catch (error) {
    console.error('❌ [Database]: Connection failed!', error)
    process.exit(1) // Kill the process if the core database is unreachable
  }
}

// 4. Graceful Shutdown Handler
export const disconnectDB = async (): Promise<void> => {
  try {
    await prisma.$disconnect()
    console.log('🔌 [Database]: Connection closed cleanly.')
  } catch (error) {
    console.error('❌ [Database]: Error during disconnection:', error)
  }
}