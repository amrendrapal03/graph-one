import type { PrismaClient, NewsletterSubscription } from '@prisma/client';
import type { SubscribeInput, UnsubscribeBody } from './newsletter.validation.js';

export class NewsletterServiceError extends Error {
  constructor(
    public code: 'ALREADY_SUBSCRIBED' | 'NOT_FOUND' | 'ALREADY_UNSUBSCRIBED',
    message: string,
  ) {
    super(message);
    this.name = 'NewsletterServiceError';
  }
}

function generateUnsubscribeToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function subscribe(
  prisma: PrismaClient,
  input: SubscribeInput,
): Promise<{ id: string; email: string; status: 'ACTIVE'; unsubscribeToken: string }> {
  const email = normalizeEmail(input.email);

  const existing = await prisma.newsletterSubscription.findUnique({ where: { email } });

  if (existing) {
    if (existing.status === 'ACTIVE') {
      throw new NewsletterServiceError('ALREADY_SUBSCRIBED', 'Email already subscribed');
    }
    const reactivated = await prisma.newsletterSubscription.update({
      where: { id: existing.id },
      data: {
        status: 'ACTIVE',
        unsubscribedAt: null,
        unsubscribeToken: generateUnsubscribeToken(),
      },
    });
    return {
      id: reactivated.id,
      email: reactivated.email,
      status: 'ACTIVE',
      unsubscribeToken: reactivated.unsubscribeToken,
    };
  }

  const created = await prisma.newsletterSubscription.create({
    data: {
      email,
      unsubscribeToken: generateUnsubscribeToken(),
    },
  });

  return {
    id: created.id,
    email: created.email,
    status: 'ACTIVE',
    unsubscribeToken: created.unsubscribeToken,
  };
}

export async function unsubscribeByToken(
  prisma: PrismaClient,
  token: string,
): Promise<NewsletterSubscription> {
  const subscription = await prisma.newsletterSubscription.findUnique({
    where: { unsubscribeToken: token },
  });
  if (!subscription) {
    throw new NewsletterServiceError('NOT_FOUND', 'Subscription not found');
  }
  if (subscription.status === 'UNSUBSCRIBED') {
    throw new NewsletterServiceError('ALREADY_UNSUBSCRIBED', 'Already unsubscribed');
  }
  return prisma.newsletterSubscription.update({
    where: { id: subscription.id },
    data: { status: 'UNSUBSCRIBED', unsubscribedAt: new Date() },
  });
}

export async function unsubscribe(
  prisma: PrismaClient,
  input: UnsubscribeBody,
): Promise<NewsletterSubscription> {
  if (input.token) {
    return unsubscribeByToken(prisma, input.token);
  }
  const email = normalizeEmail(input.email!);
  const subscription = await prisma.newsletterSubscription.findUnique({ where: { email } });
  if (!subscription) {
    throw new NewsletterServiceError('NOT_FOUND', 'Subscription not found');
  }
  if (subscription.status === 'UNSUBSCRIBED') {
    throw new NewsletterServiceError('ALREADY_UNSUBSCRIBED', 'Already unsubscribed');
  }
  return prisma.newsletterSubscription.update({
    where: { id: subscription.id },
    data: { status: 'UNSUBSCRIBED', unsubscribedAt: new Date() },
  });
}
