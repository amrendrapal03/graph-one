-- Add product metadata and engagement fields required by the Products frontend.
ALTER TABLE "products"
ADD COLUMN "displayCategory" TEXT,
ADD COLUMN "useCases" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "savesCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "likesCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "commentsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "trendingRank" INTEGER,
ADD COLUMN "collectionsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "twitterUrl" TEXT,
ADD COLUMN "linkedinUrl" TEXT;

CREATE INDEX "products_displayCategory_idx" ON "products"("displayCategory");
CREATE INDEX "products_trendingRank_idx" ON "products"("trendingRank");
