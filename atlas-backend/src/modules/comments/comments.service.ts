import type { PrismaClient, NewsComment } from '@prisma/client';
import type { CreateCommentInput, ListCommentsQuery } from './comments.validation.js';

export class CommentsServiceError extends Error {
  constructor(
    public code:
      | 'ARTICLE_NOT_FOUND'
      | 'PARENT_NOT_FOUND'
      | 'PARENT_ARTICLE_MISMATCH'
      | 'REPLY_DEPTH_EXCEEDED',
    message: string,
  ) {
    super(message);
    this.name = 'CommentsServiceError';
  }
}

type ReplyShape = Pick<NewsComment, 'id' | 'userId' | 'userName' | 'text' | 'points' | 'createdAt' | 'parentId'>;

type ThreadedComment = ReplyShape & { replies: ReplyShape[] };

export async function listCommentsByArticleSlug(
  prisma: PrismaClient,
  slug: string,
  query: ListCommentsQuery,
): Promise<{ data: ThreadedComment[]; total: number; page: number; limit: number; pages: number }> {
  const article = await prisma.newsArticle.findFirst({
    where: { slug, status: 'PUBLISHED' },
    select: { id: true },
  });

  if (!article) {
    throw new CommentsServiceError('ARTICLE_NOT_FOUND', `No published article for slug ${slug}`);
  }

  const { page, limit } = query;
  const skip = (page - 1) * limit;

  const [topLevel, total] = await Promise.all([
    prisma.newsComment.findMany({
      where: { articleId: article.id, parentId: null },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        replies: {
          orderBy: { createdAt: 'asc' },
        },
      },
    }),
    prisma.newsComment.count({
      where: { articleId: article.id, parentId: null },
    }),
  ]);

  return {
    data: topLevel.map((c) => ({
      id: c.id,
      parentId: c.parentId,
      userId: c.userId,
      userName: c.userName,
      text: c.text,
      points: c.points,
      createdAt: c.createdAt,
      replies: c.replies.map((r) => ({
        id: r.id,
        parentId: r.parentId,
        userId: r.userId,
        userName: r.userName,
        text: r.text,
        points: r.points,
        createdAt: r.createdAt,
      })),
    })),
    total,
    page,
    limit,
    pages: Math.ceil(total / limit),
  };
}

function safeDisplayName(user: { id: string; name: string | null }): string {
  if (user.name && user.name.trim().length > 0) {
    return user.name.trim();
  }
  return `user_${user.id.slice(-6)}`;
}

export async function createCommentForArticleSlug(
  prisma: PrismaClient,
  slug: string,
  user: { id: string; name: string | null },
  input: CreateCommentInput,
): Promise<NewsComment> {
  const article = await prisma.newsArticle.findFirst({
    where: { slug, status: 'PUBLISHED' },
    select: { id: true },
  });

  if (!article) {
    throw new CommentsServiceError('ARTICLE_NOT_FOUND', `No published article for slug ${slug}`);
  }

  if (input.parentId) {
    const parent = await prisma.newsComment.findUnique({
      where: { id: input.parentId },
      select: { id: true, articleId: true, parentId: true },
    });

    if (!parent) {
      throw new CommentsServiceError('PARENT_NOT_FOUND', `Parent comment ${input.parentId} not found`);
    }
    if (parent.articleId !== article.id) {
      throw new CommentsServiceError('PARENT_ARTICLE_MISMATCH', 'Parent comment belongs to a different article');
    }
    if (parent.parentId !== null) {
      throw new CommentsServiceError('REPLY_DEPTH_EXCEEDED', 'Replies can only be one level deep');
    }
  }

  return prisma.newsComment.create({
    data: {
      articleId: article.id,
      parentId: input.parentId ?? null,
      userId: user.id,
      userName: safeDisplayName(user),
      text: input.text,
    },
  });
}
