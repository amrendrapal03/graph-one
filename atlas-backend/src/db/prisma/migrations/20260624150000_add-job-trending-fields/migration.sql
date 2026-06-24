-- AlterTable: add HOT badge / trending signal fields to jobs (B11)
ALTER TABLE "jobs" ADD COLUMN "is_trending"       BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "jobs" ADD COLUMN "trending_score"    DOUBLE PRECISION;
ALTER TABLE "jobs" ADD COLUMN "view_count"        INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "jobs" ADD COLUMN "apply_click_count" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "jobs_is_trending_idx"    ON "jobs"("is_trending");
CREATE INDEX "jobs_trending_score_idx" ON "jobs"("trending_score");
