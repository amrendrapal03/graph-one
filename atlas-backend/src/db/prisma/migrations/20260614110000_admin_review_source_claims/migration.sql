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

-- CreateTable
CREATE TABLE "Source" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sourceType" TEXT NOT NULL,
    "rootUrl" TEXT,
    "credibilityScore" DECIMAL(4,3) NOT NULL DEFAULT 0.5,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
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

-- AddForeignKey
ALTER TABLE "SourceClaim" ADD CONSTRAINT "SourceClaim_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "Source"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdminReviewItem" ADD CONSTRAINT "AdminReviewItem_sourceClaimId_fkey" FOREIGN KEY ("sourceClaimId") REFERENCES "SourceClaim"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewAuditLog" ADD CONSTRAINT "ReviewAuditLog_reviewItemId_fkey" FOREIGN KEY ("reviewItemId") REFERENCES "AdminReviewItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
