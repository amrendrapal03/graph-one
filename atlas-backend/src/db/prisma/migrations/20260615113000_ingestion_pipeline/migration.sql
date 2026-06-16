-- CreateEnum
CREATE TYPE "NewsArticleStatus" AS ENUM (
    'INGESTED',
    'DUPLICATE',
    'REVIEW_REQUIRED',
    'PUBLISHED',
    'REJECTED',
    'ARCHIVED'
);

-- CreateEnum
CREATE TYPE "NewsEntityType" AS ENUM (
    'STARTUP',
    'FOUNDER',
    'INVESTOR',
    'PRODUCT',
    'FUNDING_ROUND',
    'JOB',
    'RESEARCH_REPORT'
);

-- AlterTable
ALTER TABLE "Source"
ADD COLUMN "robotsPolicy" TEXT NOT NULL DEFAULT 'unknown',
ADD COLUMN "refreshFrequency" TEXT NOT NULL DEFAULT 'manual',
ADD COLUMN "ownerTeam" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Source_name_key" ON "Source"("name");

-- CreateTable
CREATE TABLE "news_articles" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "summary" TEXT,
    "canonicalUrl" TEXT NOT NULL,
    "contentHash" TEXT NOT NULL,
    "imageUrl" TEXT,
    "sourceId" TEXT,
    "sourceName" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "author" TEXT,
    "publishedAt" TIMESTAMP(3),
    "collectedAt" TIMESTAMP(3) NOT NULL,
    "language" TEXT DEFAULT 'en',
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "NewsArticleStatus" NOT NULL DEFAULT 'INGESTED',
    "relevanceScore" DOUBLE PRECISION,
    "confidenceScore" DOUBLE PRECISION,
    "duplicateOfId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "news_articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "news_entity_links" (
    "id" TEXT NOT NULL,
    "articleId" TEXT NOT NULL,
    "entityType" "NewsEntityType" NOT NULL,
    "entityId" TEXT,
    "entityName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "news_entity_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ingestion_runs" (
    "id" TEXT NOT NULL,
    "source_id" TEXT NOT NULL,
    "run_type" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "started_at" TIMESTAMP(3),
    "finished_at" TIMESTAMP(3),
    "rows_seen" INTEGER NOT NULL DEFAULT 0,
    "rows_created" INTEGER NOT NULL DEFAULT 0,
    "rows_updated" INTEGER NOT NULL DEFAULT 0,
    "errors_json" JSONB NOT NULL DEFAULT '[]',
    "cost_usd" DOUBLE PRECISION,
    "triggered_by" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ingestion_runs_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "SourceClaim" ADD COLUMN "ingestion_run_id" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "news_articles_slug_key" ON "news_articles"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "news_articles_canonicalUrl_key" ON "news_articles"("canonicalUrl");

-- CreateIndex
CREATE INDEX "news_articles_status_idx" ON "news_articles"("status");

-- CreateIndex
CREATE INDEX "news_articles_publishedAt_idx" ON "news_articles"("publishedAt");

-- CreateIndex
CREATE INDEX "news_articles_contentHash_idx" ON "news_articles"("contentHash");

-- CreateIndex
CREATE UNIQUE INDEX "news_entity_links_articleId_entityType_entityId_key"
ON "news_entity_links"("articleId", "entityType", "entityId");

-- CreateIndex
CREATE INDEX "news_entity_links_entityType_entityId_idx"
ON "news_entity_links"("entityType", "entityId");

-- AddForeignKey
ALTER TABLE "news_entity_links"
ADD CONSTRAINT "news_entity_links_articleId_fkey"
FOREIGN KEY ("articleId") REFERENCES "news_articles"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ingestion_runs"
ADD CONSTRAINT "ingestion_runs_source_id_fkey"
FOREIGN KEY ("source_id") REFERENCES "Source"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SourceClaim"
ADD CONSTRAINT "SourceClaim_ingestion_run_id_fkey"
FOREIGN KEY ("ingestion_run_id") REFERENCES "ingestion_runs"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
