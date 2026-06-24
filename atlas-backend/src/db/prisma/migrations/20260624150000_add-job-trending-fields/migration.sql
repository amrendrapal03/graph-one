-- AlterTable: add HOT badge / trending signal fields to Job (B11)
ALTER TABLE "Job" ADD COLUMN "isTrending"       BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Job" ADD COLUMN "trendingScore"    DOUBLE PRECISION;
ALTER TABLE "Job" ADD COLUMN "viewCount"        INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Job" ADD COLUMN "applyClickCount" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "Job_isTrending_idx"    ON "Job"("isTrending");
CREATE INDEX "Job_trendingScore_idx" ON "Job"("trendingScore");
