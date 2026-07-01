-- Add persisted homepage ranking fields to Startup, founders, investors, and products
ALTER TABLE "Startup" ADD COLUMN IF NOT EXISTS "trendRank" INTEGER;
ALTER TABLE "Startup" ADD COLUMN IF NOT EXISTS "lastRankedAt" TIMESTAMP(3);
ALTER TABLE "founders" ADD COLUMN IF NOT EXISTS "spotlightRank" INTEGER;
ALTER TABLE "founders" ADD COLUMN IF NOT EXISTS "lastRankedAt" TIMESTAMP(3);
ALTER TABLE "investors" ADD COLUMN IF NOT EXISTS "topInvestorRank" INTEGER;
ALTER TABLE "investors" ADD COLUMN IF NOT EXISTS "lastRankedAt" TIMESTAMP(3);
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "heatRank" INTEGER;
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "lastRankedAt" TIMESTAMP(3);

-- Create RankSnapshot table for historical ranking data
CREATE TABLE IF NOT EXISTS "rank_snapshots" (
  "id" TEXT NOT NULL,
  "entityType" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "score" DOUBLE PRECISION NOT NULL,
  "rank" INTEGER NOT NULL,
  "snapshotAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "rank_snapshots_entity_type_entity_id_snapshot_at_idx"
  ON "rank_snapshots" ("entityType", "entityId", "snapshotAt");
