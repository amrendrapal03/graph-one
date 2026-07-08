"use client";

import { Suspense, useState, FormEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(token ? "" : "Invalid or missing reset link.");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!token) return;

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://graph-one-api.vcscorecard.workers.dev/api/v1/auth/reset-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, password }),
        }
      );

      type ApiError = string | { message?: string; msg?: string; detail?: string };
      type ResetResponse = {
        error?: ApiError;
        message?: string;
        data?: { message?: string };
      };

      const json: ResetResponse = await res.json().catch(() => ({}));

      if (!res.ok || json.error) {
        const fallback = "Could not reset password.";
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

      router.push("/auth/signin");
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
              Reset your password
            </h1>
            <p
              className="text-[14px] mt-2"
              style={{ color: "#717171" }}
            >
              Enter a new password for your GraphOne account.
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
            {/* New Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-[13px] font-semibold mb-1.5"
                style={{ color: "#484848" }}
              >
                New Password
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
                  Resetting password...
                </span>
              ) : (
                "Reset Password"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
