import type { PrismaClient } from '@prisma/client';
import type { SubscribeInput, UnsubscribeInput } from './subscriptions.schema.js';

export class SubscriptionsServiceError extends Error {
  constructor(
    public code: 'INVALID_EMAIL' | 'INVALID_TYPE' | 'SUBSCRIPTION_NOT_FOUND',
    message: string,
  ) {
    super(message);
    this.name = 'SubscriptionsServiceError';
  }
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function generateUnsubscribeToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Upserts a subscription based on email and type.
 */
export async function subscribe(
  prisma: PrismaClient,
  input: SubscribeInput,
) {
  const email = normalizeEmail(input.email);
  const type = input.type;

  const existing = await prisma.newsletterSubscription.findUnique({
    where: { email_type: { email, type } },
  });

  if (existing) {
    if (existing.status === 'ACTIVE') {
      // Update preferences if provided
      if (input.preferences) {
        await prisma.newsletterSubscription.update({
          where: { id: existing.id },
          data: { preferences: input.preferences as any },
        });
      }
      return {
        subscribed: true,
        type,
        email,
        already_subscribed: true,
        reactivated: false,
      };
    } else {
      // Reactivate
      await prisma.newsletterSubscription.update({
        where: { id: existing.id },
        data: {
          status: 'ACTIVE',
          unsubscribedAt: null,
          unsubscribeToken: generateUnsubscribeToken(),
          preferences: (input.preferences ?? existing.preferences) as any,
        },
      });
      return {
        subscribed: true,
        type,
        email,
        already_subscribed: false,
        reactivated: true,
      };
    }
  }

  // Create new
  await prisma.newsletterSubscription.create({
    data: {
      email,
      type,
      status: 'ACTIVE',
      unsubscribeToken: generateUnsubscribeToken(),
      preferences: (input.preferences ?? {}) as any,
    },
  });

  return {
    subscribed: true,
    type,
    email,
    already_subscribed: false,
    reactivated: false,
  };
}

/**
 * Unsubscribes a user from a specific subscription type.
 */
export async function unsubscribe(
  prisma: PrismaClient,
  input: UnsubscribeInput,
) {
  const email = normalizeEmail(input.email);
  const type = input.type;

  const existing = await prisma.newsletterSubscription.findUnique({
    where: { email_type: { email, type } },
  });

  if (!existing) {
    throw new SubscriptionsServiceError('SUBSCRIPTION_NOT_FOUND', 'Subscription not found');
  }

  if (existing.status !== 'UNSUBSCRIBED') {
    await prisma.newsletterSubscription.update({
      where: { id: existing.id },
      data: { status: 'UNSUBSCRIBED', unsubscribedAt: new Date() },
    });
  }

  return { unsubscribed: true };
}

/**
 * Retrieves the status of all subscriptions for a given email.
 */
export async function getStatus(prisma: PrismaClient, rawEmail: string) {
  const email = normalizeEmail(rawEmail);

  const subscriptions = await prisma.newsletterSubscription.findMany({
    where: { email },
    select: { type: true, status: true, createdAt: true },
  });

  return {
    email,
    subscriptions: subscriptions.map((sub) => ({
      type: sub.type,
      is_active: sub.status === 'ACTIVE',
      created_at: sub.createdAt,
    })),
  };
}
