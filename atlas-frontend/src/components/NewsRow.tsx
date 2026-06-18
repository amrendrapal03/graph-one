"use client";

import Link from "next/link";
import { NewsItem } from "@/data/news";
import { ALL_STARTUPS } from "@/data/startups";
import CompanyLogo from "@/components/ui/CompanyLogo";

interface NewsRowProps {
  item: NewsItem;
  rank: number;
}

function getSanitizedNewsLink(url: string, startupSlug: string, domain: string) {
  const lowerUrl = url.toLowerCase();
  const lowerDomain = domain.toLowerCase();

  const isDisallowed = 
    lowerDomain.includes("nextaitool") ||
    lowerDomain.includes("therundown") ||
    lowerDomain.includes("futurepedia") ||
    lowerDomain.includes("futuretools") ||
    lowerDomain.includes("thereisanaiforthat") ||
    lowerDomain.includes("newsletter") ||
    lowerDomain.includes("supertools") ||
    lowerDomain.includes("aitool");

  if (isDisallowed) {
    const s = ALL_STARTUPS.find((startup) => startup.slug === startupSlug);
    if (s && s.website) {
      const cleanWeb = s.website.startsWith("http") ? s.website : `https://${s.website}`;
      let cleanDom = s.website;
      try {
        cleanDom = new URL(cleanWeb).hostname.replace("www.", "");
      } catch (_) {}
      return { url: cleanWeb, domain: cleanDom };
    }
    const cleanWeb = `https://techcrunch.com/search/${encodeURIComponent(startupSlug || "AI")}`;
    return { url: cleanWeb, domain: "techcrunch.com" };
  }

  return { url, domain };
}

export default function NewsRow({ item, rank }: NewsRowProps) {
  const { url: cleanUrl, domain: cleanDomain } = getSanitizedNewsLink(item.url, item.startup_slug, item.domain);
  
  const logoProps = {
    logoInitial: cleanDomain.charAt(0).toUpperCase(),
    logoBg: "#FFFFFF",
    logoColor: "#FF385C",
    website: cleanDomain,
  };

  return (
    <div className="flex items-center p-3.5 hover:bg-[#FFF8F9]/30 transition-all duration-200 border-b border-[#EAEAEA]/60 last:border-b-0">
      
      {/* Serial Rank Number */}
      <div className="w-8 shrink-0 text-center font-bold text-sm text-[#717171]">
        {rank}
      </div>

      {/* Company Square Logo */}
      <div className="mr-3.5 shrink-0">
        <CompanyLogo
          name={item.startup_name}
          website={logoProps.website}
          logoInitial={logoProps.logoInitial}
          logoBg={logoProps.logoBg}
          logoColor={logoProps.logoColor}
          size={36}
          radius="8px"
          className="shrink-0 border border-[#EAEAEA]"
        />
      </div>

      {/* Content Column */}
      <div className="flex-grow min-w-0">
        
        {/* Title + Domain Link */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <Link
            href={`/comments/${item.comments_slug}`}
            className="text-[14px] md:text-[15px] font-bold text-[#222222] hover:text-[#FF385C] leading-snug transition-colors"
          >
            {item.title}
          </Link>
          
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-[11px] font-bold text-[#FF385C] hover:underline"
          >
            <span>{cleanDomain}</span>
            <svg
              className="w-2.5 h-2.5 ml-0.5 opacity-80"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
              />
            </svg>
          </a>
        </div>

        {/* Metadata Sub-row */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#717171] mt-1.5 font-medium select-none">
          {/* Category Badge */}
          <span className="bg-[#FFF0F2] border border-[#FF385C]/12 text-[#FF385C] text-[9.5px] font-extrabold px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider scale-95 origin-left">
            {item.category}
          </span>
          
          <span>{item.time}</span>
          
          <Link
            href={`/comments/${item.comments_slug}`}
            className="hover:text-[#FF385C] flex items-center space-x-1 font-bold transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 opacity-85"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48L4.5 20.25l3.25-1.083A8.961 8.961 0 0012 20.25z"
              />
            </svg>
            <span>{item.comments_count} comments</span>
          </Link>
        </div>

      </div>

    </div>
  );
}
