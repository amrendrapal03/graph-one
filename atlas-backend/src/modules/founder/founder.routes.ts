import { Hono } from 'hono'
import type { PrismaClient } from '@prisma/client'
import type { Env } from '../../config/db.js'
import {
  createFounderHandler,
  deleteFounderHandler,
  getFounderHandler,
  getFounderStartupsHandler,
  listFoundersHandler,
  updateFounderHandler,
} from './founder.controller.js'

type Variables = {
  prisma: PrismaClient
}

export const founderRoutes = new Hono<{ Bindings: Env; Variables: Variables }>()

founderRoutes.get('/', listFoundersHandler)
founderRoutes.post('/', createFounderHandler)
founderRoutes.get('/:slug/startups', getFounderStartupsHandler)
founderRoutes.get('/:slug', getFounderHandler)
founderRoutes.patch('/:slug', updateFounderHandler)
founderRoutes.delete('/:slug', deleteFounderHandler)
