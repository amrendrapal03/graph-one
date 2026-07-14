"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";

function HexagonLogo() {
  return (
    <div className="flex-shrink-0" style={{ width: 42, height: 42 }}>
      <svg width="42" height="42" viewBox="0 0 38 38" fill="none">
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
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col justify-center items-center p-4 sm:p-6 font-sans text-[#222]">
      
      {/* Logo Header (Positioned above the card) */}
      <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity mb-6">
        <HexagonLogo />
        <span className="text-[20px] font-black text-[#0F172A] tracking-tight">GraphOne</span>
      </Link>

      {/* Main SaaS Auth Card */}
      <div className="w-full max-w-[400px] bg-white border border-[#E5E7EB] rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.02)] p-6 sm:p-8 select-none">
        
        <div className="text-center mb-6">
          <h1 className="text-[22px] font-extrabold text-[#0F172A] tracking-tight leading-none">
            Create your account
          </h1>
          <p className="text-[13px] text-[#64748B] mt-2">
            Start tracking the AI economy in minutes.
          </p>
        </div>

        {error && (
          <div className="mb-4.5 px-3.5 py-2.5 rounded-xl text-[12px] font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#FEE2E2] flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          {/* Full Name Input */}
          <div>
            <label htmlFor="fullName" className="block text-[11px] font-bold text-[#475569] uppercase tracking-wider mb-1.5">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              required
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={loading}
              suppressHydrationWarning
              className="w-full px-3.5 py-2 rounded-xl text-[13px] font-semibold outline-none transition-all placeholder:text-[#94A3B8] disabled:opacity-50"
              style={{
                color: "#0F172A",
                border: "1.5px solid #E5E7EB",
                background: "#FAFAFA",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#FF5A5F";
                e.currentTarget.style.boxShadow = "0 0 0 4px rgba(255, 90, 95, 0.08)";
                e.currentTarget.style.background = "#FFFFFF";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#E5E7EB";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.background = "#FAFAFA";
              }}
            />
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-[11px] font-bold text-[#475569] uppercase tracking-wider mb-1.5">
              Work email
            </label>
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
              className="w-full px-3.5 py-2 rounded-xl text-[13px] font-semibold outline-none transition-all placeholder:text-[#94A3B8] disabled:opacity-50"
              style={{
                color: "#0F172A",
                border: "1.5px solid #E5E7EB",
                background: "#FAFAFA",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#FF5A5F";
                e.currentTarget.style.boxShadow = "0 0 0 4px rgba(255, 90, 95, 0.08)";
                e.currentTarget.style.background = "#FFFFFF";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#E5E7EB";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.background = "#FAFAFA";
              }}
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-[11px] font-bold text-[#475569] uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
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
                className="w-full pl-3.5 pr-10 py-2 rounded-xl text-[13px] font-semibold outline-none transition-all placeholder:text-[#94A3B8] disabled:opacity-50"
                style={{
                  color: "#0F172A",
                  border: "1.5px solid #E5E7EB",
                  background: "#FAFAFA",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#FF5A5F";
                  e.currentTarget.style.boxShadow = "0 0 0 4px rgba(255, 90, 95, 0.08)";
                  e.currentTarget.style.background = "#FFFFFF";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#E5E7EB";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "#FAFAFA";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] transition-colors"
              >
                {showPassword ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div>
            <label htmlFor="confirmPassword" className="block text-[11px] font-bold text-[#475569] uppercase tracking-wider mb-1.5">
              Confirm password
            </label>
            <div className="relative">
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
                className="w-full pl-3.5 pr-10 py-2 rounded-xl text-[13px] font-semibold outline-none transition-all placeholder:text-[#94A3B8] disabled:opacity-50"
                style={{
                  color: "#0F172A",
                  border: "1.5px solid #E5E7EB",
                  background: "#FAFAFA",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#FF5A5F";
                  e.currentTarget.style.boxShadow = "0 0 0 4px rgba(255, 90, 95, 0.08)";
                  e.currentTarget.style.background = "#FFFFFF";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#E5E7EB";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "#FAFAFA";
                }}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] transition-colors"
              >
                {showConfirmPassword ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Terms and Privacy Checkbox */}
          <div className="flex items-start gap-2.5 mt-1">
            <input
              id="agree"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-[#D1D5DB] text-[#FF5A5F] focus:ring-[#FF5A5F] focus:ring-opacity-25 transition-colors cursor-pointer"
            />
            <label htmlFor="agree" className="text-[12px] font-semibold text-[#475569] leading-snug cursor-pointer select-none">
              I agree to the{" "}
              <Link href="#" className="font-bold text-[#FF5A5F] hover:underline">
                Terms of Service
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
            className="w-full py-2.5 mt-1 rounded-xl text-[13px] font-extrabold text-white transition-all disabled:opacity-60 disabled:cursor-not-allowed bg-[#FF5A5F] hover:bg-[#e04f53] active:scale-[0.99] border-none shadow-sm hover:shadow-[0_4px_12px_rgba(255,90,95,0.15)]"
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
        <div className="flex items-center gap-3.5 my-4.5">
          <div className="flex-1 h-px bg-[#E5E7EB]" />
          <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
            or continue with
          </span>
          <div className="flex-1 h-px bg-[#E5E7EB]" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-2.5 rounded-xl text-[13px] font-bold text-[#374151] border border-[#E5E7EB] hover:bg-[#F9FAFB] hover:border-[#CBD5E1] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 shadow-sm"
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
      </div>

      {/* Card Footer Link */}
      <p className="text-center text-[13.5px] text-[#64748B] mt-5 font-semibold">
        Already have an account?{" "}
        <Link href="/auth/signin" className="text-[#FF5A5F] hover:text-[#e04f53] hover:underline transition-colors ml-1">
          Sign in
        </Link>
      </p>

    </div>
  );
}
