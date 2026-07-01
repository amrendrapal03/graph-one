import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  CommentsServiceError,
  createCommentForArticleSlug,
  listCommentsByArticleSlug,
} from '../src/modules/comments/comments.service.js';

function buildPrismaMock(overrides: Partial<any> = {}): any {
  return {
    newsArticle: {
      findFirst: vi.fn(async () => ({ id: 'article-1' })),
    },
    newsComment: {
      findMany: vi.fn(async () => []),
      count: vi.fn(async () => 0),
      findUnique: vi.fn(async () => null),
      create: vi.fn(async ({ data }: any) => ({
        id: 'comment-1',
        articleId: data.articleId,
        parentId: data.parentId,
        userId: data.userId,
        userName: data.userName,
        text: data.text,
        points: 0,
        createdAt: new Date('2026-06-21T00:00:00Z'),
        updatedAt: new Date('2026-06-21T00:00:00Z'),
      })),
    },
    ...overrides,
  };
}

const USER = { id: 'cuid_abcdef123456', name: 'Alice' };
const NAMELESS_USER = { id: 'cuid_xyz789ghijkl', name: null };

describe('createCommentForArticleSlug', () => {
  beforeEach(() => vi.clearAllMocks());

  it('creates a top-level comment for a published article', async () => {
    const prisma = buildPrismaMock();
    const result = await createCommentForArticleSlug(prisma, 'a-slug', USER, { text: 'Hello' });
    expect(prisma.newsArticle.findFirst).toHaveBeenCalledWith({
      where: { slug: 'a-slug', status: 'PUBLISHED' },
      select: { id: true },
    });
    expect(prisma.newsComment.create).toHaveBeenCalledWith({
      data: {
        articleId: 'article-1',
        parentId: null,
        userId: USER.id,
        userName: 'Alice',
        text: 'Hello',
      },
    });
    expect(result.userId).toBe(USER.id);
    expect(result.userName).toBe('Alice');
  });

  it('uses safe fallback display name when user.name is null (no email exposure)', async () => {
    const prisma = buildPrismaMock();
    await createCommentForArticleSlug(prisma, 'a-slug', NAMELESS_USER, { text: 'Hi' });
    const call = prisma.newsComment.create.mock.calls[0][0];
    expect(call.data.userName).toBe('user_ghijkl');
    expect(call.data.userName).not.toContain('@');
  });

  it('throws ARTICLE_NOT_FOUND when no published article', async () => {
    const prisma = buildPrismaMock({
      newsArticle: { findFirst: vi.fn(async () => null) },
    });
    await expect(
      createCommentForArticleSlug(prisma, 'missing', USER, { text: 'Hi' }),
    ).rejects.toMatchObject({ code: 'ARTICLE_NOT_FOUND' });
  });

  it('throws PARENT_NOT_FOUND when parentId does not exist', async () => {
    const prisma = buildPrismaMock();
    prisma.newsComment.findUnique = vi.fn(async () => null);
    await expect(
      createCommentForArticleSlug(prisma, 'a-slug', USER, { text: 'Reply', parentId: 'p1' }),
    ).rejects.toMatchObject({ code: 'PARENT_NOT_FOUND' });
  });

  it('throws PARENT_ARTICLE_MISMATCH when parent belongs to a different article', async () => {
    const prisma = buildPrismaMock();
    prisma.newsComment.findUnique = vi.fn(async () => ({
      id: 'p1', articleId: 'other-article', parentId: null,
    }));
    await expect(
      createCommentForArticleSlug(prisma, 'a-slug', USER, { text: 'Reply', parentId: 'p1' }),
    ).rejects.toMatchObject({ code: 'PARENT_ARTICLE_MISMATCH' });
  });

  it('throws REPLY_DEPTH_EXCEEDED for reply-to-reply', async () => {
    const prisma = buildPrismaMock();
    prisma.newsComment.findUnique = vi.fn(async () => ({
      id: 'p1', articleId: 'article-1', parentId: 'grandparent',
    }));
    await expect(
      createCommentForArticleSlug(prisma, 'a-slug', USER, { text: 'Reply', parentId: 'p1' }),
    ).rejects.toMatchObject({ code: 'REPLY_DEPTH_EXCEEDED' });
  });

  it('accepts a valid one-level-deep reply', async () => {
    const prisma = buildPrismaMock();
    prisma.newsComment.findUnique = vi.fn(async () => ({
      id: 'p1', articleId: 'article-1', parentId: null,
    }));
    const result = await createCommentForArticleSlug(prisma, 'a-slug', USER, {
      text: 'Reply', parentId: 'p1',
    });
    expect(result.parentId).toBe('p1');
  });
});

describe('listCommentsByArticleSlug', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns threaded comments with replies', async () => {
    const prisma = buildPrismaMock({
      newsComment: {
        findMany: vi.fn(async () => [
          {
            id: 'c1', parentId: null, userId: 'u1', userName: 'Alice',
            text: 'Top', points: 5,
            createdAt: new Date('2026-06-21T00:00:00Z'),
            replies: [
              {
                id: 'c2', parentId: 'c1', userId: 'u2', userName: 'Bob',
                text: 'Reply', points: 2,
                createdAt: new Date('2026-06-21T00:01:00Z'),
              },
            ],
          },
        ]),
        count: vi.fn(async () => 1),
        findUnique: vi.fn(async () => null),
        create: vi.fn(),
      },
    });

    const result = await listCommentsByArticleSlug(prisma, 'a-slug', { page: 1, limit: 20 });
    expect(result.total).toBe(1);
    expect(result.data).toHaveLength(1);
    const top = result.data[0]!;
    expect(top.replies).toHaveLength(1);
    expect(top.replies[0]!.userName).toBe('Bob');
    expect(top).not.toHaveProperty('email');
  });

  it('throws ARTICLE_NOT_FOUND when slug missing', async () => {
    const prisma = buildPrismaMock({
      newsArticle: { findFirst: vi.fn(async () => null) },
    });
    await expect(listCommentsByArticleSlug(prisma, 'missing', { page: 1, limit: 20 })).rejects.toMatchObject({
      code: 'ARTICLE_NOT_FOUND',
    });
  });

  it('honors the limit parameter', async () => {
    const prisma = buildPrismaMock();
    await listCommentsByArticleSlug(prisma, 'a-slug', { page: 1, limit: 10 });
    expect(prisma.newsComment.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 10 }),
    );
  });

  it('exposes only safe fields (no email, no internal IDs leaked unintentionally)', async () => {
    const prisma = buildPrismaMock({
      newsComment: {
        findMany: vi.fn(async () => [
          {
            id: 'c1', parentId: null, userId: 'u1', userName: 'Alice',
            text: 'Hi', points: 0,
            createdAt: new Date(),
            replies: [],
          },
        ]),
        count: vi.fn(async () => 1),
        findUnique: vi.fn(async () => null),
        create: vi.fn(),
      },
    });
    const result = await listCommentsByArticleSlug(prisma, 'a-slug', { page: 1, limit: 20 });
    const c = result.data[0] as Record<string, unknown>;
    expect(Object.keys(c).sort()).toEqual(
      ['createdAt', 'id', 'parentId', 'points', 'replies', 'text', 'userId', 'userName'].sort(),
    );
  });
});

describe('CommentsServiceError', () => {
  it('carries the code and is instanceof Error', () => {
    const err = new CommentsServiceError('ARTICLE_NOT_FOUND', 'msg');
    expect(err).toBeInstanceOf(Error);
    expect(err.code).toBe('ARTICLE_NOT_FOUND');
  });
});
