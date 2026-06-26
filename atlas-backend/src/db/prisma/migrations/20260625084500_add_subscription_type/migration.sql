-- CreateEnum
CREATE TYPE "SubscriptionType" AS ENUM ('WEEKLY_DIGEST', 'INSTANT_ALERT');

-- DropIndex
DROP INDEX "newsletter_subscriptions_email_key";

-- AlterTable
ALTER TABLE "newsletter_subscriptions" ADD COLUMN "type" "SubscriptionType" NOT NULL DEFAULT 'WEEKLY_DIGEST',
ADD COLUMN "preferences" JSONB;

-- CreateIndex
CREATE UNIQUE INDEX "newsletter_subscriptions_email_type_key" ON "newsletter_subscriptions"("email", "type");
