import type { Job, Startup, Location, Category } from '@prisma/client'

export interface IngestedJobResponse extends Job {
  description: string | null;
  description_is_real: boolean;
  recruiter_is_active: boolean;
  startup?: {
    id: string;
    slug: string;
    name: string;
    logo_url: string | null;
    description: string | null;
    tagline: string | null;
    employee_range: string | null;
    stage: 'early' | 'growth' | 'scale' | 'public' | null;
    website_url: string | null;
    total_funding_usd: number | null;
    hq_location: { name: string, country_code: string } | null;
    isActivelyHiring: boolean;
    top_investors: string[];
    recruiter_last_active_at: string | null;
    founders: {
      fullName: string;
      slug: string;
      currentRole: string | null;
      linkedinUrl: string | null;
      location: { city: string | null; country: string | null } | null;
    }[];
    totalFunding: string | null;
    latestRound: { amount: string | null; type: string; date: string | null } | null;
  } | null;
  location?: {
    id: string;
    slug: string;
    city: string | null;
    region: string | null;
    country: string;
  } | null;
  category?: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

export interface SimilarJob {
  id: string;
  slug: string;
  title: string;
  role_family: string | null;
  seniority: string | null;
  is_remote: boolean;
  posted_at: string;
  startup: {
    id: string;
    slug: string;
    name: string;
    logo_url: string | null;
  } | null;
  location: {
    name: string;
    country_code: string;
  } | null;
  match_reason: 'same_role_family' | 'same_company' | 'same_role_family_and_company';
}
