// src/data/fetchCompanyProfile.ts
// Fetch chain:
//   1. GET /api/v1/companies/:slug   ← live API (preferred)
//   2. COMPANY_PROFILES[slug]        ← local dummy data (fallback)
//   3. null                          ← triggers notFound() in page.tsx
//
// The page uses ISR (revalidate: 300) so it re-checks the API every 5 minutes
// automatically — no manual redeploy needed as the backend populates data.

import { COMPANY_PROFILES, type CompanyProfile } from "@/data/companyProfile";

const API_BASE = "https://graph-one-api.vcscorecard.workers.dev/api/v1";


async function fetchApiCompanyProfile(slug: string): Promise<CompanyProfile | null> {
  try {
    const res = await fetch(`${API_BASE}/companies/${slug}`, {
      // ISR: Next.js caches this and revalidates every 5 minutes.
      // As the backend populates data the page will update without a redeploy.
      next: { revalidate: 300 },
    });

    // 404 = company not found in backend (may not be ingested yet — use dummy)
    // Other 4xx/5xx = backend problem — fall back silently
    if (!res.ok) {
      console.warn(
        `[fetchCompanyProfile] API ${res.status} for slug "${slug}" — falling back to dummy data`
      );
      return null;
    }

    const data: CompanyProfile = await res.json();

    // Sanity-check: the API returns the profile object directly (no wrapper).
    // If we somehow got an empty object or a { error } shape, fall back.
    if (!data || typeof data !== "object" || !data.overview) {
      console.warn(
        `[fetchCompanyProfile] Unexpected API shape for slug "${slug}" — falling back to dummy data`
      );
      return null;
    }

    const isComplete =
      data.fundingRounds?.length > 0 &&
      data.leadership?.length > 0 &&
      data.investors?.length > 0 &&
      data.products?.length > 0 &&
      data.timeline?.length > 0;

    if (!isComplete) {
      console.info(
        `[fetchCompanyProfile] Incomplete profile for "${slug}" — falling back to dummy data`
      );
      return null;
    }
    console.info(`[fetchCompanyProfile] Serving LIVE API data for "${slug}"`);
    return data;
  } catch (err) {
    console.warn(
      `[fetchCompanyProfile] Network error for slug "${slug}" — falling back to dummy data`,
      err
    );
    return null;
  }
}

// ─── Main export ───────────────────────────────────────────────────────────────
// Used by src/app/startups/[slug]/page.tsx.
//
// Returns:
//   CompanyProfile  — live data (or dummy fallback)
//   null            — nothing found anywhere → page.tsx should call notFound()

export async function getCompanyProfileWithFallback(
  slug: string
): Promise<CompanyProfile | null> {
  // 1. Try live API
  const live = await fetchApiCompanyProfile(slug);
  if (live) return live;

  // 2. Fall back to local dummy data
  const dummy = COMPANY_PROFILES[slug] ?? null;
  if (dummy) {
    console.info(
      `[fetchCompanyProfile] Serving dummy data for slug "${slug}"`
    );
    return dummy;
  }

  // 3. Nothing — caller should render 404
  return null;
}