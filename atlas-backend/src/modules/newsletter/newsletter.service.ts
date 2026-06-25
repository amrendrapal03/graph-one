import type { PrismaClient, NewsletterSubscription } from '@prisma/client';
import type { SubscribeInput } from './newsletter.validation.js';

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

function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '***';
  const visible = local.length <= 2 ? local[0] ?? '*' : `${local.slice(0, 2)}`;
  return `${visible}***@${domain}`;
}

export async function subscribe(
  prisma: PrismaClient,
  input: SubscribeInput,
): Promise<{ id: string; email: string; status: 'ACTIVE'; unsubscribeToken: string }> {
  const email = normalizeEmail(input.email);

  const existing = await prisma.newsletterSubscription.findFirst({ 
    where: { email, type: 'WEEKLY_DIGEST' } 
  });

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

export async function previewUnsubscribeByToken(
  prisma: PrismaClient,
  token: string,
): Promise<{ maskedEmail: string; status: 'ACTIVE' | 'UNSUBSCRIBED' }> {
  const subscription = await prisma.newsletterSubscription.findUnique({
    where: { unsubscribeToken: token },
    select: { email: true, status: true },
  });
  if (!subscription) {
    throw new NewsletterServiceError('NOT_FOUND', 'Subscription not found');
  }
  return {
    maskedEmail: maskEmail(subscription.email),
    status: subscription.status,
  };
}
