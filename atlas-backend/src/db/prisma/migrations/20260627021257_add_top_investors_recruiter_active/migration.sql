-- AlterTable
ALTER TABLE "Startup" ADD COLUMN     "recruiterLastActiveAt" TIMESTAMP(3),
ADD COLUMN     "topInvestors" JSONB;
