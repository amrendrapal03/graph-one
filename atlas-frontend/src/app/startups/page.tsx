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

export default function StartupsPage() {
  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>

        {/* ─── SECTION 1: HERO ──────────────────────────────────── */}
        <StartupsHero />

        {/* ─── Remaining sections will be added here one by one ─── */}
        <TrendingSection />
        <FastestGrowingSection/>
        <EmergingStartups />
        <BrowseByCategory/>
        <ThreeColumnSections/>
        <UnicornsSection/>
        <FrontierLabsSection/>
        <OpenSourceLeadersSection/>
        <CuratedCollectionsSection/>
        <NewAndExploreSection/>
        <NewsletterSection/>
      </div>
      <Footer/>
    </div>
    
  );
}