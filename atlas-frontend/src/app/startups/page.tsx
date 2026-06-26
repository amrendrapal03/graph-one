// src/app/startups/page.tsx
export const runtime = "edge";
export const dynamic = "force-dynamic";

import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import StartupsHero from "@/components/startups/StartupsHero";
import TrendingSection from "@/components/startups/TrendingSection";
import FastestGrowingSection from "@/components/startups/FastestGrowingSection";
import EmergingStartups from "@/components/startups/EmergingStartups";
import BrowseByCategory from "@/components/startups/BrowseByCategory";
import ThreeColumnSections from "@/components/startups/ThreeColumnSection";
import UnicornsSection from "@/components/startups/UnicornsSections";
import FrontierLabsSection from "@/components/startups/FrontierLabsSection";
import OpenSourceLeadersSection from "@/components/startups/OpenSourceLeadersSection";
import CuratedCollectionsSection from "@/components/startups/CuratedCollectionsSection";
import NewAndExploreSection from "@/components/startups/NewAndExploreSection";
import NewsletterSection from "@/components/startups/NewsletterSection";
import { getAllStartups, getCategoryCounts } from "@/data/fetchStartups";
import { NEWLY_ADDED_EXTRA } from "@/data/startups";


export default async function StartupsPage() {
  // Fetch merged data — silently falls back to dummy if API fails
  const allStartups = await getAllStartups();
  const categoryCounts = getCategoryCounts(allStartups);

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <StartupsHero />
        <TrendingSection />
        <FastestGrowingSection />
        <EmergingStartups />

        {/* These two sections now get live data */}
        <BrowseByCategory allStartups={allStartups} categoryCounts={categoryCounts} />

        <ThreeColumnSections />
        <UnicornsSection />
        <FrontierLabsSection />
        <OpenSourceLeadersSection />
        <CuratedCollectionsSection />

        <NewAndExploreSection allStartups={allStartups} recentlyAdded={NEWLY_ADDED_EXTRA} />

        <NewsletterSection />
      </div>
      <Footer />
    </div>
  );
}