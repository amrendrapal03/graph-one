"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/investors/sequoia-capital");
  }, [router]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-xs font-bold text-[#FF385C] animate-pulse">Loading investors...</div>
    </div>
  );
}
