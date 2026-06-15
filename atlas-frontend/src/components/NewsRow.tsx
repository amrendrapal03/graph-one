"use client";

import Link from "next/link";
import { useState } from "react";
import { NewsItem } from "@/data/news";
import { ALL_STARTUPS } from "@/data/startups";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { useSignals } from "@/context/SignalContext";

const getTagStyle = (tag: string) => {
  const normalized = tag.toLowerCase();
  if (
    normalized.includes("model") ||
    normalized.includes("reasoning") ||
    normalized.includes("llama") ||
    normalized.includes("agent") ||
    normalized.includes("control") ||
    normalized.includes("tool") ||
    normalized.includes("claude") ||
    normalized.includes("user-submitted")
  ) {
    return "border-airbnb-pink/20 text-[#FF385C] bg-[#FF385C]/5";
  }
  return "border-[#EAEAEA] text-[#717171] bg-[#F7F7F7]";
};

interface NewsRowProps {
  item: NewsItem;
  rank: number;
}

export default function NewsRow({ item, rank }: NewsRowProps) {
  const { upvoteSignal } = useSignals();
  const [voteType, setVoteType] = useState<"none" | "up" | "down">("none");
  const [showSummary, setShowSummary] = useState(false);

  const handleUpvote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (voteType === "up") {
      setVoteType("none");
    } else {
      setVoteType("up");
      upvoteSignal(item.id);
    }
  };

  const handleDownvote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (voteType === "down") {
      setVoteType("none");
    } else {
      setVoteType("down");
    }
  };

  const currentScore = item.upvotes + (voteType === "up" ? 1 : voteType === "down" ? -1 : 0);

  const s = ALL_STARTUPS.find((startup) => startup.slug === item.startup_slug);

  return (
    <div className="flex items-start p-4 hover:bg-[#FFF8F9]/30 transition-all duration-200 border-b border-[#EAEAEA]/60 last:border-b-0">
      {/* Rank Number with Up/Down Vote Arrows (no surrounding box) */}
      <div className="flex flex-col items-center justify-center mr-4 select-none shrink-0 w-6 text-center">
        {/* Upvote Arrow */}
        <button
          onClick={handleUpvote}
          className={`transition-colors cursor-pointer p-0.5 flex items-center justify-center rounded hover:bg-[#F7F7F7] ${
            voteType === "up" ? "text-[#FF385C] scale-110" : "text-[#717171]/40 hover:text-[#222222]"
          }`}
          title="Upvote"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 11-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" />
          </svg>
        </button>

        {/* Rank Number */}
        <span className={`text-[13px] font-extrabold my-0.5 transition-colors ${
          voteType === "up" ? "text-[#FF385C] font-black" : voteType === "down" ? "text-[#222222] font-black" : "text-[#222222]/70"
        }`}>
          {rank}
        </span>

        {/* Downvote Arrow */}
        <button
          onClick={handleDownvote}
          className={`transition-colors cursor-pointer p-0.5 flex items-center justify-center rounded hover:bg-[#F7F7F7] ${
            voteType === "down" ? "text-[#222222] scale-110" : "text-[#717171]/40 hover:text-[#222222]"
          }`}
          title="Downvote"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-grow">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <Link
            href={`/comments/${item.comments_slug}`}
            className="text-sm sm:text-base font-semibold text-[#222222] hover:text-[#FF385C] leading-snug"
          >
            {item.title}
          </Link>
          <span className="text-xs text-[#717171]/60 font-normal">
            ({item.domain})
          </span>
        </div>

        
        {/* Tags Row */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`text-[9px] border rounded-md px-1.5 py-0.5 font-bold uppercase tracking-wider scale-95 origin-left transition-colors ${getTagStyle(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#717171] mt-2.5 font-medium">
          <span className="font-extrabold text-[#222222]">
            {currentScore} points
          </span>
          <span>•</span>
          {s && (
            <>
              <Link
                href={`/startups/${item.startup_slug}`}
                className="bg-[#FF385C]/5 hover:bg-[#FF385C]/10 text-[#FF385C] px-2.5 py-0.5 rounded-full font-bold border border-[#FF385C]/10 transition-colors flex items-center space-x-1"
              >
                <CompanyLogo
                  name={s.name}
                  website={s.website}
                  logoInitial={s.logoInitial}
                  logoBg={s.logoBg}
                  logoColor={s.logoColor}
                  size={14}
                  radius="3px"
                  className="shrink-0"
                />
                <span>{item.startup_name}</span>
              </Link>
              <span>•</span>
            </>
          )}
          <span>{item.time}</span>

          <span>•</span>
          <Link
            href={`/comments/${item.comments_slug}`}
            className="hover:text-airbnb-pink flex items-center space-x-1 font-bold"
          >
            <svg
              className="w-3.5 h-3.5 mr-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.684 10.742a3 3 0 005.12 0m-9 5.143V17c0 .414.336.75.75.75h13a.75.75 0 00.75-.75v-1.115c0-2.204-1.786-3.99-3.99-3.99H7.674c-2.204 0-3.99 1.786-3.99 3.99z"
              />
            </svg>
            <span>{item.comments_count} comments</span>
          </Link>
          {item.summary && (
            <>
              <span>•</span>
              <button
                onClick={() => setShowSummary(!showSummary)}
                className="hover:text-airbnb-pink flex items-center space-x-1 font-bold cursor-pointer transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 mr-0.5 text-airbnb-gray/50 hover:text-airbnb-pink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>
                <span>{showSummary ? "Hide Summary ▴" : "Summary ▾"}</span>
              </button>
            </>
          )}
        </div>

        {/* Collapsible summary blurb */}
        {showSummary && item.summary && (
          <div className="mt-3 p-3.5 bg-gradient-to-r from-airbnb-bg to-white border border-airbnb-border-light rounded-xl text-xs text-airbnb-charcoal leading-relaxed animate-fadeIn border-l-2 border-l-airbnb-pink/50 shadow-sm">
            <p className="font-medium text-airbnb-charcoal/90">{item.summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
