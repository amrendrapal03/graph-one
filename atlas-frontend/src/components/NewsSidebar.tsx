"use client";

import Link from "next/link";
import { ALL_STARTUPS } from "@/data/startups";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignals } from "@/context/SignalContext";

export default function Sidebar() {
  const router = useRouter();
  const { news, setSearchTerm } = useSignals();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      router.push("/newsletter");
    }
  };

  // Compile top 5 trending tags from news dataset
  const tagCounts: { [key: string]: number } = {};
  news.forEach((item) => {
    if (item.tags) {
      item.tags.forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    }
  });

  const trendingTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const trendingStartups = ALL_STARTUPS.filter((s) => s.isTrending).slice(0, 5);

  return (
    <aside className="col-span-1 space-y-8 w-full">
      {/* Trending Tags Widget */}
      <div className="bg-white border border-airbnb-border-light rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="mb-4 pb-2.5 border-b border-airbnb-bg">
          <h3 className="font-bold text-base text-airbnb-charcoal">Trending Tags</h3>
          <p className="text-[11px] text-airbnb-gray mt-0.5">Select a tag to filter signals in real-time</p>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {trendingTags.map(([tag, count]) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="text-[11px] border border-airbnb-border hover:border-airbnb-pink hover:text-airbnb-pink rounded-lg px-2.5 py-1.5 font-bold transition-all bg-airbnb-bg hover:bg-white cursor-pointer"
            >
              #{tag} <span className="text-airbnb-gray font-normal">({count})</span>
            </button>
          ))}
          {trendingTags.length > 0 && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-[11px] text-airbnb-pink hover:text-airbnb-pink-hover font-bold px-2 py-1.5 cursor-pointer transition-colors"
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      {/* Trending Startups Widget */}
      <div className="bg-white border border-airbnb-border-light rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-airbnb-bg">
          <h3 className="font-bold text-base text-airbnb-charcoal">Trending Startups</h3>
          <Link href="/startups" className="text-xs font-bold text-airbnb-pink hover:text-airbnb-pink-hover transition-colors">
            View All
          </Link>
        </div>
        <div className="space-y-2">
          {trendingStartups.map((s) => (
            <Link
              key={s.slug}
              href={`/startups/${s.slug}`}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-airbnb-bg transition-all border border-transparent hover:border-airbnb-border-light"
            >
              <div className="flex items-center space-x-3">
                <CompanyLogo
                  name={s.name}
                  website={s.website}
                  logoInitial={s.logoInitial}
                  logoBg={s.logoBg}
                  logoColor={s.logoColor}
                  size={24}
                  radius="6px"
                  className="shrink-0"
                />
                <div>
                  <h4 className="text-sm font-semibold text-airbnb-charcoal">{s.name}</h4>
                  <p className="text-xs text-airbnb-gray">{s.totalFunding} total</p>
                </div>
              </div>
              <svg className="w-4 h-4 text-airbnb-gray" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Crawler Ingest Logs Widget */}
      <div className="bg-white border border-airbnb-border-light rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-airbnb-bg">
          <h3 className="font-bold text-base text-airbnb-charcoal">Crawler Signals Ingestion</h3>
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
        </div>
        <div className="bg-[#FCF9F9] text-airbnb-charcoal font-mono text-[10px] p-4 rounded-xl space-y-1.5 border border-airbnb-border-light shadow-inner h-36 overflow-y-auto">
          <div><span className="text-[#1E40AF] font-bold">[INFO]</span> <span className="text-airbnb-gray">crawler_agent:</span> initialized</div>
          <div><span className="text-[#1E40AF] font-bold">[INFO]</span> <span className="text-airbnb-gray">crawling:</span> https://arxiv.org/list/cs.AI</div>
          <div><span className="text-[#1B5E20] font-bold">[SUCCESS]</span> <span className="text-airbnb-gray">found paper:</span> SSM vs Transformers</div>
          <div><span className="text-[#1E40AF] font-bold">[INFO]</span> <span className="text-airbnb-gray">classifying:</span> Category &rarr; Research</div>
          <div><span className="text-[#B45309] font-bold">[WARN]</span> <span className="text-airbnb-gray">rate_limit:</span> sleeping for 200ms...</div>
          <div><span className="text-[#1B5E20] font-bold">[SUCCESS]</span> <span className="text-airbnb-gray">ingested:</span> codestral mamba news</div>
        </div>
        <div className="mt-4 text-center">
          <Link href="/logs" className="text-xs font-bold text-airbnb-pink hover:text-airbnb-pink-hover transition-colors">
            Open Live Log Console
          </Link>
        </div>
      </div>

      {/* Weekly newsletter subscription widget */}
      <div className="bg-white border border-airbnb-border-light rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <h3 className="font-bold text-base text-airbnb-charcoal mb-2">Weekly Signal Recap</h3>
        <p className="text-xs text-airbnb-gray mb-4">Get the weekly recap of the fastest growing AI startups, valuations, and funding rounds.</p>
        <form onSubmit={handleSubscribe} className="space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full text-sm border border-airbnb-border focus:border-airbnb-pink focus:ring-1 focus:ring-airbnb-pink rounded-xl px-4 py-3 bg-airbnb-bg focus:outline-none transition-all"
          />
          <button type="submit" className="w-full bg-airbnb-pink hover:bg-airbnb-pink-hover text-white font-bold text-sm py-3 rounded-xl transition-all shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
            Subscribe
          </button>
        </form>
      </div>
    </aside>
  );
}
