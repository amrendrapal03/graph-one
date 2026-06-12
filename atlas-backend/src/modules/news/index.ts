export {
  upsertNewsArticle,
  listPublishedArticles,
  getPublishedArticleBySlug,
  setReviewPort,
  generateSlug,
  generateContentHash,
  normalizeUrl,
  determineStatus,
  getReviewReasons,
  CONFIDENCE_THRESHOLD,
  RELEVANCE_THRESHOLD,
} from './news.service.js';

export type { UpsertResult, PaginatedArticles } from './news.service.js';

export {
  newsUpsertInputSchema,
  newsListQuerySchema,
  newsSlugParamsSchema,
  NEWS_ARTICLE_STATUSES,
  NEWS_ENTITY_TYPES,
} from './news.schemas.js';

export type {
  NewsUpsertInput,
  NewsListQuery,
  NewsArticleStatusType,
  NewsEntityTypeType,
} from './news.schemas.js';

export { noopReviewAdapter } from './news.review-port.js';
export type { NewsReviewPort } from './news.review-port.js';

export { newsRoutes } from './news.routes.js';
