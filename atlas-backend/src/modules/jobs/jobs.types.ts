import type { Job, Startup, Location, Category } from '@prisma/client'

export interface IngestedJobResponse extends Job {
  description: string | null;
  description_is_real: boolean;
  startup?: {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
    websiteUrl: string | null;
    totalFundingUsd: number | null;
    companyStage: string | null;
    employeeRange: string | null;
    status: string | null;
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
