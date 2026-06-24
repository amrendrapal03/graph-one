-- AlterTable: add recruiter_last_active_at to Startup (B12)
ALTER TABLE "Startup" ADD COLUMN "recruiterLastActiveAt" TIMESTAMP(3);
