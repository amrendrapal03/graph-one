// src/components/home/NewsletterSection.tsx
"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="w-full px-4 pb-8 pt-4 sm:px-8 sm:pb-10 sm:pt-5 lg:px-10">
      {/*
        Outer wrapper: full-width rounded card with VERY pale baby pink glassmorphism background.
        Almost white, just a whisper of pink tint — frosted glass over light page.
      */}
      <div
        className="relative w-full overflow-hidden rounded-[20px]"
        style={{
          background:
            "linear-gradient(135deg, #FFF7F9 0%, #FFF1F4 35%, #FFEAEF 65%, #FFE4EB 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.8)",
          boxShadow:
            "0 4px 24px -8px rgba(255,120,160,0.15), inset 0 1px 0 rgba(255,255,255,0.6)",
        }}
      >
        {/* ── Coral / pink radial glow — left side (very soft) ── */}
        <div
          className="pointer-events-none absolute -left-16 -top-10 h-[260px] w-[340px]"
          style={{
            background:
              "radial-gradient(ellipse at 30% 40%, rgba(255,90,140,0.12) 0%, rgba(255,90,140,0.05) 40%, transparent 70%)",
          }}
        />

        {/* ── Peach / amber radial glow — right edge (very soft) ── */}
        <div
          className="pointer-events-none absolute -right-10 -top-6 h-[220px] w-[280px]"
          style={{
            background:
              "radial-gradient(ellipse at 70% 30%, rgba(255,178,120,0.12) 0%, rgba(255,160,100,0.05) 45%, transparent 70%)",
          }}
        />

        {/* ── Subtle bottom-right white glass highlight ── */}
        <div
          className="pointer-events-none absolute -bottom-10 right-1/4 h-[180px] w-[240px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 80%, rgba(255,255,255,0.6) 0%, transparent 65%)",
          }}
        />

        {/* ── Glassmorphism inner shimmer line at top ── */}
        <div
          className="pointer-events-none absolute left-0 right-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.9) 70%, transparent 100%)",
          }}
        />

        {/* ── Content layout ── */}
        <div className="relative z-10 flex flex-col items-start gap-5 px-5 py-6 sm:gap-6 sm:px-10 sm:py-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-8">

          {/* Left — icon + copy */}
          <div className="flex items-start gap-3 sm:gap-4 lg:max-w-[520px]">

            {/* Icon square — GraphOne stacked-layers brand mark */}
            <div
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-[11px]"
              style={{
                background:
                  "linear-gradient(135deg, #FF6B6F 0%, #FF5A5F 50%, #E8384F 100%)",
                boxShadow:
                  "0 3px 10px rgba(255,90,95,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              <svg width="18" height="18" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3L21 8.5L12 14L3 8.5L12 3Z"
                  fill="white"
                  fillOpacity="0.95"
                />
                <path
                  d="M3 13L12 18.5L21 13"
                  stroke="white"
                  strokeOpacity="0.85"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 17.5L12 23L21 17.5"
                  stroke="white"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Copy */}
            <div>
              <h2
                className="text-[16px] font-bold leading-snug tracking-[-0.01em] sm:text-[17px] lg:text-[18px]"
                style={{ color: "#23131D" }}
              >
                Be the first to discover what&apos;s next in AI
              </h2>
              <p
                className="mt-1 text-[12.5px] sm:text-[13px] leading-relaxed"
                style={{ color: "rgba(35,19,29,0.55)" }}
              >
                Join thousands of builders, investors and researchers.
              </p>
            </div>
          </div>

          {/* Right — email input + CTA */}
          <div className="flex w-full shrink-0 flex-col gap-2 sm:flex-row sm:items-center lg:w-auto lg:min-w-[400px]">
            {submitted ? (
              /* Success state */
              <div
                className="flex w-full items-center gap-2 rounded-full px-5 py-3 text-[13px] sm:text-[13.5px] font-semibold sm:w-auto"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.9)",
                  color: "#23131D",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8L6.5 11.5L13 5"
                    stroke="#22A55A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                You&apos;re on the list — we&apos;ll be in touch!
              </div>
            ) : (
              <>
                {/* Email input */}
                <div
                  className="relative flex-1"
                  style={{ minWidth: 0 }}
                >
                  <input
                  suppressHydrationWarning
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder="Enter your email"
                    className="w-full rounded-full py-3 pl-5 pr-5 text-[13px] sm:text-[13.5px] text-[#16171D] placeholder-[#B4B3BD] outline-none transition-shadow"
                    style={{
                      background: "rgba(255,255,255,0.95)",
                      border: "1px solid rgba(255,255,255,0.7)",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                    }}
                    aria-label="Email address"
                  />
                </div>

                {/* CTA button */}
                <button
                 suppressHydrationWarning
                  type="button"
                  onClick={handleSubmit}
                  className="shrink-0 rounded-full px-6 py-3 text-[13px] sm:text-[13.5px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background:
                      "linear-gradient(135deg, #FF5A5F 0%, #E8384F 100%)",
                    boxShadow:
                      "0 8px 20px -6px rgba(255,90,95,0.55), 0 0 0 1px rgba(255,90,95,0.15)",
                  }}
                >
                  Get updates
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}