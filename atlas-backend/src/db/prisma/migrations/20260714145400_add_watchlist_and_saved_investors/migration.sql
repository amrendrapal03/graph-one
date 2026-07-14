-- CreateTable
CREATE TABLE "watchlist_startups" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "watchlist_startups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "saved_investors" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "investorId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "saved_investors_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "watchlist_startups_userId_idx" ON "watchlist_startups"("userId");

-- CreateIndex
CREATE INDEX "watchlist_startups_startupId_idx" ON "watchlist_startups"("startupId");

-- CreateIndex
CREATE UNIQUE INDEX "watchlist_startups_userId_startupId_key" ON "watchlist_startups"("userId", "startupId");

-- CreateIndex
CREATE INDEX "saved_investors_userId_idx" ON "saved_investors"("userId");

-- CreateIndex
CREATE INDEX "saved_investors_investorId_idx" ON "saved_investors"("investorId");

-- CreateIndex
CREATE UNIQUE INDEX "saved_investors_userId_investorId_key" ON "saved_investors"("userId", "investorId");

-- CreateIndex
CREATE INDEX "Startup_trendRank_idx" ON "Startup"("trendRank");

-- CreateIndex
CREATE INDEX "founders_spotlightRank_idx" ON "founders"("spotlightRank");

-- CreateIndex
CREATE INDEX "investors_topInvestorRank_idx" ON "investors"("topInvestorRank");

-- CreateIndex
CREATE INDEX "products_heatRank_idx" ON "products"("heatRank");

-- AddForeignKey
ALTER TABLE "watchlist_startups" ADD CONSTRAINT "watchlist_startups_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "watchlist_startups" ADD CONSTRAINT "watchlist_startups_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_investors" ADD CONSTRAINT "saved_investors_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_investors" ADD CONSTRAINT "saved_investors_investorId_fkey" FOREIGN KEY ("investorId") REFERENCES "investors"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- RenameIndex
ALTER INDEX "rank_snapshots_entity_type_entity_id_snapshot_at_idx" RENAME TO "rank_snapshots_entityType_entityId_snapshotAt_idx";

-- RenameIndex
ALTER INDEX "rank_snapshots_entity_type_rank_idx" RENAME TO "rank_snapshots_entityType_rank_idx";

