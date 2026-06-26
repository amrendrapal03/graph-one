export const runtime = "edge";
export const dynamic = "force-dynamic";

import nextDynamic from "next/dynamic";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { getAllStartups, getCategoryCounts } from "@/data/fetchStartups";
import type { NewEntry } from "@/data/startups";

const StartupsHero              = nextDynamic(() => import("@/components/startups/StartupsHero"));
const TrendingSection           = nextDynamic(() => import("@/components/startups/TrendingSection"));
const FastestGrowingSection     = nextDynamic(() => import("@/components/startups/FastestGrowingSection"));
const EmergingStartups          = nextDynamic(() => import("@/components/startups/EmergingStartups"));
const BrowseByCategory          = nextDynamic(() => import("@/components/startups/BrowseByCategory"));
const ThreeColumnSections       = nextDynamic(() => import("@/components/startups/ThreeColumnSection"));
const UnicornsSection           = nextDynamic(() => import("@/components/startups/UnicornsSections"));
const FrontierLabsSection       = nextDynamic(() => import("@/components/startups/FrontierLabsSection"));
const OpenSourceLeadersSection  = nextDynamic(() => import("@/components/startups/OpenSourceLeadersSection"));
const CuratedCollectionsSection = nextDynamic(() => import("@/components/startups/CuratedCollectionsSection"));
const NewAndExploreSection      = nextDynamic(() => import("@/components/startups/NewAndExploreSection"));
const NewsletterSection         = nextDynamic(() => import("@/components/startups/NewsletterSection"));

const NEWLY_ADDED_EXTRA: NewEntry[] = [
  { id:"letta",          name:"Letta",          slug:"letta",          website:"letta.ai",           logoInitial:"L", logoBg:"#F57C00", logoColor:"#FFFFFF", category:"AI Agents",       badgeColor:"orange", addedDaysAgo:1 },
  { id:"wordware",       name:"Wordware",       slug:"wordware",       website:"wordware.ai",        logoInitial:"W", logoBg:"#4F46E5", logoColor:"#FFFFFF", category:"AI Agents",       badgeColor:"indigo", addedDaysAgo:2 },
  { id:"lovable",        name:"Lovable",        slug:"lovable",        website:"lovable.dev",        logoInitial:"L", logoBg:"#EC4899", logoColor:"#FFFFFF", category:"AI Coding",       badgeColor:"pink",   addedDaysAgo:2 },
  { id:"phind",          name:"Phind",          slug:"phind",          website:"phind.com",          logoInitial:"P", logoBg:"#0984E3", logoColor:"#FFFFFF", category:"AI Search",       badgeColor:"teal",   addedDaysAgo:3 },
  { id:"exa-ai",         name:"Exa AI",         slug:"exa-ai",         website:"exa.ai",             logoInitial:"E", logoBg:"#7C3AED", logoColor:"#FFFFFF", category:"AI Search",       badgeColor:"purple", addedDaysAgo:4 },
  { id:"h-company",      name:"H Company",      slug:"h-company",      website:"hcompany.ai",        logoInitial:"H", logoBg:"#2C3E50", logoColor:"#FFFFFF", category:"AI Agents",       badgeColor:"gray",   addedDaysAgo:4 },
  { id:"apollo-research",name:"Apollo Research",slug:"apollo-research",website:"apolloresearch.ai",  logoInitial:"A", logoBg:"#2C3E50", logoColor:"#FFFFFF", category:"AI Safety",       badgeColor:"indigo", addedDaysAgo:5 },
  { id:"windsurf",       name:"Windsurf",       slug:"windsurf",       website:"windsurf.com",       logoInitial:"W", logoBg:"#0984E3", logoColor:"#FFFFFF", category:"AI Coding",       badgeColor:"blue",   addedDaysAgo:7 },
  { id:"runway",         name:"Runway",         slug:"runway",         website:"runwayml.com",       logoInitial:"R", logoBg:"#1A1A2E", logoColor:"#FFFFFF", category:"AI Video",        badgeColor:"purple", addedDaysAgo:8 },
  { id:"granola",        name:"Granola",        slug:"granola",        website:"granola.ai",         logoInitial:"G", logoBg:"#16A34A", logoColor:"#FFFFFF", category:"AI Productivity", badgeColor:"green",  addedDaysAgo:9 },
];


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