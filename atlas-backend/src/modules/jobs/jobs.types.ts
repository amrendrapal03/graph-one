import type { Job, Startup, Location, Category } from '@prisma/client'

export interface IngestedJobResponse extends Job {
  description: string | null;
  description_is_real: boolean;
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
