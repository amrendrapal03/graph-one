import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import Fastify from 'fastify';

vi.mock('../news.service.js', () => ({
  listPublishedArticles: vi.fn(),
  getPublishedArticleBySlug: vi.fn(),
}));

import { newsRoutes } from '../news.routes.js';
import {
  listPublishedArticles,
  getPublishedArticleBySlug,
} from '../news.service.js';

const mockList = vi.mocked(listPublishedArticles);
const mockGetBySlug = vi.mocked(getPublishedArticleBySlug);

const app = Fastify();
app.register(newsRoutes);

beforeAll(async () => {
  await app.ready();
});

afterAll(async () => {
  await app.close();
});

describe('GET /api/v1/news', () => {
  it('returns paginated articles', async () => {
    mockList.mockResolvedValue({
      data: [{ id: '1', title: 'Test' }],
      pagination: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/news',
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.pagination.total).toBe(1);
    expect(body.data).toHaveLength(1);
  });

  it('passes query params to the service', async () => {
    mockList.mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
    });

    await app.inject({
      method: 'GET',
      url: '/api/v1/news?page=2&limit=10&source=TC&tag=ai&sort=trending',
    });

    expect(mockList).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 2,
        limit: 10,
        source: 'TC',
        tag: 'ai',
        sort: 'trending',
      }),
    );
  });

  it('returns 400 for invalid query params', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/news?page=-1',
    });

    expect(res.statusCode).toBe(400);
    const body = JSON.parse(res.body);
    expect(body.error).toBe('VALIDATION_ERROR');
  });
});

describe('GET /api/v1/news/:slug', () => {
  it('returns the article when found', async () => {
    const article = { id: '1', title: 'Test', slug: 'test-abc' };
    mockGetBySlug.mockResolvedValue(article);

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/news/test-abc',
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.data.slug).toBe('test-abc');
  });

  it('returns 404 when article not found', async () => {
    mockGetBySlug.mockResolvedValue(null);

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/news/nonexistent',
    });

    expect(res.statusCode).toBe(404);
    const body = JSON.parse(res.body);
    expect(body.error).toBe('NOT_FOUND');
  });
});
