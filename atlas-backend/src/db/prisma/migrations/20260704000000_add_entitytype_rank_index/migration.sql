-- Add composite index on entityType and rank for faster filtering
CREATE INDEX IF NOT EXISTS "rank_snapshots_entity_type_rank_idx"
  ON "rank_snapshots" ("entityType", "rank");
