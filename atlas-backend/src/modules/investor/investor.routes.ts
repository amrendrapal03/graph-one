import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import { requireAdmin } from '../auth/admin.middleware.js'
import {
  addFundingParticipationHandler,
  addPortfolioEntryHandler,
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
investorRoutes.get('/:slug/portfolio', getInvestorPortfolioHandler)
investorRoutes.get('/:slug/funding-rounds', getInvestorFundingRoundsHandler)
investorRoutes.get('/:slug', getInvestorHandler)

investorRoutes.post('/', requireAdmin, createInvestorHandler)
investorRoutes.post('/:slug/portfolio', requireAdmin, addPortfolioEntryHandler)
investorRoutes.post('/:slug/funding-rounds', requireAdmin, addFundingParticipationHandler)
investorRoutes.patch('/:slug', requireAdmin, updateInvestorHandler)
investorRoutes.delete('/:slug', requireAdmin, deleteInvestorHandler)
