"use client";

import Link from "next/link";
import { useState } from "react";
import LeftSidebar from "@/components/layout/Sidebar"; // Main left navigation sidebar
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { useSignals } from "@/context/SignalContext";
import { useRouter } from "next/navigation";

export default function SubmitPage() {
  const { addSignal } = useSignals();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("Models");
  const [entity, setEntity] = useState("openai");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title && url) {
      setSubmitting(true);
      try {
        await addSignal(title, url, category, entity);
      } catch (err) {
        console.error(err);
      } finally {
        setSubmitting(false);
        router.push("/news");
      }
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <LeftSidebar />
      <TopBar />

      {/* Main content — offset by sidebar on desktop */}
      <div className="lg:pl-[250px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="px-6 lg:px-10 py-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Left Side: Interactive Glassmorphic Form Card (2/3 width) */}
              <div className="lg:col-span-2 bg-white/80 backdrop-blur border border-[#EAEAEA] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#222222]">Submit a New AI Signal</h2>
                  <p className="text-xs text-[#717171] mt-1">
                    Found a new model release, seed round, or breakthrough paper? Add it to the Atlas Intelligence graph.
                  </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  <div className="space-y-1">
                    <label className="block text-xs uppercase font-extrabold tracking-widest text-[#717171]">
                      Signal Title / Headline
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. OpenAI releases Advanced Voice Mode coding agent"
                      className="w-full text-sm border border-[#DDDDDD] focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/15 rounded-xl px-4 py-3 bg-[#F7F7F7]/60 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs uppercase font-extrabold tracking-widest text-[#717171]">
                      Source URL
                    </label>
                    <input
                      type="url"
                      required
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.com/blog/announcement"
                      className="w-full text-sm border border-[#DDDDDD] focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/15 rounded-xl px-4 py-3 bg-[#F7F7F7]/60 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs uppercase font-extrabold tracking-widest text-[#717171]">
                        Primary Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full text-sm border border-[#DDDDDD] focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/15 rounded-xl px-4 py-3 bg-[#F7F7F7]/60 focus:bg-white focus:outline-none transition-all"
                      >
                        <option>Models</option>
                        <option>Tools</option>
                        <option>Research</option>
                        <option>Funding</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs uppercase font-extrabold tracking-widest text-[#717171]">
                        Associated Entity
                      </label>
                      <select
                        value={entity}
                        onChange={(e) => setEntity(e.target.value)}
                        className="w-full text-sm border border-[#DDDDDD] focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/15 rounded-xl px-4 py-3 bg-[#F7F7F7]/60 focus:bg-white focus:outline-none transition-all"
                      >
                        <option value="openai">OpenAI</option>
                        <option value="anthropic">Anthropic</option>
                        <option value="cursor">Cursor</option>
                        <option value="perplexity">Perplexity</option>
                        <option value="elevenlabs">ElevenLabs</option>
                        <option value="scale">Scale AI</option>
                        <option value="mistral">Mistral AI</option>
                        <option value="meta">Meta AI</option>
                        <option value="xai">xAI</option>
                        <option value="deepseek">DeepSeek</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs uppercase font-extrabold tracking-widest text-[#717171]">
                      Brief Editorial Context (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Provide a quick sentence explaining the significance of this signal..."
                      className="w-full text-sm border border-[#DDDDDD] focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/15 rounded-xl px-4 py-3 bg-[#F7F7F7]/60 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#F7F7F7]">
                    <Link
                      href="/news"
                      className="bg-white border border-[#DDDDDD] text-[#717171] hover:bg-[#F7F7F7] font-bold px-6 py-2.5 rounded-full text-xs transition-all"
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-[#FF385C] hover:bg-[#E31C5F] text-white font-bold px-6 py-2.5 rounded-full text-xs transition-all shadow-[0_1px_2px_rgba(0,0,0,0.08)] disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Submit Signal"}
                    </button>
                  </div>

                </form>
              </div>
              
              {/* Right Side: Submission Guidelines Widget (1/3 width) */}
              <div className="bg-white border border-[#EAEAEA] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] space-y-4">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-[#222222] border-b border-[#F7F7F7] pb-2">
                  Submission Guidelines
                </h3>
                <ul className="space-y-3 text-xs text-[#717171] leading-relaxed">
                  <li className="flex items-start">
                    <svg className="w-4 h-4 text-[#FF385C] mr-2 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span><strong>High-Quality Signals only:</strong> We catalog primary announcements, seed/VC funding rounds, and verified model weights. No duplicate articles.</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-4 h-4 text-[#FF385C] mr-2 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span><strong>Direct Sources Preferred:</strong> Link directly to original research papers, official company blogs, or SEC filings rather than third-party news.</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-4 h-4 text-[#FF385C] mr-2 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span><strong>Entity Relationship:</strong> Always associate the signal with a profiled startup to preserve knowledge graph linkages.</span>
                  </li>
                </ul>
              </div>

          </div>
        </div>
      </div>
      <Footer plClassName="lg:pl-[250px]" />
    </div>
  );
}
