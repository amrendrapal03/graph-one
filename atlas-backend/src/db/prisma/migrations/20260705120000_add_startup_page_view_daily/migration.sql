-- Daily startup profile page views (filled by POST /api/v1/startups/:slug/view)

CREATE TABLE "startup_page_view_daily" (
    "id" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "viewDate" DATE NOT NULL,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "startup_page_view_daily_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "startup_page_view_daily_startupId_viewDate_key" ON "startup_page_view_daily"("startupId", "viewDate");

CREATE INDEX "startup_page_view_daily_viewDate_idx" ON "startup_page_view_daily"("viewDate");

CREATE INDEX "startup_page_view_daily_startupId_viewDate_idx" ON "startup_page_view_daily"("startupId", "viewDate");

ALTER TABLE "startup_page_view_daily" ADD CONSTRAINT "startup_page_view_daily_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "Startup"("id") ON DELETE CASCADE ON UPDATE CASCADE;
