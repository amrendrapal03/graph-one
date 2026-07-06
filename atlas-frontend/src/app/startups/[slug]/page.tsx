// src/app/startups/[slug]/page.tsx

import { notFound } from "next/navigation";
import { getCompanyProfileWithFallback } from "@/data/fetchCompanyProfile";
import CompanyOverview from "@/components/company/CompanyOverview";
import CompanyTimeline from "@/components/company/CompanyTimeline";
import FundingOwnershipSection from "@/components/company/FundingOwnershipSection";
import LeadershipSection from "@/components/company/LeadershipSection";
import AcquisitionsSection from "@/components/company/AcquisitionsSection";
import EcosystemGraph from "@/components/company/EcosystemGraph";
import LatestNewsSection from "@/components/company/LatestNewsSection";
import OpenJobsSection from "@/components/company/OpenJobsSection";
import CompetitorAndCollectionSection from "@/components/company/CompetitorAndCollectionSection";
import AlumniAndSimilarSection from "@/components/company/AlumniAndSimilarSection";
import ProductsAndInvestments from "@/components/company/ProductsAndInvestments";
import ResearchPapersSection from "@/components/company/ResearchPapersSection";
import InvestorsAndPatentSection from "@/components/company/InvestorsAndPatentSection";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";

// ISR: revalidate every 5 minutes so the page auto-updates as backend data
// is populated — no redeploy needed. Pairs with the revalidate: 300 in
// fetchCompanyProfile.ts so both the page and the fetch cache stay in sync.
export const revalidate = 300;
export const runtime = "edge";

type PageProps = { params: Promise<{ slug: string }> };

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params;

  // Fetch chain: live API → dummy data → notFound()
  const profile = await getCompanyProfileWithFallback(slug);
  if (!profile) notFound();

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      <div className="lg:pl-[200px] pt-[56px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <main style={{ padding: "0 24px 40px" }} className="company-page-main">
          <style>{`
            /* ── Funding/Ownership + Acquisitions row ── */
            .funding-acq-grid {
              display: grid;
              grid-template-columns: 1fr 460px;
              gap: 16px;
              margin-top: 24px;
              align-items: start;
            }

            /* ── News + Jobs + Research row ── */
            .news-jobs-research-grid {
              display: grid;
              grid-template-columns: 1fr 1fr 1fr;
              gap: 20px;
              margin-top: 24px;
              align-items: stretch;
            }

            /* ── Tablet ── */
            @media (max-width: 1100px) {
              .funding-acq-grid { grid-template-columns: 1fr !important; }
              .news-jobs-research-grid { grid-template-columns: 1fr 1fr !important; }
            }

            /* ── Phone ── */
            @media (max-width: 640px) {
              .company-page-main { padding: 0 12px 32px !important; }
              .news-jobs-research-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
              .funding-acq-grid { gap: 16px !important; }
            }
          `}</style>

          <CompanyOverview data={profile.overview} />

{profile.timeline?.length > 0 && (
  <CompanyTimeline data={profile.timeline} />
)}

{(profile.fundingRounds?.length > 0 || profile.ownership?.length > 0) && (
  <div
    className={profile.acquisitions?.length > 0 ? "funding-acq-grid" : ""}
    style={!profile.acquisitions?.length ? { marginTop: 24 } : {}}
  >
    <FundingOwnershipSection
      fundingRounds={profile.fundingRounds ?? []}
      fundingStats={profile.fundingStats}
      ownership={profile.ownership ?? []}
      companyLogoUrl={profile.overview.logoUrl}
      companyName={profile.overview.name}
    />
    {profile.acquisitions?.length > 0 && (
      <AcquisitionsSection data={profile.acquisitions} />
    )}
  </div>
)}

{profile.leadership?.length > 0 && (
  <LeadershipSection
    data={profile.leadership.map((p) => ({
      name: p.name,
      role: p.role,
      image: p.photoUrl,
    }))}
  />
)}

{(profile.investors?.length > 0 || (profile.patentStats && profile.patentStats.totalPatents > 0)) && (
  <InvestorsAndPatentSection
    investors={profile.investors ?? []}
    patentStats={profile.patentStats}
    patentTrend={profile.patentTrend ?? []}
    patentStatus={profile.patentStatus ?? []}
  />
)}

{(profile.products?.length > 0 || profile.investments?.length > 0) && (
  <ProductsAndInvestments
    products={profile.products ?? []}
    investments={profile.investments ?? []}
  />
)}

{profile.ecosystemNodes?.length > 0 && (
  <EcosystemGraph
  nodes={profile.ecosystemNodes}
  companyName={profile.overview.name}
  companyLogoUrl={
    profile.overview.logoUrl ||
    `https://www.google.com/s2/favicons?domain=${profile.overview.website?.replace(/https?:\/\//, "").replace(/\/$/, "")}&sz=128`
  }
/>
)}

{(profile.news?.length > 0 || profile.jobs?.length > 0 || profile.researchPapers?.length > 0) && (
  <div className="news-jobs-research-grid">
    {profile.news?.length > 0 && <LatestNewsSection news={profile.news} />}
    {profile.jobs?.length > 0 && <OpenJobsSection jobs={profile.jobs} />}
    {profile.researchPapers?.length > 0 && <ResearchPapersSection papers={profile.researchPapers} />}
  </div>
)}

{(profile.competitors?.length > 0 || profile.collections?.length > 0) && (
  <div style={{ marginTop: 24 }}>
    <CompetitorAndCollectionSection
      competitors={profile.competitors ?? []}
      collections={profile.collections ?? []}
      companyName={profile.overview.name}
    />
  </div>
)}

{(profile.alumniCompanies?.length > 0 || profile.similarCompanies?.length > 0) && (
  <AlumniAndSimilarSection
    alumniCompanies={profile.alumniCompanies ?? []}
    similarCompanies={profile.similarCompanies ?? []}
  />
)}
        </main>
      </div>

      <Footer />
    </div>
  );
}