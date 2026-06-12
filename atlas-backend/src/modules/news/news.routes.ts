import type { FastifyInstance } from 'fastify';
import { ZodError } from 'zod';
import { newsListQuerySchema, newsSlugParamsSchema } from './news.schemas.js';
import {
  listPublishedArticles,
  getPublishedArticleBySlug,
} from './news.service.js';

export async function newsRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/api/v1/news', async (request, reply) => {
    try {
      const query = newsListQuerySchema.parse(request.query);
      const result = await listPublishedArticles(query);
      return result;
    } catch (err) {
      if (err instanceof ZodError) {
        return reply.code(400).send({
          error: 'VALIDATION_ERROR',
          details: err.issues,
        });
      }
      throw err;
    }
  });

  fastify.get('/api/v1/news/:slug', async (request, reply) => {
    try {
      const { slug } = newsSlugParamsSchema.parse(request.params);
      const article = await getPublishedArticleBySlug(slug);

      if (!article) {
        return reply.code(404).send({
          error: 'NOT_FOUND',
          message: `No published article found with slug "${slug}"`,
        });
      }

      return { data: article };
    } catch (err) {
      if (err instanceof ZodError) {
        return reply.code(400).send({
          error: 'VALIDATION_ERROR',
          details: err.issues,
        });
      }
      throw err;
    }
  });
}
