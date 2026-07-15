export const revalidate = 60;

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
import LatestJobsSection from "@/components/home/LatestJobsSection";
import { fetchHomepageData } from "@/data/fetchHomepage";

export default async function HomePage() {
  const data = await fetchHomepageData();
  console.log("homepage data keys:", Object.entries(data).map(([k,v]) => `${k}:${Array.isArray(v) ? v.length : v}`));
  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />
      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <HeroSection mostSearched={data.mostSearched} />
        <StatsSection stats={data.stats} />
        <div className="px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 max-w-[1600px] mx-auto">
          <TrendingStartups startups={data.trendingStartups} />
          <FundingRounds rounds={data.fundingRounds} />
          <FounderSpotlight founders={data.founders} />
          <HottestProducts products={data.products} />
          <TopInvestors investors={data.investors} />
          <NewsSection news={data.news} />
          <LatestJobsSection jobs={data.jobs} />

        </div>
      </div>
      <Footer />
    </div>
  );
}