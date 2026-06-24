import type { PrismaClient } from '@prisma/client';
import { Prisma } from '@prisma/client';

export class VotesServiceError extends Error {
  constructor(
    public code: 'ARTICLE_NOT_FOUND' | 'ALREADY_VOTED' | 'NOT_VOTED',
    message: string,
  ) {
    super(message);
    this.name = 'VotesServiceError';
  }
}

async function findPublishedArticle(prisma: PrismaClient, slug: string) {
  const article = await prisma.newsArticle.findFirst({
    where: { slug, status: 'PUBLISHED' },
    select: { id: true, upvoteCount: true },
  });
  if (!article) {
    throw new VotesServiceError('ARTICLE_NOT_FOUND', `No published article for slug ${slug}`);
  }
  return article;
}

export async function upvoteArticle(
  prisma: PrismaClient,
  slug: string,
  userId: string,
): Promise<{ upvoteCount: number; hasVoted: true }> {
  const article = await findPublishedArticle(prisma, slug);

  // DB-level unique (articleId, userId) constraint is the source of truth.
  // The pre-check is a fast path; the catch below handles the concurrent-write race.
  const existing = await prisma.newsArticleVote.findUnique({
    where: { articleId_userId: { articleId: article.id, userId } },
  });
  if (existing) {
    throw new VotesServiceError('ALREADY_VOTED', 'User has already upvoted this article');
  }

  try {
    const [, updated] = await prisma.$transaction([
      prisma.newsArticleVote.create({
        data: { articleId: article.id, userId },
      }),
      prisma.newsArticle.update({
        where: { id: article.id },
        data: { upvoteCount: { increment: 1 } },
        select: { upvoteCount: true },
      }),
    ]);
    return { upvoteCount: updated.upvoteCount, hasVoted: true };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new VotesServiceError('ALREADY_VOTED', 'User has already upvoted this article');
    }
    throw err;
  }
}

export async function removeUpvote(
  prisma: PrismaClient,
  slug: string,
  userId: string,
): Promise<{ upvoteCount: number; hasVoted: false }> {
  const article = await findPublishedArticle(prisma, slug);

  const existing = await prisma.newsArticleVote.findUnique({
    where: { articleId_userId: { articleId: article.id, userId } },
  });
  if (!existing) {
    throw new VotesServiceError('NOT_VOTED', 'User has not upvoted this article');
  }

  const [, updated] = await prisma.$transaction([
    prisma.newsArticleVote.delete({ where: { id: existing.id } }),
    prisma.newsArticle.update({
      where: { id: article.id },
      data: { upvoteCount: { decrement: 1 } },
      select: { upvoteCount: true },
    }),
  ]);

  return { upvoteCount: updated.upvoteCount, hasVoted: false };
}

export async function getUpvoteState(
  prisma: PrismaClient,
  slug: string,
  userId: string | null,
): Promise<{ upvoteCount: number; hasVoted: boolean }> {
  const article = await findPublishedArticle(prisma, slug);
  if (!userId) {
    return { upvoteCount: article.upvoteCount, hasVoted: false };
  }
  const vote = await prisma.newsArticleVote.findUnique({
    where: { articleId_userId: { articleId: article.id, userId } },
  });
  return { upvoteCount: article.upvoteCount, hasVoted: vote !== null };
}
