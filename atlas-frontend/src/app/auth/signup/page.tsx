"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import Navbar from "@/components/layout/Navbar";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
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

  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] px-4 pt-16">
        <div
          className="w-full max-w-[420px] bg-white rounded-2xl p-8 md:p-10"
          style={{ border: "1px solid #EBEBEB" }}
        >
          {/* Heading */}
          <div className="mb-8">
            <h1
              className="text-[28px] font-bold leading-tight"
              style={{ color: "#222" }}
            >
              Create your account
            </h1>
            <p
              className="text-[14px] mt-2"
              style={{ color: "#717171" }}
            >
              Join GraphOne to get started
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              className="mb-6 px-4 py-3 rounded-xl text-[13px] font-medium"
              style={{ background: "#FFF0F0", color: "#D94348", border: "1px solid #FFD0D0" }}
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-[13px] font-semibold mb-1.5"
                style={{ color: "#484848" }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                suppressHydrationWarning
                className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-colors placeholder:text-[#B0B0B0] disabled:opacity-50"
                style={{
                  color: "#484848",
                  border: "1px solid #EBEBEB",
                  background: "#FAFAFA",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#FF5A5F")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#EBEBEB")}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-[13px] font-semibold mb-1.5"
                style={{ color: "#484848" }}
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                suppressHydrationWarning
                className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-colors placeholder:text-[#B0B0B0] disabled:opacity-50"
                style={{
                  color: "#484848",
                  border: "1px solid #EBEBEB",
                  background: "#FAFAFA",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#FF5A5F")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#EBEBEB")}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-[13px] font-semibold mb-1.5"
                style={{ color: "#484848" }}
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                suppressHydrationWarning
                className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-colors placeholder:text-[#B0B0B0] disabled:opacity-50"
                style={{
                  color: "#484848",
                  border: "1px solid #EBEBEB",
                  background: "#FAFAFA",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#FF5A5F")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#EBEBEB")}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              suppressHydrationWarning
              className="w-full py-3 rounded-xl text-[14px] font-semibold text-white transition-opacity disabled:opacity-60 disabled:cursor-not-allowed mt-1"
              style={{ background: "#FF5A5F" }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.3"
                    />
                    <path
                      d="M12 2a10 10 0 0 1 10 10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  Creating account...
                </span>
              ) : (
                "Sign up"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px" style={{ background: "#EBEBEB" }} />
            <span className="text-[12px]" style={{ color: "#717171" }}>
              or
            </span>
            <div className="flex-1 h-px" style={{ background: "#EBEBEB" }} />
          </div>

          {/* Sign in link */}
          <p className="text-center text-[14px]" style={{ color: "#717171" }}>
            Already have an account?{" "}
            <Link
              href="/auth/signin"
              className="font-semibold hover:underline"
              style={{ color: "#FF5A5F" }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
