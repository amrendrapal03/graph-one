-- CreateEnum
CREATE TYPE "PricingModel" AS ENUM ('FREE', 'FREEMIUM', 'PAID', 'ENTERPRISE');

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "sourceId" TEXT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "about" TEXT,
    "website" TEXT,
    "logoUrl" TEXT,
    "category" TEXT,
    "pricingModel" "PricingModel",
    "launchDate" TIMESTAMP(3),
    "screenshotUrls" TEXT[] NOT NULL,
    "features" TEXT[] NOT NULL,
    "sourceUrl" TEXT,
    "confidenceScore" DOUBLE PRECISION,
    "rawValues" JSONB,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_alternatives" (
    "productFromId" TEXT NOT NULL,
    "productToId" TEXT NOT NULL,

    CONSTRAINT "product_alternatives_pkey" PRIMARY KEY ("productFromId", "productToId")
);

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");
CREATE INDEX "products_startupId_idx" ON "products"("startupId");
CREATE INDEX "products_sourceId_idx" ON "products"("sourceId");
CREATE INDEX "products_category_idx" ON "products"("category");
CREATE INDEX "products_pricingModel_idx" ON "products"("pricingModel");
CREATE INDEX "products_deletedAt_idx" ON "products"("deletedAt");

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_startupId_fkey"
  FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "products" ADD CONSTRAINT "products_sourceId_fkey"
  FOREIGN KEY ("sourceId") REFERENCES "Source"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "product_alternatives" ADD CONSTRAINT "product_alternatives_productFromId_fkey"
  FOREIGN KEY ("productFromId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "product_alternatives" ADD CONSTRAINT "product_alternatives_productToId_fkey"
  FOREIGN KEY ("productToId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
