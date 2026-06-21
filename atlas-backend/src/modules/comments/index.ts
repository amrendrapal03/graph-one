export { commentsRoutes } from './comments.routes.js';
export {
  createCommentForArticleSlug,
  listCommentsByArticleSlug,
  CommentsServiceError,
} from './comments.service.js';
export {
  createCommentSchema,
  listCommentsQuerySchema,
} from './comments.validation.js';
export type { CreateCommentInput, ListCommentsQuery } from './comments.validation.js';
