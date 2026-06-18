-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "NewsArticleStatus" AS ENUM ('INGESTED', 'DUPLICATE', 'REVIEW_REQUIRED', 'PUBLISHED', 'REJECTED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "NewsEntityType" AS ENUM ('STARTUP', 'FOUNDER', 'INVESTOR', 'PRODUCT', 'FUNDING_ROUND', 'JOB', 'RESEARCH_REPORT');

-- CreateEnum
CREATE TYPE "EntityType" AS ENUM ('STARTUP', 'FOUNDER', 'INVESTOR', 'PRODUCT', 'FUNDING_ROUND', 'JOB', 'RESEARCH_REPORT');

-- CreateEnum
CREATE TYPE "ClaimReviewStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'SUPERSEDED');

-- CreateEnum
CREATE TYPE "ReviewStatus" AS ENUM ('PENDING', 'IN_REVIEW', 'APPROVED', 'REJECTED', 'MERGED');

-- CreateEnum
CREATE TYPE "ReviewSeverity" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateEnum
CREATE TYPE "ReviewIssueType" AS ENUM ('LOW_CONFIDENCE', 'CONFLICT', 'POSSIBLE_DUPLICATE', 'MISSING_SOURCE', 'UNRESOLVED_ENTITY', 'MANUAL_REVIEW');

-- CreateEnum
CREATE TYPE "ReviewAction" AS ENUM ('CREATED', 'ASSIGNED', 'APPROVED', 'REJECTED', 'MERGED');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED');

-- CreateEnum
CREATE TYPE "InvestorType" AS ENUM ('VENTURE_CAPITAL', 'ANGEL', 'CORPORATE_VC', 'HEDGE_FUND', 'FAMILY_OFFICE', 'ACCELERATOR', 'GOVERNMENT', 'OTHER');

-- CreateEnum
CREATE TYPE "FundingParticipantRole" AS ENUM ('LEAD', 'PARTICIPANT', 'ANGEL', 'STRATEGIC');

-- CreateEnum
CREATE TYPE "FundingRoundType" AS ENUM ('PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C', 'SERIES_D', 'SERIES_E', 'SERIES_F', 'GROWTH', 'DEBT', 'GRANT', 'ACQUISITION', 'IPO', 'OTHER');

-- CreateEnum
CREATE TYPE "JobStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'EXPIRED', 'PENDING_REVIEW');

-- CreateEnum
CREATE TYPE "FundingStage" AS ENUM ('BOOTSTRAPPED', 'PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C_PLUS', 'PUBLIC');

-- CreateTable
CREATE TABLE "Startup" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "legalName" TEXT,
    "websiteUrl" TEXT,
    "logoUrl" TEXT,
    "shortDescription" TEXT,
    "longDescription" TEXT,
    "foundedYear" INTEGER,
    "companyStage" TEXT,
    "employeeRange" TEXT,
    "totalFundingUsd" DOUBLE PRECISION,
    "latestValuationUsd" DOUBLE PRECISION,
    "hqLocationId" TEXT,
    "primaryCategoryId" TEXT,
    "status" TEXT,
    "dataQualityScore" DOUBLE PRECISION,
    "profileCompleteness" DOUBLE PRECISION,
    "lastVerifiedAt" TIMESTAMP(3),
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Startup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "metaTitle" TEXT,
    "metaDescription" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Job" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "roleFamily" TEXT,
    "seniority" TEXT,
    "status" "JobStatus" NOT NULL DEFAULT 'ACTIVE',
    "salaryMinUsd" INTEGER,
    "salaryMaxUsd" INTEGER,
    "isRemote" BOOLEAN NOT NULL DEFAULT false,
    "sourceUrl" TEXT NOT NULL,
    "postedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3),
    "startupId" TEXT NOT NULL,
    "locationId" TEXT,
    "categoryId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DuplicateCandidate" (
    "id" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityIdA" TEXT NOT NULL,
    "entityIdB" TEXT NOT NULL,
    "matchScore" DOUBLE PRECISION NOT NULL,
    "matchingFields" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "resolvedBy" TEXT,
    "resolvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DuplicateCandidate_pkey" PRIMARY KEY ("id")
);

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
CREATE TABLE "search_documents" (
    "id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "body" TEXT NOT NULL,
    "keywords_json" JSONB,
    "facets_json" JSONB,
    "popularity_score" DOUBLE PRECISION NOT NULL,
    "last_indexed_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "search_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Source" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sourceType" TEXT NOT NULL,
    "rootUrl" TEXT,
    "credibilityScore" DECIMAL(4,3) NOT NULL DEFAULT 0.5,
    "robotsPolicy" TEXT NOT NULL DEFAULT 'unknown',
    "refreshFrequency" TEXT NOT NULL DEFAULT 'manual',
    "ownerTeam" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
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

-- CreateTable
CREATE TABLE "SourceClaim" (
    "id" TEXT NOT NULL,
    "sourceId" TEXT NOT NULL,
    "entityType" "EntityType" NOT NULL,
    "entityId" TEXT,
    "entityName" TEXT NOT NULL,
    "fieldName" TEXT NOT NULL,
    "rawValue" JSONB NOT NULL,
    "normalizedValue" JSONB,
    "confidenceScore" DECIMAL(4,3) NOT NULL DEFAULT 0.5,
    "sourceUrl" TEXT,
    "extractedAt" TIMESTAMP(3) NOT NULL,
    "reviewStatus" "ClaimReviewStatus" NOT NULL DEFAULT 'PENDING',
    "reviewedBy" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "rejectionReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ingestion_run_id" TEXT,

    CONSTRAINT "SourceClaim_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdminReviewItem" (
    "id" TEXT NOT NULL,
    "sourceClaimId" TEXT,
    "entityType" "EntityType" NOT NULL,
    "entityId" TEXT,
    "entityName" TEXT NOT NULL,
    "issueType" "ReviewIssueType" NOT NULL,
    "severity" "ReviewSeverity" NOT NULL,
    "currentValue" JSONB,
    "proposedValue" JSONB,
    "status" "ReviewStatus" NOT NULL DEFAULT 'PENDING',
    "assignedTo" TEXT,
    "assignedAt" TIMESTAMP(3),
    "resolutionNotes" TEXT,
    "mergeTargetEntityId" TEXT,
    "resolvedBy" TEXT,
    "resolvedAt" TIMESTAMP(3),
    "version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminReviewItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewAuditLog" (
    "id" TEXT NOT NULL,
    "reviewItemId" TEXT NOT NULL,
    "action" "ReviewAction" NOT NULL,
    "actorId" TEXT NOT NULL,
    "fromStatus" "ReviewStatus",
    "toStatus" "ReviewStatus" NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReviewAuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EntityChangeOutbox" (
    "id" TEXT NOT NULL,
    "eventType" TEXT NOT NULL,
    "entityType" "EntityType" NOT NULL,
    "entityId" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "status" "OutboxStatus" NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "availableAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),
    "lastError" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EntityChangeOutbox_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "locations" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "city" TEXT,
    "region" TEXT,
    "country" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "locations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "investors" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "investorType" "InvestorType" NOT NULL,
    "websiteUrl" TEXT,
    "description" TEXT,
    "hqLocationId" TEXT,
    "focusStagesJson" JSONB,
    "focusCategoriesJson" JSONB,
    "portfolioCount" INTEGER NOT NULL DEFAULT 0,
    "dataQualityScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "lastVerifiedAt" TIMESTAMP(3),
    "status" TEXT,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "investors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "investor_portfolio" (
    "id" TEXT NOT NULL,
    "investorId" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "firstInvestedAt" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "investor_portfolio_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "funding_rounds" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "roundType" "FundingRoundType" NOT NULL,
    "amountUsd" BIGINT,
    "announcedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "funding_rounds_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "funding_participants" (
    "id" TEXT NOT NULL,
    "investorId" TEXT NOT NULL,
    "fundingRoundId" TEXT NOT NULL,
    "role" "FundingParticipantRole" NOT NULL DEFAULT 'PARTICIPANT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "funding_participants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CategoryToStartup" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CategoryToStartup_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Startup_slug_key" ON "Startup"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Startup_websiteUrl_key" ON "Startup"("websiteUrl");

-- CreateIndex
CREATE INDEX "Startup_primaryCategoryId_idx" ON "Startup"("primaryCategoryId");

-- CreateIndex
CREATE INDEX "Startup_hqLocationId_idx" ON "Startup"("hqLocationId");

-- CreateIndex
CREATE UNIQUE INDEX "Category_name_key" ON "Category"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Category_slug_key" ON "Category"("slug");

-- CreateIndex
CREATE INDEX "Category_slug_idx" ON "Category"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Job_slug_key" ON "Job"("slug");

-- CreateIndex
CREATE INDEX "Job_startupId_idx" ON "Job"("startupId");

-- CreateIndex
CREATE INDEX "Job_roleFamily_idx" ON "Job"("roleFamily");

-- CreateIndex
CREATE INDEX "Job_isRemote_idx" ON "Job"("isRemote");

-- CreateIndex
CREATE INDEX "Job_status_idx" ON "Job"("status");

-- CreateIndex
CREATE INDEX "Job_postedAt_idx" ON "Job"("postedAt");

-- CreateIndex
CREATE INDEX "DuplicateCandidate_entityType_status_idx" ON "DuplicateCandidate"("entityType", "status");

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
CREATE INDEX "news_entity_links_entityType_entityId_idx" ON "news_entity_links"("entityType", "entityId");

-- CreateIndex
CREATE UNIQUE INDEX "news_entity_links_articleId_entityType_entityId_key" ON "news_entity_links"("articleId", "entityType", "entityId");

-- CreateIndex
CREATE UNIQUE INDEX "Source_name_key" ON "Source"("name");

-- CreateIndex
CREATE INDEX "Source_sourceType_isActive_idx" ON "Source"("sourceType", "isActive");

-- CreateIndex
CREATE INDEX "SourceClaim_entityType_entityId_fieldName_idx" ON "SourceClaim"("entityType", "entityId", "fieldName");

-- CreateIndex
CREATE INDEX "SourceClaim_entityType_entityName_fieldName_idx" ON "SourceClaim"("entityType", "entityName", "fieldName");

-- CreateIndex
CREATE INDEX "SourceClaim_sourceId_extractedAt_idx" ON "SourceClaim"("sourceId", "extractedAt");

-- CreateIndex
CREATE INDEX "SourceClaim_reviewStatus_createdAt_idx" ON "SourceClaim"("reviewStatus", "createdAt");

-- CreateIndex
CREATE INDEX "AdminReviewItem_status_severity_createdAt_idx" ON "AdminReviewItem"("status", "severity", "createdAt");

-- CreateIndex
CREATE INDEX "AdminReviewItem_entityType_entityId_idx" ON "AdminReviewItem"("entityType", "entityId");

-- CreateIndex
CREATE INDEX "AdminReviewItem_entityType_entityName_idx" ON "AdminReviewItem"("entityType", "entityName");

-- CreateIndex
CREATE INDEX "AdminReviewItem_assignedTo_status_idx" ON "AdminReviewItem"("assignedTo", "status");

-- CreateIndex
CREATE INDEX "ReviewAuditLog_reviewItemId_createdAt_idx" ON "ReviewAuditLog"("reviewItemId", "createdAt");

-- CreateIndex
CREATE INDEX "ReviewAuditLog_actorId_createdAt_idx" ON "ReviewAuditLog"("actorId", "createdAt");

-- CreateIndex
CREATE INDEX "EntityChangeOutbox_status_availableAt_idx" ON "EntityChangeOutbox"("status", "availableAt");

-- CreateIndex
CREATE INDEX "EntityChangeOutbox_entityType_entityId_idx" ON "EntityChangeOutbox"("entityType", "entityId");

-- CreateIndex
CREATE UNIQUE INDEX "locations_slug_key" ON "locations"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "investors_slug_key" ON "investors"("slug");

-- CreateIndex
CREATE INDEX "investors_investorType_idx" ON "investors"("investorType");

-- CreateIndex
CREATE INDEX "investors_hqLocationId_idx" ON "investors"("hqLocationId");

-- CreateIndex
CREATE INDEX "investors_dataQualityScore_idx" ON "investors"("dataQualityScore");

-- CreateIndex
CREATE INDEX "investor_portfolio_investorId_idx" ON "investor_portfolio"("investorId");

-- CreateIndex
CREATE INDEX "investor_portfolio_startupId_idx" ON "investor_portfolio"("startupId");

-- CreateIndex
CREATE UNIQUE INDEX "investor_portfolio_investorId_startupId_key" ON "investor_portfolio"("investorId", "startupId");

-- CreateIndex
CREATE INDEX "funding_rounds_startupId_idx" ON "funding_rounds"("startupId");

-- CreateIndex
CREATE INDEX "funding_rounds_announcedAt_idx" ON "funding_rounds"("announcedAt");

-- CreateIndex
CREATE INDEX "funding_participants_investorId_idx" ON "funding_participants"("investorId");

-- CreateIndex
CREATE INDEX "funding_participants_fundingRoundId_idx" ON "funding_participants"("fundingRoundId");

-- CreateIndex
CREATE UNIQUE INDEX "funding_participants_investorId_fundingRoundId_key" ON "funding_participants"("investorId", "fundingRoundId");

-- CreateIndex
CREATE INDEX "_CategoryToStartup_B_index" ON "_CategoryToStartup"("B");

-- AddForeignKey
ALTER TABLE "Startup" ADD CONSTRAINT "Startup_hqLocationId_fkey" FOREIGN KEY ("hqLocationId") REFERENCES "locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "news_entity_links" ADD CONSTRAINT "news_entity_links_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "news_articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ingestion_runs" ADD CONSTRAINT "ingestion_runs_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SourceClaim" ADD CONSTRAINT "SourceClaim_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "Source"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SourceClaim" ADD CONSTRAINT "SourceClaim_ingestion_run_id_fkey" FOREIGN KEY ("ingestion_run_id") REFERENCES "ingestion_runs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdminReviewItem" ADD CONSTRAINT "AdminReviewItem_sourceClaimId_fkey" FOREIGN KEY ("sourceClaimId") REFERENCES "SourceClaim"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewAuditLog" ADD CONSTRAINT "ReviewAuditLog_reviewItemId_fkey" FOREIGN KEY ("reviewItemId") REFERENCES "AdminReviewItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "investors" ADD CONSTRAINT "investors_hqLocationId_fkey" FOREIGN KEY ("hqLocationId") REFERENCES "locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "investor_portfolio" ADD CONSTRAINT "investor_portfolio_investorId_fkey" FOREIGN KEY ("investorId") REFERENCES "investors"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "investor_portfolio" ADD CONSTRAINT "investor_portfolio_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "funding_rounds" ADD CONSTRAINT "funding_rounds_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "funding_participants" ADD CONSTRAINT "funding_participants_investorId_fkey" FOREIGN KEY ("investorId") REFERENCES "investors"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "funding_participants" ADD CONSTRAINT "funding_participants_fundingRoundId_fkey" FOREIGN KEY ("fundingRoundId") REFERENCES "funding_rounds"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToStartup" ADD CONSTRAINT "_CategoryToStartup_A_fkey" FOREIGN KEY ("A") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToStartup" ADD CONSTRAINT "_CategoryToStartup_B_fkey" FOREIGN KEY ("B") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

