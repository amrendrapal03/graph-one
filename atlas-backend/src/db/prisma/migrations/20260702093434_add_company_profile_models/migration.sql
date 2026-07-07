-- CreateEnum
CREATE TYPE "JobType" AS ENUM ('FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP');

-- CreateEnum
CREATE TYPE "StartupLifecycleStatus" AS ENUM ('PRIVATE', 'PUBLIC', 'ACQUIRED', 'DEFUNCT');

-- CreateEnum
CREATE TYPE "InvestmentLabel" AS ENUM ('LEAD', 'STRATEGIC', 'PARTICIPATED');

-- CreateEnum
CREATE TYPE "CompetitorType" AS ENUM ('DIRECT', 'ADJACENT');

-- CreateEnum
CREATE TYPE "CompetitorRole" AS ENUM ('MARKET_LEADER', 'CHALLENGER', 'EMERGING_PLAYER', 'NICHE_PLAYER');

-- CreateEnum
CREATE TYPE "NewsCategory" AS ENUM ('PRODUCT', 'FUNDING', 'PARTNERSHIP', 'STRATEGY', 'RESEARCH');

-- CreateEnum
CREATE TYPE "PaperType" AS ENUM ('TECHNICAL_REPORT', 'RESEARCH_PAPER', 'SYSTEM_CARD');

-- CreateEnum
CREATE TYPE "PatentStatus" AS ENUM ('GRANTED', 'PENDING', 'EXPIRED', 'OTHER');

-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "department" TEXT,
ADD COLUMN     "jobType" "JobType";

-- AlterTable
ALTER TABLE "Startup" ADD COLUMN     "lifecycleStatus" "StartupLifecycleStatus" NOT NULL DEFAULT 'PRIVATE',
ADD COLUMN     "socialGithub" TEXT,
ADD COLUMN     "socialLinkedin" TEXT,
ADD COLUMN     "socialX" TEXT,
ADD COLUMN     "socialYoutube" TEXT,
ADD COLUMN     "verified" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "funding_rounds" ADD COLUMN     "leadInvestor" TEXT,
ADD COLUMN     "postMoneyValuationUsd" DECIMAL(18,2);

-- AlterTable
ALTER TABLE "investor_portfolio" ADD COLUMN     "fundingRoundId" TEXT,
ADD COLUMN     "investmentAmountUsd" DECIMAL(18,2),
ADD COLUMN     "investmentLabel" "InvestmentLabel";

-- AlterTable
ALTER TABLE "investors" ADD COLUMN     "logoUrl" TEXT;

