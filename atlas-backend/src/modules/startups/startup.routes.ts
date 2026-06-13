import { Hono } from 'hono'
import { getStartup, getStartups } from './startup.controller.js'

// Initializing a sub-router instance
export const startupRoutes = new Hono()

startupRoutes.get('/startups', getStartups)
startupRoutes.get('/:slug', getStartup)