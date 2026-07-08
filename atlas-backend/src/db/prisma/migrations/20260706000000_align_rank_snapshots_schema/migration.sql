-- Align rank_snapshots with the Prisma schema across environments
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'rank_snapshots'
      AND column_name = 'entityType'
  ) THEN
    ALTER TABLE "rank_snapshots"
      ALTER COLUMN "entityType" TYPE "EntityType"
      USING "entityType"::"EntityType";
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "rank_snapshots_entity_type_entity_id_snapshot_at_idx"
  ON "rank_snapshots" ("entityType", "entityId", "snapshotAt");

CREATE INDEX IF NOT EXISTS "rank_snapshots_entity_type_rank_idx"
  ON "rank_snapshots" ("entityType", "rank");
