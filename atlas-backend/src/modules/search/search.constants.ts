export const SEARCH_DEFAULTS = {
  LIMIT: 20,
  AUTOCOMPLETE_LIMIT: 8,
  MIN_QUERY_LENGTH: 2,
} as const;

export const VALID_ENTITY_TYPES = [
  'startup',
  'founder',
  'investor',
  'product',
  'job',
] as const;

export const VALID_STAGES = [
  'pre-seed',
  'seed',
  'series-a',
  'series-b',
  'series-c',
  'series-d',
  'series-e',
  'series-f',
  'growth',
  'ipo',
  'acquired',
] as const;

export const VALID_CATEGORIES = [
  'generative-ai',
  'ai-agents',
  'ai-coding',
  'ai-search',
  'ai-infrastructure',
  'ai-security',
  'ai-healthcare',
  'ai-legal',
  'ai-education',
  'ai-sales',
  'ai-marketing',
  'ai-finance',
  'ai-robotics',
] as const;
