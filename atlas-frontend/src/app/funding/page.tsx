"use client";

import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { FundingPage } from "@/components/funding/FundingPage";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[200px] pt-[52px]">
        <FundingPage />
      </div>
      <Footer />
    </div>
  );
}