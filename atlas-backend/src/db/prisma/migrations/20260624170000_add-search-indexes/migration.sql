-- CreateIndex: Add GIN indexes for type-ahead search suggestions (B13)
CREATE INDEX IF NOT EXISTS "idx_jobs_title" ON "Job" USING gin(to_tsvector('english', title));
CREATE INDEX IF NOT EXISTS "idx_startups_name" ON "Startup" USING gin(to_tsvector('english', name));
