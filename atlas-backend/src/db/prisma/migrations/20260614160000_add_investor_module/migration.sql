-- CreateEnum
CREATE TYPE "InvestorType" AS ENUM ('VENTURE_CAPITAL', 'ANGEL', 'CORPORATE_VC', 'HEDGE_FUND', 'FAMILY_OFFICE', 'ACCELERATOR', 'GOVERNMENT', 'OTHER');

-- CreateEnum
CREATE TYPE "FundingParticipantRole" AS ENUM ('LEAD', 'PARTICIPANT', 'ANGEL', 'STRATEGIC');

-- CreateEnum
CREATE TYPE "FundingRoundType" AS ENUM ('PRE_SEED', 'SEED', 'SERIES_A', 'SERIES_B', 'SERIES_C', 'SERIES_D', 'SERIES_E', 'SERIES_F', 'GROWTH', 'DEBT', 'GRANT', 'ACQUISITION', 'IPO', 'OTHER');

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

-- AddForeignKey
ALTER TABLE "Startup" ADD CONSTRAINT "Startup_hqLocationId_fkey" FOREIGN KEY ("hqLocationId") REFERENCES "locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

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
