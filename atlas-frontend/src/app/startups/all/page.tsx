// src/app/startups/all/page.tsx
export const runtime = "edge";
export const dynamic = "force-dynamic";

import { Suspense } from "react";
import { getAllStartups } from "@/data/fetchStartups";
import AllStartupsClient from "@/components/startups/AllStartupsClient";



// Server component — fetches data, passes to client component
export default async function AllStartupsPage() {
  const allStartups = await getAllStartups();

  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#FF5A5F] border-t-transparent animate-spin" />
          <p className="text-[14px] text-[#9CA3AF]">Loading startups...</p>
        </div>
      </div>
    }>
      <AllStartupsClient allStartups={allStartups} />
    </Suspense>
  );
}