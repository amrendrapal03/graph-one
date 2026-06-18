"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";

export default function NewsletterPage() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Sidebar />
      <TopBar />

      {/* Main content — offset by sidebar on desktop */}
      <div className="lg:pl-[250px] pt-[52px]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <div className="space-y-8">
            
            {/* Back Button */}
            <div>
              <Link
                href="/news"
                className="inline-flex items-center space-x-2 text-xs font-bold text-airbnb-gray hover:text-airbnb-charcoal transition-all group"
              >
                <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
                </svg>
                <span>Back to Signals Feed</span>
              </Link>
            </div>

            {/* Curation Issue Card */}
            <article className="bg-white border border-airbnb-border rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.02)]">
              
                {/* Redesigned Cover Header: Airbnb-like Hero Section */}
                <div className="relative overflow-hidden bg-gradient-to-r from-[#FFF5F6] via-[#FFF9FA] to-[#FFF2F4] border-b border-airbnb-border p-8 sm:p-12 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
                  {/* Left Column Content */}
                  <div className="z-10 flex-grow max-w-xl space-y-3">
                    <p className="text-[10px] tracking-widest uppercase font-extrabold text-airbnb-pink">
                      Issue #042 — June 2026
                    </p>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-airbnb-charcoal leading-tight font-sans">
                      The Weekly Signal
                    </h1>
                    <p className="text-xs sm:text-[13.5px] text-airbnb-gray font-medium leading-relaxed">
                      A premium, editorial summary of foundational model breakthroughs, venture financing, and state-of-the-art developer tools.
                    </p>
                  </div>

                  {/* Right Column: Premium Mail/Signal SVG Graphic */}
                  <div className="hidden sm:flex items-center justify-center shrink-0 w-24 h-24 relative select-none mr-2">
                    <div className="w-20 h-20 rounded-full bg-[#FFEBEF] flex items-center justify-center text-airbnb-pink border border-[#FFD0D8]">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                  </div>
                </div>

              {/* Curation Body */}
              <div className="p-8 sm:p-12 space-y-10 text-airbnb-charcoal text-sm leading-relaxed font-sans">
                
                {/* Executive Brief */}
                <section className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-airbnb-border-light pb-2 text-airbnb-charcoal">
                    I. The Executive Brief
                  </h2>
                  <p className="text-zinc-700 italic">
                    &ldquo;This week marked a massive step forward in the commoditization of open-weight intelligence and the rise of voice-first interfaces. As Meta drops a 405B parameter titan, the boundaries of server architecture are tested, while application-layer funding reaches new peaks.&rdquo;
                  </p>
                  <p className="text-zinc-600">
                    The developer ecosystem is consolidating around three key rails: extremely fast, low-latency reasoning APIs; local stateful workspaces like Cursor; and audio-native pairing engines. The capital influx into Scale AI ($1B) indicates that proprietary, high-fidelity alignment data remains the most valuable commodity in the value chain.
                  </p>
                </section>

                {/* Foundational Frontiers */}
                <section className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-airbnb-border-light pb-2 text-airbnb-charcoal">
                    II. Foundational Frontiers
                  </h2>
                  <div className="space-y-4">
                    <div className="bg-airbnb-bg/60 border border-airbnb-border-light rounded-2xl p-5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-sm">Llama 3.1 405B Released</h3>
                        <span className="text-[10px] bg-[#FFF0F2] text-airbnb-pink border border-airbnb-pink/15 font-bold px-2.5 py-0.5 rounded-full">Models</span>
                      </div>
                      <p className="text-xs text-airbnb-gray">
                        Meta AI&apos;s flagship open-weights release marks a new epoch for locally-hosted enterprise agents. The model matches Claude 3.5 Sonnet and GPT-4o on reasoning benchmarks but poses substantial infrastructure challenges, requiring multi-node GPU clusters for inference.
                      </p>
                    </div>

                    <div className="bg-airbnb-bg/60 border border-airbnb-border-light rounded-2xl p-5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-sm">Claude 3.5 Sonnet Sets standard</h3>
                        <span className="text-[10px] bg-[#FFF0F2] text-airbnb-pink border border-airbnb-pink/15 font-bold px-2.5 py-0.5 rounded-full">Models</span>
                      </div>
                      <p className="text-xs text-airbnb-gray">
                        Anthropic&apos;s middle-tier model has quietly secured developer dominance. With its visual artifact canvas and vastly superior multi-file reasoning, it has become the standard model for automated codebase edits.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Venture Vectors */}
                <section className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-airbnb-border-light pb-2 text-airbnb-charcoal">
                    III. Venture Vectors & Funding
                  </h2>
                  <div className="space-y-4">
                    <div className="bg-airbnb-bg/60 border border-airbnb-border-light rounded-2xl p-5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-sm">Scale AI raises $1B Series F</h3>
                        <span className="text-[10px] bg-airbnb-bg text-airbnb-charcoal border border-airbnb-border font-bold px-2.5 py-0.5 rounded-full">Funding</span>
                      </div>
                      <p className="text-xs text-airbnb-gray">
                        Led by Accel at a $13.8B valuation. Scale is solidifying its position as the baseline compiler for frontier models, providing human RLHF evaluation datasets and synthetic labeling pipelines for LLMs, robotics, and autonomy.
                      </p>
                    </div>

                    <div className="bg-airbnb-bg/60 border border-airbnb-border-light rounded-2xl p-5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-sm">Cursor raises $60M Series A</h3>
                        <span className="text-[10px] bg-airbnb-bg text-airbnb-charcoal border border-airbnb-border font-bold px-2.5 py-0.5 rounded-full">Funding</span>
                      </div>
                      <p className="text-xs text-airbnb-gray">
                        Led by Andreessen Horowitz. Cursor has achieved unprecedented product-market fit among professional engineers, replacing vanilla VS Code for hundreds of thousands of developers globally within months.
                      </p>
                    </div>
                  </div>
                </section>

                {/* In-Depth Spotlight */}
                <section className="space-y-4">
                  <h2 className="text-lg font-bold border-b border-airbnb-border-light pb-2 text-airbnb-charcoal">
                    IV. Architectural Spotlight: State Space Models
                  </h2>
                  <p className="text-zinc-600">
                    While transformers continue to dominate raw benchmark scores, the quadratic attention complexity is driving research into alternative architectures. This week, we analyzed the performance of State Space Models (SSMs) like Mamba.
                  </p>
                  <p className="text-zinc-600">
                    By maintaining linear scaling properties with sequence length, SSMs show immense promise for parsing book-length contexts, long log streams, and complex repository structures. The primary challenge remains hardware-specific optimization on NVIDIA kernels, but the gaps are closing fast.
                  </p>
                </section>

              </div>

              {/* Subscriptions Widget Bottom Card */}
              <div className="bg-airbnb-bg border-t border-airbnb-border p-8 sm:p-12 text-center space-y-6">
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-xl font-bold text-airbnb-charcoal">Get The Weekly Signal in your Inbox</h3>
                  <p className="text-xs text-airbnb-gray">
                    Join 45,000+ AI researchers, venture partners, and engineering leads receiving our Sunday morning briefing.
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  {subscribed ? (
                    <div className="bg-[#FFF0F2] border border-airbnb-pink/20 text-airbnb-pink rounded-2xl p-4 text-xs font-semibold flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5 text-airbnb-pink shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      <span>Thank you! You are now subscribed to the Sunday briefing.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="flex-grow text-sm border border-airbnb-border focus:border-airbnb-pink focus:ring-2 focus:ring-airbnb-pink/15 rounded-full px-5 py-3 bg-white focus:outline-none transition-all"
                      />
                      <button
                        type="submit"
                        className="bg-airbnb-pink hover:bg-airbnb-pink-hover text-white font-bold text-xs px-6 py-3.5 rounded-full transition-all shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                      >
                        Subscribe Now
                      </button>
                    </form>
                  )}
                </div>
                
                <p className="text-[10px] text-airbnb-gray/60">
                  No spam. Unsubscribe anytime. Read our privacy parameters on the Atlas Intelligence trust page.
                </p>
              </div>

            </article>

          </div>
        </div>
      </div>
      <Footer plClassName="lg:pl-[250px]" />
    </div>
  );
}
