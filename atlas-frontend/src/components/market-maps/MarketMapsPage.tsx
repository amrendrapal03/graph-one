import { Hero } from "@/components/market-maps/Hero";
import { DiscoverSection } from "@/components/market-maps/DiscoverSection";
import { EcosystemMap } from "@/components/market-maps/EcosystemMap";
import { FundingAndMarket } from "@/components/market-maps/FundingAndMarket";
import { Reports } from "@/components/market-maps/Reports";
import { MarketSignals } from "@/components/market-maps/MarketSignals";
import { CapitalIntelligenceSection } from "@/components/market-maps/CapitalIntelligenceSection";
import { FounderSpotlight } from "@/components/market-maps/FounderSpotlight";

export default function MarketMapsPage() {
  return (
    <div className="min-h-screen bg-white text-[#222]">
      <main>
        <Hero />
        <DiscoverSection />
        <FounderSpotlight />
        <EcosystemMap />
        <FundingAndMarket />
        <MarketSignals />
        <CapitalIntelligenceSection />
        <Reports />
      </main>
    </div>
  );
}