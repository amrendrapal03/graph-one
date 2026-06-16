import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import {
  createInvestorHandler,
  deleteInvestorHandler,
  getInvestorFundingRoundsHandler,
  getInvestorHandler,
  getInvestorPortfolioHandler,
  listInvestorsHandler,
  updateInvestorHandler,
} from './investor.controller.js'

type Variables = {
  prisma: PrismaClient
}

export const investorRoutes = new Hono<{ Bindings: Env; Variables: Variables }>()

investorRoutes.get('/', listInvestorsHandler)
investorRoutes.post('/', createInvestorHandler)
investorRoutes.get('/:slug/portfolio', getInvestorPortfolioHandler)
investorRoutes.get('/:slug/funding-rounds', getInvestorFundingRoundsHandler)
investorRoutes.get('/:slug', getInvestorHandler)
investorRoutes.patch('/:slug', updateInvestorHandler)
investorRoutes.delete('/:slug', deleteInvestorHandler)
