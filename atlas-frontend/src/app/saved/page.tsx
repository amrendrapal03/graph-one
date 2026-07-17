"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { 
  Job, 
  JobRow, 
  TRENDING_JOBS, 
  ENGINEERING_JOBS, 
  PRODUCT_JOBS, 
  DESIGN_JOBS, 
  COMPANY_JOBS,
  getCompanyLogo,
  getJobSlug 
} from "../jobs/page";

export default function SavedJobsPage() {
  const router = useRouter();
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [apiJobs, setApiJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Fetch saved job IDs from localStorage
  const loadSavedJobs = () => {
    if (typeof window !== "undefined") {
      const saved = JSON.parse(localStorage.getItem("atlas_saved_jobs") || "[]");
      setSavedIds(saved);
    }
  };

  useEffect(() => {
    loadSavedJobs();
    window.addEventListener("storage", loadSavedJobs);
    return () => {
      window.removeEventListener("storage", loadSavedJobs);
    };
  }, []);

  // 2. Fetch all jobs from backend API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("https://graph-one-api.vcscorecard.workers.dev/api/v1/jobs");
        if (res.ok) {
          const json = await res.json();
          const data = json.jobs || json.data || [];
          setApiJobs(data);
        }
      } catch (err) {
        console.error("Failed to fetch jobs from API:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // 3. Helper to format salary
  const formatSalary = (min?: number | null, max?: number | null): string => {
    if (min && max) return `$${Math.round(min/1000)}k–$${Math.round(max/1000)}k`;
    if (min) return `$${Math.round(min/1000)}k+`;
    if (max) return `Up to $${Math.round(max/1000)}k`;
    return "$100k–$150k";
  };

  // 4. Map API jobs to standard Job format
  const mappedApiJobs: Job[] = useMemo(() => {
    return apiJobs.map((job: any) => ({
      id: job.id,
      title: job.title,
      company: job.startup?.name || "Unknown Startup",
      logo: getCompanyLogo(job.startup?.name || "Unknown Startup", job.startup?.logoUrl),
      logoUrl: job.startup?.logoUrl || null,
      description: job.description || null,
      requirements: job.requirements || null,
      companySlug: job.startup?.slug || null,
      workMode: job.isRemote ? "Remote" : "In office",
      location: job.location ? `${job.location.city || ''}, ${job.location.country}` : "Remote",
      salary: formatSalary(job.salaryMinUsd, job.salaryMaxUsd),
      postedTime: "today",
      slug: job.slug || getJobSlug(job.title, job.startup?.name || "", job.id),
      sourceUrl: job.sourceUrl
    }));
  }, [apiJobs]);

  // 5. Gather all static preseeded jobs
  const staticJobs: Job[] = useMemo(() => {
    const list: Job[] = [];
    TRENDING_JOBS.forEach(j => list.push(j));
    ENGINEERING_JOBS.forEach(j => list.push(j));
    PRODUCT_JOBS.forEach(j => list.push(j));
    DESIGN_JOBS.forEach(j => list.push(j));
    COMPANY_JOBS.forEach(c => {
      c.jobs.forEach(j => {
        list.push({
          id: j.id,
          title: j.title,
          company: c.name,
          logo: c.logo,
          workMode: j.location === "Remote" ? "Remote" : "In office",
          location: j.location,
          salary: j.salary,
          postedTime: j.postedTime,
          sourceUrl: j.sourceUrl
        });
      });
    });
    return list;
  }, []);

  // 6. Combine and filter all jobs by saved status
  const savedJobsList = useMemo(() => {
    const allJobs = [...mappedApiJobs, ...staticJobs];
    const seen = new Set<string>();
    const uniqueList: Job[] = [];
    
    allJobs.forEach(job => {
      if (savedIds.includes(job.id) && !seen.has(job.id)) {
        seen.add(job.id);
        uniqueList.push(job);
      }
    });
    
    return uniqueList;
  }, [mappedApiJobs, staticJobs, savedIds]);

  const handleRowClick = (job: Job) => {
    const slug = job.slug || getJobSlug(job.title, job.company, job.id);
    router.push(`/jobs/${slug}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />
      <div className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 md:px-8 py-8">
          
          {/* Header Card */}
          <div className="bg-white border border-[#eaecf0] rounded-2xl p-6 md:p-8 shadow-sm mb-6">
            <h1 className="text-[26px] font-black text-[#101828] tracking-tight">Saved Jobs</h1>
            <p className="text-[14px] text-[#475467] mt-1.5 font-medium">
              Manage and apply to your bookmarked AI and machine learning career opportunities.
            </p>
          </div>

          {/* Job List Container */}
          <div className="bg-white border border-[#eaecf0] rounded-2xl shadow-sm overflow-hidden">
            {isLoading ? (
              <div className="py-16 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#f2135d] mx-auto mb-3"></div>
                <span className="text-[13.5px] font-bold text-[#475467]">Retrieving saved opportunities...</span>
              </div>
            ) : savedJobsList.length > 0 ? (
              <div className="divide-y divide-[#f2f4f7] px-6">
                {savedJobsList.map((job, idx) => (
                  <JobRow 
                    key={job.id} 
                    job={job} 
                    isLast={idx === savedJobsList.length - 1}
                    onClick={() => handleRowClick(job)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center px-4">
                <div className="w-16 h-16 bg-[#fff0f2] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#ffd0db]">
                  <svg className="w-8 h-8 text-[#f2135d]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                </div>
                <h3 className="text-[16px] font-bold text-[#101828]">No saved jobs found</h3>
                <p className="text-[13.5px] text-[#475467] mt-1 max-w-[340px] mx-auto font-medium">
                  Bookmark jobs on the search dashboard or homepage to track them here.
                </p>
                <button 
                  onClick={() => router.push("/jobs")}
                  className="mt-5 h-10 px-5 bg-[#f2135d] hover:bg-[#db0f52] active:scale-[0.98] text-white text-[13px] font-extrabold rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  Explore Jobs
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
