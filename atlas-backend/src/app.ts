import type { PrismaClient } from '@prisma/client'
import { Hono } from 'hono'
import { prismaMiddleware, type Env } from './config/db.js'
import { cors } from 'hono/cors'
import { ModuleError } from './modules/admin-review/errors.js'
import type { UserRecord } from './modules/auth/repository.js'
import { buildAdminReviewModule } from './modules/admin-review/index.js'
import { buildAuthModule } from './modules/auth/index.js'
import { newsRoutes } from './modules/news/index.js'
import { commentsRoutes } from './modules/comments/index.js'
import { newsletterRoutes } from './modules/newsletter/index.js'
import { searchRouter } from './modules/search/search.router.js'
import { investorRoutes } from './modules/investor/investor.routes.js'
import { founderRoutes } from './modules/founder/founder.routes.js'
import { startupRoutes, adminStartupsApp } from './modules/startups/startup.routes.js'
import { ingestionRoutes } from './modules/ingestion/ingestion.router.js'
import { buildUsersModule } from './modules/users/index.js'
import { buildAlertsModule } from './modules/alerts/index.js'
import { categoriesApp } from './modules/categories/categories.routes.js'
import { jobsApp, adminJobsApp } from './modules/jobs/jobs.routes.js'
import { adminProductApp, productApp } from './modules/products/product.routes.js'
import { savedJobsApp } from './modules/saved-jobs/saved-jobs.routes.js'
import { fundingRouter } from './modules/funding-events/funding.routes.js'
import { companyProfileRoutes } from './modules/company-profile/company-profile.routes.js'
import { trendingStartupsRoute } from './routes/homepage/trending-startups.route.js'
import { fundingRoundsRoute } from './routes/homepage/funding-rounds.route.js'
import { foundersRoute } from './routes/homepage/founders.route.js'
import { watchlistRouter } from './modules/watchlist/watchlist.router.js'
import { productsRoute } from './routes/homepage/products.route.js'
import { investorsRoute } from './routes/homepage/investors.route.js'
import { investorStatsRoute } from './routes/homepage/investor-stats.route.js'
import { newsRoute } from './routes/homepage/news.route.js'
import { jobsRoute } from './routes/homepage/jobs.route.js'
import { papersRoute } from './routes/homepage/papers.route.js'
import { statsRoute } from './routes/homepage/stats.route.js'
import { mostSearchedRoute } from './routes/homepage/most-searched.route.js'

type Variables = {
  prisma: PrismaClient
  user: UserRecord
}

export type AppEnv = {
  Bindings: Env
  Variables: Variables
}

// Prisma can return BigInt values that JSON.stringify cannot serialize natively.
if (!('toJSON' in BigInt.prototype)) {
  Object.defineProperty(BigInt.prototype, 'toJSON', {
    value() {
      return this.toString()
    },
    configurable: true,
    writable: true,
  })
}

const app = new Hono<AppEnv>()

app.use('*', cors())
app.use('*', prismaMiddleware)

app.onError((error, c) => {
  if (error instanceof ModuleError) {
    return c.json(
      {
        error: {
          code: error.code,
          message: error.message,
          ...(error.details === undefined ? {} : { details: error.details }),
        },
      },
      error.statusCode as any,
    )
  }

  console.error('Unhandled error:', error)
  return c.json(
    {
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred.',
      },
    },
    500,
  )
})

app.get('/', (c) => {
  return c.json({ hello: 'world' })
})

app.get('/health', async (c) => {
  try {
    await c.var.prisma.$queryRaw`SELECT 1`
    return c.json({ status: 'OK', database: 'connected' })
  } catch (error) {
    console.error('[Database] Health check failed:', error)
    return c.json(
      {
        status: 'ERROR',
        database: 'disconnected',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      503,
    )
  }
})

// Feature routes
app.route('/api/v1/auth', buildAuthModule())
app.route('/api/v1/users', buildUsersModule())
app.route('/api/v1/alerts', buildAlertsModule())
app.route('/api/v1/news', newsRoutes)
app.route('/api/v1/news', commentsRoutes)
app.route('/api/v1/newsletter', newsletterRoutes)
app.route('/api/v1/startups', startupRoutes)
app.route('/api/v1/admin/startups', adminStartupsApp)
app.route('/api/v1/investors', investorRoutes)
app.route('/api/v1/founders', founderRoutes)
app.route('/api/v1/search', searchRouter)
app.route('/api', buildAdminReviewModule())
app.route('/api/v1/ingestion', ingestionRoutes)
app.route('/api/v1/categories', categoriesApp)
app.route('/api/v1/jobs', jobsApp)
app.route('/api/v1/admin/jobs', adminJobsApp)
app.route('/api/v1/products', productApp)
app.route('/api/v1/admin/products', adminProductApp)
app.route('/api/v1/saved-jobs', savedJobsApp)
app.route('/api/v1/funding', fundingRouter)
app.route('/api/v1/companies', companyProfileRoutes)
app.route('/api/v1/homepage/trending-startups', trendingStartupsRoute)
app.route('/api/v1/homepage/funding-rounds', fundingRoundsRoute)
app.route('/api/v1/homepage/founders', foundersRoute)
app.route('/api/v1/watchlist', watchlistRouter)
app.route('/api/v1/homepage/products', productsRoute)
app.route('/api/v1/homepage/investors', investorsRoute)
app.route('/api/v1/homepage/investor-stats', investorStatsRoute)
app.route('/api/v1/homepage/news', newsRoute)
app.route('/api/v1/homepage/jobs', jobsRoute)
app.route('/api/v1/homepage/papers', papersRoute)
app.route('/api/v1/homepage/stats', statsRoute)
app.route('/api/v1/homepage/most-searched', mostSearchedRoute)


export { app }
