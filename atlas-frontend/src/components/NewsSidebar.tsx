"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignals } from "@/context/SignalContext";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { ALL_STARTUPS } from "@/data/startups";

export default function NewsSidebar() {
  const router = useRouter();
  const { setSearchTerm } = useSignals();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      router.push("/newsletter");
    }
  };

  // Static tags list matching the HR design exactly
  const trendingTags = [
    { label: "Large Language Models", count: 120, term: "llm" },
    { label: "AI Models", count: 97, term: "models" },
    { label: "Open Source", count: 88, term: "open source" },
    { label: "Funding & Deals", count: 74, term: "funding" },
    { label: "AI Research", count: 61, term: "research" },
    { label: "Generative AI", count: 60, term: "generative" },
    { label: "Multimodal", count: 45, term: "multimodal" },
    { label: "Machine Learning", count: 44, term: "machine learning" },
    { label: "LLM", count: 39, term: "llm" }
  ];

  // Specific startups matching the HR design exactly
  const trendingStartups = [
    { name: "OpenAI", desc: "Building safe AGI", slug: "openai", website: "openai.com" },
    { name: "Anthropic", desc: "AI research company", slug: "anthropic", website: "anthropic.com" },
    { name: "Perplexity", desc: "AI search engine", slug: "perplexity", website: "perplexity.ai" },
    { name: "Midjourney", desc: "AI image generation", slug: "midjourney", website: "midjourney.com" },
    { name: "Cursor", desc: "AI code editor", slug: "cursor", website: "cursor.com" }
  ];

  return (
    <aside className="col-span-1 space-y-6 w-full max-w-sm select-none">
      
      {/* Trending Tags Widget */}
      <div className="bg-white border border-[#EBEBEB] rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-[14px] text-[#222222]">Trending Tags</h3>
          <button
            onClick={() => setSearchTerm("")}
            className="text-[11px] font-bold text-[#FF385C] hover:underline cursor-pointer"
          >
            View all
          </button>
        </div>
        <div className="space-y-2.5">
          {trendingTags.map((tag) => (
            <button
              key={tag.label}
              onClick={() => setSearchTerm(tag.term)}
              className="flex items-center w-full text-left group transition-colors cursor-pointer"
            >
              {/* Tag Bullet Icon */}
              <svg
                className="w-3.5 h-3.5 mr-2.5 text-[#FF385C] shrink-0 transition-transform group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581a2.25 2.25 0 003.182 0l4.318-4.318a2.25 2.25 0 000-3.182L11.159 3.659A2.25 2.25 0 009.568 3z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 7.5h.008v.008H6V7.5z" />
              </svg>
              <span className="text-[12.5px] font-semibold text-[#484848] group-hover:text-[#FF385C] transition-colors leading-tight">
                {tag.label} <span className="text-[#9CA3AF] font-normal ml-0.5">({tag.count})</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Startups Widget */}
      <div className="bg-white border border-[#EBEBEB] rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-[14px] text-[#222222]">Trending Startups</h3>
          <Link
            href="/startups"
            className="text-[11px] font-bold text-[#FF385C] hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {trendingStartups.map((startup) => {
            const registered = ALL_STARTUPS.find((s) => s.slug === startup.slug);
            const logoProps = registered ? {
              logoInitial: registered.logoInitial,
              logoBg: registered.logoBg,
              logoColor: registered.logoColor,
            } : {
              logoInitial: startup.name.charAt(0),
              logoBg: "#F7F7F7",
              logoColor: "#717171",
            };

            return (
              <a
                key={startup.slug}
                href={registered ? `/startups/${startup.slug}` : `https://${startup.website}`}
                target={registered ? undefined : "_blank"}
                rel={registered ? undefined : "noopener noreferrer"}
                className="flex items-center justify-between p-2.5 rounded-xl border border-transparent hover:border-[#EBEBEB] hover:bg-[#F7F7F7]/40 transition-all group"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <CompanyLogo
                    name={startup.name}
                    website={startup.website}
                    logoInitial={logoProps.logoInitial}
                    logoBg={logoProps.logoBg}
                    logoColor={logoProps.logoColor}
                    size={28}
                    radius="6px"
                    className="shrink-0 border border-[#EAEAEA]"
                  />
                  <div className="min-w-0">
                    <h4 className="text-[12.5px] font-bold text-[#222222] leading-tight truncate">
                      {startup.name}
                    </h4>
                    <p className="text-[11px] text-[#717171] leading-tight truncate mt-0.5">
                      {startup.desc}
                    </p>
                  </div>
                </div>
                
                {/* External link pointer */}
                <svg
                  className="w-3.5 h-3.5 text-[#CCCCCC] group-hover:text-[#FF385C] transition-colors shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
              </a>
            );
          })}
        </div>
      </div>

      {/* Newsletter Subscription Widget */}
      <div className="bg-white border border-[#EBEBEB] rounded-2xl p-5 shadow-sm flex flex-col items-center text-center">
        {/* Newsletter Icon */}
        <div className="w-10 h-10 rounded-full bg-[#FFF0F2] flex items-center justify-center text-[#FF385C] mb-3 border border-[#FF385C]/5">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
            />
          </svg>
        </div>
        <h3 className="font-bold text-[14px] text-[#222222] mb-1">Newsletter</h3>
        <p className="text-[11.5px] text-[#717171] leading-normal mb-4 px-2">
          Get the best AI news delivered to your inbox, daily.
        </p>
        <form onSubmit={handleSubscribe} className="w-full space-y-2.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full text-xs border border-[#DDDDDD] focus:border-[#FF385C] focus:ring-1 focus:ring-[#FF385C]/10 rounded-xl px-3.5 py-3 focus:outline-none transition-all placeholder-[#9CA3AF] bg-[#F7F7F7]/30"
          />
          <button
            type="submit"
            className="w-full bg-[#FF385C] hover:bg-[#E31C5F] text-white font-bold text-xs py-3 rounded-xl transition-colors cursor-pointer shadow-[0_1px_2px_rgba(255,56,92,0.08)]"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Daily Digest Widget */}
      <div className="bg-white border border-[#EBEBEB] rounded-2xl p-5 shadow-sm flex flex-col items-center text-center">
        {/* Calendar Icon */}
        <div className="w-10 h-10 rounded-full bg-[#FFF0F2] flex items-center justify-center text-[#FF385C] mb-3 border border-[#FF385C]/5">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z"
            />
          </svg>
        </div>
        <h3 className="font-bold text-[14px] text-[#222222] mb-1">Daily Digest</h3>
        <p className="text-[11.5px] text-[#717171] leading-normal mb-4 px-2">
          Your daily summary of top AI news and updates.
        </p>
        <Link
          href="/newsletter"
          className="w-full bg-[#FFF0F2] hover:bg-[#FFE0E4] text-[#FF385C] font-bold text-xs py-3 rounded-xl transition-colors text-center border border-[#FF385C]/8"
        >
          View Today's Digest
        </Link>
      </div>

    </aside>
  );
}
