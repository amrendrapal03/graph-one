export type EntityType =
  | 'STARTUP'
  | 'FOUNDER'
  | 'INVESTOR'
  | 'PRODUCT'
  | 'FUNDING_ROUND'
  | 'JOB'
  | 'RESEARCH_REPORT';

export interface NewsUpsertInput {
  title: string;
  canonicalUrl: string;
  summary?: string;
  imageUrl?: string;
  sourceId?: string;
  sourceName: string;
  sourceUrl: string;
  author?: string;
  publishedAt?: string;
  collectedAt: string;
  language?: string;
  tags?: string[];
  relevanceScore?: number;
  confidenceScore?: number;
  relatedEntities?: Array<{
    entityType: EntityType;
    entityId?: string;
    entityName: string;
  }>;
}

export interface NewsIngestionPort {
  upsertNewsArticle(input: NewsUpsertInput): Promise<unknown>;
}

export interface ResolvedSourceClaimInput {
  sourceId: string;
  entityType: EntityType;
  entityId?: string;
  entityName: string;
  fieldName: string;
  rawValue: unknown;
  normalizedValue?: unknown;
  currentValue?: unknown;
  confidenceScore: number; // between 0 and 1
  sourceUrl?: string;
  extractedAt: string;
  forceReview?: boolean;
}

export interface SourceClaimPort {
  createSourceClaim(input: ResolvedSourceClaimInput): Promise<unknown>;
}

export interface ProductUpsertInput {
  startupId: string;
  sourceId: string;
  name: string;
  slug?: string;
  description?: string;
  about?: string;
  website?: string;
  logoUrl?: string;
  category?: string;
  pricingModel?: 'FREE' | 'FREEMIUM' | 'PAID' | 'ENTERPRISE';
  launchDate?: Date;
  screenshotUrls: string[];
  features: string[];
  sourceUrl?: string;
  confidenceScore?: number;
  rawValues?: Record<string, unknown>;
}

export interface ProductIngestionPort {
  upsertProduct(input: ProductUpsertInput): Promise<{
    product: { id: string; slug: string };
    action: 'created' | 'updated';
  }>;
}
