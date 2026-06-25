export type SearchEntityType =
  | 'startup'
  | 'founder'
  | 'investor'
  | 'product'
  | 'job';

export interface SearchResultItem {
  entity_type: SearchEntityType;
  entity_id: string;
  title: string;
  subtitle?: string;
  slug: string;
  score: number;
  facets?: Record<string, string>;
}

export interface SearchResponse {
  results: SearchResultItem[];
  total: number;
  cursor?: string | null;
}

export interface AutocompleteResponse {
  results: SearchResultItem[];
}

export type SuggestionType = 'job_title' | 'company'

export interface SearchSuggestion {
  type: SuggestionType
  value: string
  slug?: string
}
