import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import TrendingStartups from "@/components/home/TrendingStartups";
import FundingRounds from "@/components/home/FundingRounds";
import FounderSpotlight from "@/components/home/FounderSpotlight";
import HottestProducts from "@/components/home/HottestProducts";
import TopInvestors from "@/components/home/TopInvestors";
import NewsSection from "@/components/home/NewsSection";
import JobsAndResearch from "@/components/home/LatestJobsSection";
import FooterCTA from "@/components/home/FooterCTA";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />
      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <HeroSection />
        <StatsSection />
        <div className="px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 max-w-[1600px] mx-auto">
          <TrendingStartups />
          <FundingRounds />
          <FounderSpotlight />
          <HottestProducts />
          <TopInvestors />
          <NewsSection />
          <JobsAndResearch />
          <FooterCTA />
        </div>
      </div>
      <Footer />
    </div>
  );
}