-- AlterTable: add recruiter_last_active_at to startups (B12)
ALTER TABLE "startups" ADD COLUMN "recruiter_last_active_at" TIMESTAMP(3);
