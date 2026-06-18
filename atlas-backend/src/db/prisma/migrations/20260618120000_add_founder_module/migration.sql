-- CreateTable
CREATE TABLE "founders" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "bio" TEXT,
    "linkedinUrl" TEXT,
    "twitterUrl" TEXT,
    "personalWebsite" TEXT,
    "currentRole" TEXT,
    "locationId" TEXT,
    "educationJson" JSONB,
    "careerHistoryJson" JSONB,
    "dataQualityScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "lastVerifiedAt" TIMESTAMP(3),
    "status" TEXT,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "founders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "startup_founders" (
    "startupId" TEXT NOT NULL,
    "founderId" TEXT NOT NULL,
    "roleTitle" TEXT,
    "startDate" DATE,
    "endDate" DATE,
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,
    "sourceClaimId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "startup_founders_pkey" PRIMARY KEY ("startupId","founderId")
);

-- CreateIndex
CREATE UNIQUE INDEX "founders_slug_key" ON "founders"("slug");

-- CreateIndex
CREATE INDEX "founders_locationId_idx" ON "founders"("locationId");

-- CreateIndex
CREATE INDEX "founders_dataQualityScore_idx" ON "founders"("dataQualityScore");

-- CreateIndex
CREATE INDEX "founders_fullName_idx" ON "founders"("fullName");

-- CreateIndex
CREATE INDEX "startup_founders_founderId_idx" ON "startup_founders"("founderId");

-- CreateIndex
CREATE INDEX "startup_founders_startupId_idx" ON "startup_founders"("startupId");

-- AddForeignKey
ALTER TABLE "founders" ADD CONSTRAINT "founders_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_founders" ADD CONSTRAINT "startup_founders_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_founders" ADD CONSTRAINT "startup_founders_founderId_fkey" FOREIGN KEY ("founderId") REFERENCES "founders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "startup_founders" ADD CONSTRAINT "startup_founders_sourceClaimId_fkey" FOREIGN KEY ("sourceClaimId") REFERENCES "SourceClaim"("id") ON DELETE SET NULL ON UPDATE CASCADE;
