import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Prisma } from '@prisma/client';
import {
  VotesServiceError,
  getUpvoteState,
  removeUpvote,
  upvoteArticle,
} from '../src/modules/news/news.votes.service.js';

function buildPrismaMock(overrides: Partial<any> = {}): any {
  return {
    newsArticle: {
      findFirst: vi.fn(async () => ({ id: 'article-1', upvoteCount: 7 })),
      update: vi.fn(async () => ({ upvoteCount: 8 })),
    },
    newsArticleVote: {
      findUnique: vi.fn(async () => null),
      create: vi.fn(async () => ({ id: 'vote-1' })),
      delete: vi.fn(async () => ({ id: 'vote-1' })),
    },
    $transaction: vi.fn(async (ops: any[]) => {
      const results: any[] = [];
      for (const op of ops) results.push(await op);
      return results;
    }),
    ...overrides,
  };
}

describe('upvoteArticle', () => {
  beforeEach(() => vi.clearAllMocks());

  it('creates a vote and increments the counter atomically', async () => {
    const prisma = buildPrismaMock();
    const result = await upvoteArticle(prisma, 'a-slug', 'user-1');
    expect(prisma.newsArticleVote.create).toHaveBeenCalledWith({
      data: { articleId: 'article-1', userId: 'user-1' },
    });
    expect(prisma.newsArticle.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'article-1' },
        data: { upvoteCount: { increment: 1 } },
      }),
    );
    expect(prisma.$transaction).toHaveBeenCalled();
    expect(result).toEqual({ upvoteCount: 8, hasVoted: true });
  });

  it('throws ALREADY_VOTED on the pre-check fast path', async () => {
    const prisma = buildPrismaMock({
      newsArticleVote: {
        findUnique: vi.fn(async () => ({ id: 'existing' })),
        create: vi.fn(),
        delete: vi.fn(),
      },
    });
    await expect(upvoteArticle(prisma, 'a-slug', 'user-1')).rejects.toMatchObject({
      code: 'ALREADY_VOTED',
    });
    expect(prisma.newsArticleVote.create).not.toHaveBeenCalled();
  });

  it('throws ALREADY_VOTED when DB raises P2002 under concurrent writes', async () => {
    const prisma = buildPrismaMock();
    prisma.$transaction = vi.fn(async () => {
      throw new Prisma.PrismaClientKnownRequestError('Unique violation', {
        code: 'P2002',
        clientVersion: '6.x',
      });
    });
    await expect(upvoteArticle(prisma, 'a-slug', 'user-1')).rejects.toMatchObject({
      code: 'ALREADY_VOTED',
    });
  });

  it('throws ARTICLE_NOT_FOUND for missing slug', async () => {
    const prisma = buildPrismaMock({
      newsArticle: { findFirst: vi.fn(async () => null), update: vi.fn() },
    });
    await expect(upvoteArticle(prisma, 'missing', 'user-1')).rejects.toMatchObject({
      code: 'ARTICLE_NOT_FOUND',
    });
  });

  it('rethrows non-P2002 errors', async () => {
    const prisma = buildPrismaMock();
    prisma.$transaction = vi.fn(async () => {
      throw new Error('boom');
    });
    await expect(upvoteArticle(prisma, 'a-slug', 'user-1')).rejects.toThrow('boom');
  });
});

describe('removeUpvote', () => {
  beforeEach(() => vi.clearAllMocks());

  it('deletes the vote and decrements the counter', async () => {
    const prisma = buildPrismaMock({
      newsArticleVote: {
        findUnique: vi.fn(async () => ({ id: 'vote-1' })),
        create: vi.fn(),
        delete: vi.fn(),
      },
      newsArticle: {
        findFirst: vi.fn(async () => ({ id: 'article-1', upvoteCount: 7 })),
        update: vi.fn(async () => ({ upvoteCount: 6 })),
      },
    });
    const result = await removeUpvote(prisma, 'a-slug', 'user-1');
    expect(prisma.newsArticleVote.delete).toHaveBeenCalledWith({ where: { id: 'vote-1' } });
    expect(prisma.newsArticle.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: { upvoteCount: { decrement: 1 } } }),
    );
    expect(result).toEqual({ upvoteCount: 6, hasVoted: false });
  });

  it('throws NOT_VOTED if no vote exists', async () => {
    const prisma = buildPrismaMock();
    await expect(removeUpvote(prisma, 'a-slug', 'user-1')).rejects.toMatchObject({
      code: 'NOT_VOTED',
    });
  });

  it('throws ARTICLE_NOT_FOUND for missing article', async () => {
    const prisma = buildPrismaMock({
      newsArticle: { findFirst: vi.fn(async () => null), update: vi.fn() },
    });
    await expect(removeUpvote(prisma, 'x', 'user-1')).rejects.toMatchObject({
      code: 'ARTICLE_NOT_FOUND',
    });
  });
});

describe('getUpvoteState', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns hasVoted=false when no user provided', async () => {
    const prisma = buildPrismaMock();
    const result = await getUpvoteState(prisma, 'a-slug', null);
    expect(result).toEqual({ upvoteCount: 7, hasVoted: false });
    expect(prisma.newsArticleVote.findUnique).not.toHaveBeenCalled();
  });

  it('returns hasVoted=true when user has voted', async () => {
    const prisma = buildPrismaMock({
      newsArticleVote: {
        findUnique: vi.fn(async () => ({ id: 'vote-1' })),
        create: vi.fn(),
        delete: vi.fn(),
      },
    });
    const result = await getUpvoteState(prisma, 'a-slug', 'user-1');
    expect(result).toEqual({ upvoteCount: 7, hasVoted: true });
  });

  it('returns hasVoted=false when user has not voted', async () => {
    const prisma = buildPrismaMock();
    const result = await getUpvoteState(prisma, 'a-slug', 'user-1');
    expect(result).toEqual({ upvoteCount: 7, hasVoted: false });
  });

  it('throws ARTICLE_NOT_FOUND for missing article', async () => {
    const prisma = buildPrismaMock({
      newsArticle: { findFirst: vi.fn(async () => null), update: vi.fn() },
    });
    await expect(getUpvoteState(prisma, 'x', 'user-1')).rejects.toMatchObject({
      code: 'ARTICLE_NOT_FOUND',
    });
  });
});

describe('VotesServiceError', () => {
  it('carries the code', () => {
    const err = new VotesServiceError('ALREADY_VOTED', 'msg');
    expect(err.code).toBe('ALREADY_VOTED');
  });
});
