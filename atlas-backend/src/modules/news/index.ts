export { newsRoutes } from './news.routes.js';
export { upsertNewsArticle, listPublishedArticles, getArticleBySlug } from './news.service.js';
export type { NewsUpsertInput } from './news.validation.js';
export { newsUpsertInputSchema } from './news.validation.js';
export type { NewsReviewPort } from './news.review-port.js';
export { noopReviewAdapter } from './news.review-port.js';
