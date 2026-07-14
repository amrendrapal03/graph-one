-- Startup discovery: daily metric snapshots + materialized rankings (Trending / Fastest Growing / Emerging)

-- CreateEnum
CREATE TYPE "StartupRankingType" AS ENUM ('TRENDING', 'FASTEST_GROWING', 'EMERGING');

-- CreateEnum
CREATE TYPE "RankingComputationStatus" AS ENUM ('PENDING', 'RUNNING', 'COMPLETED', 'FAILED');

-- AlterTable: denormalized page-view rollups + last computation timestamp on Startup
ALTER TABLE "Startup" ADD COLUMN "pageViewCount7d" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Startup" ADD COLUMN "pageViewCount30d" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Startup" ADD COLUMN "discoveryScoresComputedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "startup_metric_snapshots" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "snapshotDate" DATE NOT NULL,
    "totalFundingUsd" DOUBLE PRECISION,
    "latestValuationUsd" DOUBLE PRECISION,
    "activeJobCount" INTEGER NOT NULL DEFAULT 0,
    "newJobsCount" INTEGER NOT NULL DEFAULT 0,
    "newsMentionCount7d" INTEGER NOT NULL DEFAULT 0,
    "newsMentionCount30d" INTEGER NOT NULL DEFAULT 0,
    "newsUpvoteCount7d" INTEGER NOT NULL DEFAULT 0,
    "pageViewCount" INTEGER NOT NULL DEFAULT 0,
    "pageViewCount7d" INTEGER NOT NULL DEFAULT 0,
    "jobViewCount7d" INTEGER NOT NULL DEFAULT 0,
    "jobApplyClickCount7d" INTEGER NOT NULL DEFAULT 0,
    "productLikesTotal" INTEGER NOT NULL DEFAULT 0,
    "productSavesTotal" INTEGER NOT NULL DEFAULT 0,
    "productCommentsTotal" INTEGER NOT NULL DEFAULT 0,
    "bestProductTrendingRank" INTEGER,
    "fundingUsd30d" DOUBLE PRECISION,
    "fundingUsd90d" DOUBLE PRECISION,
    "fundingUsdPrior90d" DOUBLE PRECISION,
    "fundingRoundCount30d" INTEGER NOT NULL DEFAULT 0,
    "fundingRoundCount90d" INTEGER NOT NULL DEFAULT 0,
    "tier1InvestorCount" INTEGER NOT NULL DEFAULT 0,
    "hasRecentLeadRound" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "startup_metric_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ranking_computation_runs" (
    "id" TEXT NOT NULL,
    "jobType" TEXT NOT NULL DEFAULT 'startup_discovery_rankings',
    "status" "RankingComputationStatus" NOT NULL DEFAULT 'PENDING',
    "snapshotDate" DATE NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" TIMESTAMP(3),
    "statsJson" JSONB,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ranking_computation_runs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "startup_rankings" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "rankingType" "StartupRankingType" NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "rank" INTEGER NOT NULL,
    "displayGrowthPct" INTEGER,
    "sparklineJson" JSONB,
    "scoreBreakdownJson" JSONB,
    "computationRunId" TEXT NOT NULL,
    "computedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "startup_rankings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "startup_metric_snapshots_startupId_snapshotDate_key" ON "startup_metric_snapshots"("startupId", "snapshotDate");

-- CreateIndex
CREATE INDEX "startup_metric_snapshots_snapshotDate_idx" ON "startup_metric_snapshots"("snapshotDate");

-- CreateIndex
CREATE INDEX "startup_metric_snapshots_startupId_snapshotDate_idx" ON "startup_metric_snapshots"("startupId", "snapshotDate");

-- CreateIndex
CREATE INDEX "ranking_computation_runs_jobType_startedAt_idx" ON "ranking_computation_runs"("jobType", "startedAt");

-- CreateIndex
CREATE INDEX "ranking_computation_runs_status_startedAt_idx" ON "ranking_computation_runs"("status", "startedAt");

-- CreateIndex
CREATE UNIQUE INDEX "startup_rankings_startupId_rankingType_key" ON "startup_rankings"("startupId", "rankingType");

-- CreateIndex
CREATE INDEX "startup_rankings_rankingType_rank_idx" ON "startup_rankings"("rankingType", "rank");

-- CreateIndex
CREATE INDEX "startup_rankings_rankingType_score_idx" ON "startup_rankings"("rankingType", "score");

-- CreateIndex
CREATE INDEX "startup_rankings_computationRunId_idx" ON "startup_rankings"("computationRunId");

-- AddForeignKey
ALTER TABLE "startup_metric_snapshots" ADD CONSTRAINT "startup_metric_snapshots_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_rankings" ADD CONSTRAINT "startup_rankings_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_rankings" ADD CONSTRAINT "startup_rankings_computationRunId_fkey" FOREIGN KEY ("computationRunId") REFERENCES "ranking_computation_runs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
