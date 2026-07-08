import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Hono } from 'hono';
import type { PrismaClient } from '@prisma/client';
import { newsRoutes } from '../src/modules/news/news.routes.js';
import type { Env } from '../src/config/db.js';
import type { UserRecord } from '../src/modules/auth/repository.js';
import { UserRole, UserPlan } from '@prisma/client';

// Mock the requireAuth middleware to bypass authentication for tests where user is mock-injected
vi.mock('../src/modules/auth/auth.middleware.js', () => {
  return {
    requireAuth: async (c: any, next: any) => {
      c.set('user', {
        id: 'user-123',
        email: 'submitter@example.com',
        name: 'Submitter',
        role: UserRole.USER,
        plan: UserPlan.FREE,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as UserRecord);
      await next();
    },
  };
});

const mockPrisma = {
  startup: {
    findUnique: vi.fn(),
  },
  newsArticle: {
    findUnique: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
  },
  newsEntityLink: {
    createMany: vi.fn(),
  },
} as unknown as PrismaClient;

type TestEnv = {
  Bindings: Env;
  Variables: { prisma: PrismaClient; user: UserRecord };
};

const app = new Hono<TestEnv>();
app.use('*', async (c, next) => {
  c.set('prisma', mockPrisma);
  await next();
});
app.route('/api/v1/news', newsRoutes);

describe('POST /api/v1/news (User Submission)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('submits a valid news article and links it to startup if startupSlug matches', async () => {
    const startup = {
      id: 'startup-999',
      name: 'OpenAI',
      slug: 'openai',
    };
    vi.mocked(mockPrisma.startup.findUnique).mockResolvedValue(startup as any);
    vi.mocked(mockPrisma.newsArticle.findUnique).mockResolvedValue(null);
    vi.mocked(mockPrisma.newsArticle.findFirst).mockResolvedValue(null);

    const createdArticle = {
      id: 'article-123',
      title: 'OpenAI releases new voice API',
      slug: 'openai-releases-new-voice-api',
      canonicalUrl: 'https://openai.com/blog/voice-api',
      sourceName: 'openai.com',
      sourceUrl: 'https://openai.com/blog/voice-api',
      author: 'Submitter',
      status: 'PUBLISHED',
    };
    vi.mocked(mockPrisma.newsArticle.create).mockResolvedValue(createdArticle as any);

    const response = await app.request('/api/v1/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'OpenAI releases new voice API',
        canonicalUrl: 'https://openai.com/blog/voice-api',
        summary: 'Voice coding agent release details.',
        category: 'Models',
        startupSlug: 'openai',
      }),
    });

    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.id).toBe('article-123');

    expect(mockPrisma.startup.findUnique).toHaveBeenCalledWith({
      where: { slug: 'openai' },
      select: { id: true, name: true },
    });
    expect(mockPrisma.newsArticle.create).toHaveBeenCalled();
    expect(mockPrisma.newsEntityLink.createMany).toHaveBeenCalledWith({
      data: [
        {
          articleId: 'article-123',
          entityType: 'STARTUP',
          entityId: 'startup-999',
          entityName: 'OpenAI',
        },
      ],
    });
  });

  it('rejects submission with invalid fields', async () => {
    const response = await app.request('/api/v1/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: '', // Empty title
        canonicalUrl: 'not-a-url',
      }),
    });

    expect(response.status).toBe(400);
  });
});
