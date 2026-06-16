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

-- CreateIndex
CREATE UNIQUE INDEX "Startup_slug_key" ON "Startup"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Startup_websiteUrl_key" ON "Startup"("websiteUrl");

-- CreateIndex
CREATE INDEX "Startup_primaryCategoryId_idx" ON "Startup"("primaryCategoryId");

-- CreateIndex
CREATE INDEX "Startup_hqLocationId_idx" ON "Startup"("hqLocationId");
