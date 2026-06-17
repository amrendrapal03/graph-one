"use client";

import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import MarketMapsPage from "@/components/market-maps/MarketMapsPage";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[250px] pt-[52px]">
        <MarketMapsPage />
      </div>
    </div>
  );
}