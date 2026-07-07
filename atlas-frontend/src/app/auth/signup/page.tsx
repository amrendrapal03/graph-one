"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";

function HexagonLogo() {
  return (
    <div className="flex-shrink-0" style={{ width: 34, height: 34 }}>
      <svg width="34" height="34" viewBox="0 0 38 38" fill="none">
        <polygon
          points="19,2 35,10.5 35,27.5 19,36 3,27.5 3,10.5"
          fill="#FF5A5F"
        />
        <path d="M19 11.5L12 15.5L19 19.5L26 15.5L19 11.5z" fill="white" />
        <path
          d="M12 19.5L19 23.5L26 19.5"
          stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"
        />
        <path
          d="M12 23.5L19 27.5L26 23.5"
          stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"
        />
      </svg>
    </div>
  );
}

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreed) {
      setError("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://graph-one-api.vcscorecard.workers.dev/api/v1/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      type ApiError = string | { message?: string; msg?: string; detail?: string };
      type RegisterResponse = {
        error?: ApiError;
        message?: string;
        data?: { sessionToken?: string; user?: object; expiresAt?: string };
      };

      const json: RegisterResponse = await res.json().catch(() => ({}));

      if (!res.ok || json.error) {
        const fallback = "Could not create account.";
        let msg = fallback;

        const raw = json.error ?? json.message;
        if (typeof raw === "string" && raw.trim()) {
          msg = raw;
        } else if (typeof raw === "object" && raw !== null) {
          const nested = raw.message ?? raw.msg ?? raw.detail;
          if (typeof nested === "string" && nested.trim()) {
            msg = nested;
          }
        }

        setError(msg);
        return;
      }

      const token = json.data?.sessionToken;
      if (!token) {
        setError("No session token received.");
        return;
      }

      localStorage.setItem("sessionToken", token);
      router.push("/");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    alert("Google authentication is currently in demo mode.");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden font-sans text-[#222]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      
      {/* ── LEFT PANEL: LIGHT BRANDING & DIAGRAM (Consistent with Homepage Sidebar) ── */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-[48%] bg-[#FAFAFA] border-r border-[#EBEBEB] p-8 xl:p-10 flex-col justify-center h-full relative overflow-hidden select-none">
        
        {/* Soft Radial Background Wash */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,90,95,0.04),transparent_70%)] pointer-events-none" />

        {/* Logo Header (Absolute) */}
        <Link href="/" className="absolute top-6 left-8 flex items-center gap-2.5 hover:opacity-90 transition-opacity z-20">
          <HexagonLogo />
          <span className="text-[17px] font-bold text-[#222] tracking-tight">GraphOne</span>
        </Link>

        {/* Content Flow */}
        <div className="flex flex-col gap-5 items-center w-full max-w-[400px] mx-auto mt-6 z-10">
          {/* Branding Copy */}
          <div className="text-left w-full">
            <span className="text-[10px] font-black tracking-widest text-[#FF5A5F] uppercase block mb-1">
              AI Market Intelligence Platform
            </span>
            <h2 className="text-[26px] xl:text-[30px] font-black leading-[1.25] tracking-tight text-[#222] mb-2.5">
              The Intelligence Layer <br />
              for <span className="text-[#FF5A5F]">AI Economy</span>
            </h2>
            <p className="text-[13px] text-[#717171] leading-relaxed mb-4.5">
              Discover startups, investors, products, news, and jobs in one unified, connected platform.
            </p>

            {/* Bullet points */}
            <div className="space-y-2">
              {[
                "Company & investor intelligence",
                "Real-time news & market signals",
                "Jobs, products & research discovery",
                "Save, track & get personalized alerts"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#FEF0F0] flex items-center justify-center">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#FF5A5F" strokeWidth="3.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-[12.5px] font-bold text-[#484848]">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Diagram */}
          <div className="relative w-full max-w-[200px] xl:max-w-[220px] aspect-square mx-auto flex-shrink-0">
            {/* SVG Connection Lines */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
              <line x1="50" y1="50" x2="18" y2="18" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
              <line x1="50" y1="50" x2="82" y2="18" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
              <line x1="50" y1="50" x2="88" y2="50" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
              <line x1="50" y1="50" x2="82" y2="82" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
              <line x1="50" y1="50" x2="50" y2="88" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
              <line x1="50" y1="50" x2="18" y2="82" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
              <line x1="50" y1="50" x2="12" y2="50" stroke="#FF5A5F" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.35" />
            </svg>

            {/* Central Hexagon Logo (Matching Homepage Hero) */}
            <div className="w-[42px] h-[42px] rounded-full bg-white border border-[#EBEBEB] shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hover:scale-105 transition-transform">
              <div style={{ width: 24, height: 24 }} className="flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 38 38" fill="none">
                  <polygon points="19,2 35,10.5 35,27.5 19,36 3,27.5 3,10.5" fill="#FF5A5F" />
                  <path d="M19 11.5L12 15.5L19 19.5L26 15.5L19 11.5z" fill="white" />
                  <path d="M12 19.5L19 23.5L26 19.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                  <path d="M12 23.5L19 27.5L26 23.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>

            {/* Nodes */}
            {/* Investors */}
            <div className="absolute top-[18%] left-[18%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group">
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <span className="absolute bottom-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Investors
              </span>
            </div>

            {/* Products */}
            <div className="absolute top-[18%] right-[18%] translate-x-1/2 -translate-y-1/2 flex flex-col items-center group">
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <span className="absolute bottom-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Products
              </span>
            </div>

            {/* News */}
            <div className="absolute top-[50%] right-[12%] translate-x-1/2 -translate-y-1/2 flex items-center group">
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2.5">
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M18 14h-8M18 18h-8M16 6H10v4h6V6Z" />
                </svg>
              </div>
              <span className="absolute left-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                News
              </span>
            </div>

            {/* Jobs */}
            <div className="absolute bottom-[18%] right-[18%] translate-x-1/2 translate-y-1/2 flex flex-col items-center group">
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2.5">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <span className="absolute top-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Jobs
              </span>
            </div>

            {/* Research */}
            <div className="absolute bottom-[12%] left-[50%] -translate-x-1/2 translate-y-1/2 flex flex-col items-center group">
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2.5">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <span className="absolute top-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Research
              </span>
            </div>

            {/* Funding */}
            <div className="absolute bottom-[18%] left-[18%] -translate-x-1/2 translate-y-1/2 flex flex-col items-center group">
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              </div>
              <span className="absolute top-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Funding
              </span>
            </div>

            {/* Companies */}
            <div className="absolute top-[50%] left-[12%] -translate-x-1/2 -translate-y-1/2 flex items-center group">
              <span className="absolute right-8 text-[8px] font-bold text-[#717171] bg-white px-1.5 py-0.5 rounded border border-[#EBEBEB] shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Companies
              </span>
              <div className="w-[28px] h-[28px] rounded-full bg-white border border-[#EBEBEB] shadow-sm flex items-center justify-center hover:scale-110 hover:border-[#FF5A5F] transition-all cursor-pointer">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Meta (Absolute) */}
        <div className="absolute bottom-4 left-8 flex items-center gap-6 text-[11px] font-bold text-[#717171]">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00A862] animate-pulse" />
            Live Intelligence
          </span>
          <span>Updated just now</span>
        </div>
      </div>

      {/* ── RIGHT PANEL: AUTH FORM CARD ── */}
      <div className="flex-1 flex flex-col justify-center bg-[#F8FAFC] relative p-6 sm:p-8 lg:p-12 h-full overflow-y-auto lg:overflow-hidden select-none">
        
        {/* Mobile Header (Hidden on Desktop) */}
        <div className="flex items-center justify-between lg:hidden w-full mb-6">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <HexagonLogo />
            <span className="text-[17px] font-bold text-[#222] tracking-tight">GraphOne</span>
          </Link>
          <Link href="/auth/signin" className="text-[13px] font-bold text-[#FF5A5F] hover:underline">
            Sign in
          </Link>
        </div>

        {/* Desktop Header Top-Right Link (Absolute) */}
        <div className="hidden lg:block absolute top-6 right-8 text-[13px] text-[#717171] font-semibold">
          Already have an account?{" "}
          <Link href="/auth/signin" className="font-bold text-[#FF5A5F] hover:text-[#e04f53] hover:underline ml-1.5 transition-colors">
            Sign in
          </Link>
        </div>

        {/* Form Card (Centered Vertically) */}
        <div className="w-full max-w-[380px] mx-auto bg-white border border-[#EBEBEB] rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.015)] p-6 sm:p-7.5 my-auto">
          
          <div className="mb-4">
            <h1 className="text-[23px] sm:text-[25px] font-black leading-tight tracking-tight text-[#222]">
              Create your account
            </h1>
            <p className="text-[12.5px] mt-0.5 font-bold text-[#717171]">
              Join GraphOne and unlock the intelligence of the AI economy.
            </p>
          </div>

          {error && (
            <div className="mb-4 px-3 py-2 rounded-xl text-[12px] font-bold bg-[#FFF5F5] text-[#D94348] border border-[#FFD0D0] flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
            
            {/* Full Name Input */}
            <div>
              <label htmlFor="fullName" className="block text-[10.5px] font-bold text-[#484848] uppercase tracking-wider mb-0.5">
                Full name
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="fullName"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={loading}
                  suppressHydrationWarning
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl text-[13px] font-bold outline-none transition-all placeholder:text-[#B0B0B0] disabled:opacity-50"
                  style={{
                    color: "#222",
                    border: "1.5px solid #EBEBEB",
                    background: "#FAFAFA",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#FF5A5F";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(255, 90, 95, 0.08)";
                    e.currentTarget.style.background = "#FFFFFF";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#EBEBEB";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = "#FAFAFA";
                  }}
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-[10.5px] font-bold text-[#484848] uppercase tracking-wider mb-0.5">
                Work email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  suppressHydrationWarning
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl text-[13px] font-bold outline-none transition-all placeholder:text-[#B0B0B0] disabled:opacity-50"
                  style={{
                    color: "#222",
                    border: "1.5px solid #EBEBEB",
                    background: "#FAFAFA",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#FF5A5F";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(255, 90, 95, 0.08)";
                    e.currentTarget.style.background = "#FFFFFF";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#EBEBEB";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = "#FAFAFA";
                  }}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-[10.5px] font-bold text-[#484848] uppercase tracking-wider mb-0.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  suppressHydrationWarning
                  className="w-full pl-9 pr-9 py-1.5 rounded-xl text-[13px] font-bold outline-none transition-all placeholder:text-[#B0B0B0] disabled:opacity-50"
                  style={{
                    color: "#222",
                    border: "1.5px solid #EBEBEB",
                    background: "#FAFAFA",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#FF5A5F";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(255, 90, 95, 0.08)";
                    e.currentTarget.style.background = "#FFFFFF";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#EBEBEB";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = "#FAFAFA";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#484848] transition-colors"
                >
                  {showPassword ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-[10.5px] font-bold text-[#484848] uppercase tracking-wider mb-0.5">
                Confirm password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                  suppressHydrationWarning
                  className="w-full pl-9 pr-9 py-1.5 rounded-xl text-[13px] font-bold outline-none transition-all placeholder:text-[#B0B0B0] disabled:opacity-50"
                  style={{
                    color: "#222",
                    border: "1.5px solid #EBEBEB",
                    background: "#FAFAFA",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#FF5A5F";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(255, 90, 95, 0.08)";
                    e.currentTarget.style.background = "#FFFFFF";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#EBEBEB";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = "#FAFAFA";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#484848] transition-colors"
                >
                  {showConfirmPassword ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Terms and Privacy Checkbox */}
            <div className="flex items-start gap-2.5 mt-1.5 mb-1.5">
              <input
                id="agree"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 w-3.5 h-3.5 rounded border-[#EBEBEB] text-[#FF5A5F] focus:ring-[#FF5A5F] focus:ring-opacity-25 transition-colors cursor-pointer"
              />
              <label htmlFor="agree" className="text-[11px] font-bold text-[#717171] leading-tight cursor-pointer select-none">
                I agree to the{" "}
                <Link href="#" className="font-bold text-[#FF5A5F] hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="#" className="font-bold text-[#FF5A5F] hover:underline">
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              suppressHydrationWarning
              className="w-full py-2 rounded-xl text-[13px] font-extrabold text-white transition-all disabled:opacity-60 disabled:cursor-not-allowed bg-[#FF5A5F] hover:bg-[#e04f53] active:scale-[0.99] border-none shadow-sm"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* OR Divider */}
          <div className="flex items-center gap-3 my-3">
            <div className="flex-1 h-px bg-[#EBEBEB]" />
            <span className="text-[9.5px] font-bold text-[#94A3B8] uppercase tracking-wider">
              or connect with
            </span>
            <div className="flex-1 h-px bg-[#EBEBEB]" />
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-2 rounded-xl text-[13px] font-bold text-[#484848] border border-[#EBEBEB] hover:bg-[#FAFAFA] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 shadow-sm"
          >
            <svg width="15" height="15" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            Google
          </button>

          {/* Mobile Bottom Link (Hidden on Desktop) */}
          <p className="text-center text-[12.5px] text-[#717171] mt-5 lg:hidden">
            Already have an account?{" "}
            <Link href="/auth/signin" className="font-bold text-[#FF5A5F] hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer info (Absolute) */}
        <div className="absolute bottom-4 left-0 right-0 text-center text-[11px] text-[#94A3B8] font-semibold">
          © {new Date().getFullYear()} GraphOne. All rights reserved.
        </div>
      </div>

    </div>
  );
}
