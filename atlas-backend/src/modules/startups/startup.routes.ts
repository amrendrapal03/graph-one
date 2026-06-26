import { Hono } from 'hono'
import { getStartup, getStartups, patchRecruiterActivity } from './startup.controller.js'
import { requireAdmin } from '../auth/admin.middleware.js'

// Initializing a sub-router instance
export const startupRoutes = new Hono()

startupRoutes.get('/', getStartups)
startupRoutes.get('/:slug', getStartup)

/**
 * PATCH /api/v1/startups/:startupId/recruiter-activity
 * Admin/system-only: updates recruiter_last_active_at for the HOT badge signal.
 * Called by D7 scraper or recruiter login tracking.
 */
startupRoutes.patch('/:startupId/recruiter-activity', requireAdmin, patchRecruiterActivity)