-- CreateTable
CREATE TABLE "timeline_milestones" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "timeline_milestones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ownership_entries" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "percentage" INTEGER NOT NULL,
    "color" TEXT,

    CONSTRAINT "ownership_entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "startup_leadership" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "photoUrl" TEXT,
    "linkedinUrl" TEXT,
    "twitterUrl" TEXT,
    "isFounder" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "startup_leadership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "acquisitions" (
    "id" TEXT NOT NULL,
    "acquirerStartupId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "logoUrl" TEXT,
    "year" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "strategicRationale" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "acquisitions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "investments" (
    "id" TEXT NOT NULL,
    "investorId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "logoUrl" TEXT,
    "stage" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "investments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "competitors" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "logoUrl" TEXT,
    "type" "CompetitorType" NOT NULL,
    "role" "CompetitorRole",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "competitors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "news_items" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "sourceLogoUrl" TEXT,
    "headline" TEXT NOT NULL,
    "category" "NewsCategory" NOT NULL,
    "url" TEXT NOT NULL,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "news_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "research_papers" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "type" "PaperType" NOT NULL,
    "url" TEXT NOT NULL,
    "iconColor" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "research_papers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "patents" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "familyId" TEXT,
    "filedYear" INTEGER NOT NULL,
    "grantedYear" INTEGER,
    "status" "PatentStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "patents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "alumni_companies" (
    "id" TEXT NOT NULL,
    "formerStartupId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "logoUrl" TEXT,
    "categoryPill" TEXT NOT NULL,
    "alumniName" TEXT NOT NULL,
    "formerRole" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "alumni_companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collections" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "iconEmoji" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "collections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collection_startups" (
    "collectionId" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,

    CONSTRAINT "collection_startups_pkey" PRIMARY KEY ("collectionId","startupId")
);

-- CreateTable
CREATE TABLE "startup_metrics_snapshots" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "capturedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metric" TEXT NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "startup_metrics_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "timeline_milestones_startupId_idx" ON "timeline_milestones"("startupId");

-- CreateIndex
CREATE UNIQUE INDEX "timeline_milestones_startupId_year_label_key" ON "timeline_milestones"("startupId", "year", "label");

-- CreateIndex
CREATE INDEX "ownership_entries_startupId_idx" ON "ownership_entries"("startupId");

-- CreateIndex
CREATE INDEX "startup_leadership_startupId_idx" ON "startup_leadership"("startupId");

-- CreateIndex
CREATE UNIQUE INDEX "startup_leadership_startupId_name_role_key" ON "startup_leadership"("startupId", "name", "role");

-- CreateIndex
CREATE INDEX "acquisitions_acquirerStartupId_idx" ON "acquisitions"("acquirerStartupId");

-- CreateIndex
CREATE UNIQUE INDEX "acquisitions_acquirerStartupId_companyName_year_key" ON "acquisitions"("acquirerStartupId", "companyName", "year");

-- CreateIndex
CREATE INDEX "investments_investorId_idx" ON "investments"("investorId");

-- CreateIndex
CREATE UNIQUE INDEX "investments_investorId_companyName_year_key" ON "investments"("investorId", "companyName", "year");

-- CreateIndex
CREATE INDEX "competitors_startupId_idx" ON "competitors"("startupId");

-- CreateIndex
CREATE UNIQUE INDEX "competitors_startupId_name_key" ON "competitors"("startupId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "news_items_url_key" ON "news_items"("url");

-- CreateIndex
CREATE INDEX "news_items_startupId_publishedAt_idx" ON "news_items"("startupId", "publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "research_papers_url_key" ON "research_papers"("url");

-- CreateIndex
CREATE INDEX "research_papers_startupId_idx" ON "research_papers"("startupId");

-- CreateIndex
CREATE INDEX "patents_startupId_idx" ON "patents"("startupId");

-- CreateIndex
CREATE UNIQUE INDEX "patents_startupId_familyId_key" ON "patents"("startupId", "familyId");

-- CreateIndex
CREATE INDEX "alumni_companies_formerStartupId_idx" ON "alumni_companies"("formerStartupId");

-- CreateIndex
CREATE UNIQUE INDEX "alumni_companies_formerStartupId_alumniName_companyName_key" ON "alumni_companies"("formerStartupId", "alumniName", "companyName");

-- CreateIndex
CREATE UNIQUE INDEX "collections_name_key" ON "collections"("name");

-- CreateIndex
CREATE INDEX "collection_startups_startupId_idx" ON "collection_startups"("startupId");

-- CreateIndex
CREATE INDEX "startup_metrics_snapshots_startupId_metric_capturedAt_idx" ON "startup_metrics_snapshots"("startupId", "metric", "capturedAt");

-- CreateIndex
CREATE INDEX "investor_portfolio_fundingRoundId_idx" ON "investor_portfolio"("fundingRoundId");

-- AddForeignKey
ALTER TABLE "investor_portfolio" ADD CONSTRAINT "investor_portfolio_fundingRoundId_fkey" FOREIGN KEY ("fundingRoundId") REFERENCES "funding_rounds"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "timeline_milestones" ADD CONSTRAINT "timeline_milestones_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ownership_entries" ADD CONSTRAINT "ownership_entries_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_leadership" ADD CONSTRAINT "startup_leadership_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "acquisitions" ADD CONSTRAINT "acquisitions_acquirerStartupId_fkey" FOREIGN KEY ("acquirerStartupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "investments" ADD CONSTRAINT "investments_investorId_fkey" FOREIGN KEY ("investorId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "competitors" ADD CONSTRAINT "competitors_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "news_items" ADD CONSTRAINT "news_items_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "patents" ADD CONSTRAINT "patents_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alumni_companies" ADD CONSTRAINT "alumni_companies_formerStartupId_fkey" FOREIGN KEY ("formerStartupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_startups" ADD CONSTRAINT "collection_startups_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "collections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collection_startups" ADD CONSTRAINT "collection_startups_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_metrics_snapshots" ADD CONSTRAINT "startup_metrics_snapshots_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;
