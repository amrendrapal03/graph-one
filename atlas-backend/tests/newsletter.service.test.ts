import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  NewsletterServiceError,
  previewUnsubscribeByToken,
  subscribe,
  unsubscribeByToken,
} from '../src/modules/newsletter/newsletter.service.js';

function buildPrismaMock(overrides: Partial<any> = {}): any {
  return {
    newsletterSubscription: {
      findUnique: vi.fn(async () => null),
      create: vi.fn(async ({ data }: any) => ({
        id: 'sub-1',
        email: data.email,
        status: 'ACTIVE',
        unsubscribeToken: data.unsubscribeToken,
        unsubscribedAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
      update: vi.fn(async ({ where, data }: any) => ({
        id: where.id,
        email: 'alice@example.com',
        status: data.status ?? 'ACTIVE',
        unsubscribeToken: data.unsubscribeToken ?? 'preserved',
        unsubscribedAt: data.unsubscribedAt ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
    },
    ...overrides,
  };
}

describe('subscribe', () => {
  beforeEach(() => vi.clearAllMocks());

  it('creates a new subscription with a 64-char hex token', async () => {
    const prisma = buildPrismaMock();
    const result = await subscribe(prisma, { email: 'Alice@Example.com' });
    expect(prisma.newsletterSubscription.create).toHaveBeenCalled();
    expect(result.email).toBe('alice@example.com');
    expect(result.status).toBe('ACTIVE');
    expect(result.unsubscribeToken).toMatch(/^[0-9a-f]{64}$/);
  });

  it('normalizes (lowercase + trim) the email before lookup', async () => {
    const prisma = buildPrismaMock();
    await subscribe(prisma, { email: '  BOB@Example.COM  ' });
    expect(prisma.newsletterSubscription.findUnique).toHaveBeenCalledWith({
      where: { email: 'bob@example.com' },
    });
  });

  it('throws ALREADY_SUBSCRIBED for an active email', async () => {
    const prisma = buildPrismaMock({
      newsletterSubscription: {
        findUnique: vi.fn(async () => ({
          id: 'sub-1',
          email: 'alice@example.com',
          status: 'ACTIVE',
          unsubscribeToken: 'tok',
        })),
        create: vi.fn(),
        update: vi.fn(),
      },
    });
    await expect(subscribe(prisma, { email: 'alice@example.com' })).rejects.toMatchObject({
      code: 'ALREADY_SUBSCRIBED',
    });
  });

  it('reactivates an unsubscribed email with a fresh token', async () => {
    const prisma = buildPrismaMock({
      newsletterSubscription: {
        findUnique: vi.fn(async () => ({
          id: 'sub-1',
          email: 'alice@example.com',
          status: 'UNSUBSCRIBED',
          unsubscribeToken: 'old-token',
        })),
        create: vi.fn(),
        update: vi.fn(async ({ data }: any) => ({
          id: 'sub-1',
          email: 'alice@example.com',
          status: data.status,
          unsubscribeToken: data.unsubscribeToken,
          unsubscribedAt: data.unsubscribedAt,
        })),
      },
    });
    const result = await subscribe(prisma, { email: 'alice@example.com' });
    expect(result.status).toBe('ACTIVE');
    expect(result.unsubscribeToken).toMatch(/^[0-9a-f]{64}$/);
    expect(result.unsubscribeToken).not.toBe('old-token');
  });
});

describe('unsubscribeByToken', () => {
  beforeEach(() => vi.clearAllMocks());

  it('flips status to UNSUBSCRIBED and sets unsubscribedAt', async () => {
    const prisma = buildPrismaMock({
      newsletterSubscription: {
        findUnique: vi.fn(async () => ({
          id: 'sub-1',
          email: 'alice@example.com',
          status: 'ACTIVE',
          unsubscribeToken: 'tok-xyz',
        })),
        create: vi.fn(),
        update: vi.fn(async ({ data }: any) => ({
          id: 'sub-1',
          email: 'alice@example.com',
          status: data.status,
          unsubscribeToken: 'tok-xyz',
          unsubscribedAt: data.unsubscribedAt,
        })),
      },
    });
    const result = await unsubscribeByToken(prisma, 'tok-xyz');
    expect(result.status).toBe('UNSUBSCRIBED');
    expect(result.unsubscribedAt).toBeInstanceOf(Date);
  });

  it('throws NOT_FOUND for unknown token', async () => {
    const prisma = buildPrismaMock();
    await expect(unsubscribeByToken(prisma, 'unknown')).rejects.toMatchObject({
      code: 'NOT_FOUND',
    });
  });

  it('throws ALREADY_UNSUBSCRIBED when status is already UNSUBSCRIBED', async () => {
    const prisma = buildPrismaMock({
      newsletterSubscription: {
        findUnique: vi.fn(async () => ({
          id: 'sub-1',
          email: 'alice@example.com',
          status: 'UNSUBSCRIBED',
          unsubscribeToken: 'tok',
        })),
        create: vi.fn(),
        update: vi.fn(),
      },
    });
    await expect(unsubscribeByToken(prisma, 'tok')).rejects.toMatchObject({
      code: 'ALREADY_UNSUBSCRIBED',
    });
  });
});

describe('previewUnsubscribeByToken (GET path)', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns a masked email and current status without mutating state', async () => {
    const prisma = buildPrismaMock({
      newsletterSubscription: {
        findUnique: vi.fn(async () => ({ email: 'alice@example.com', status: 'ACTIVE' })),
        create: vi.fn(),
        update: vi.fn(),
      },
    });
    const result = await previewUnsubscribeByToken(prisma, 'tok');
    expect(result.maskedEmail).toBe('al***@example.com');
    expect(result.status).toBe('ACTIVE');
    expect(prisma.newsletterSubscription.update).not.toHaveBeenCalled();
  });

  it('handles short local parts safely', async () => {
    const prisma = buildPrismaMock({
      newsletterSubscription: {
        findUnique: vi.fn(async () => ({ email: 'a@example.com', status: 'ACTIVE' })),
        create: vi.fn(),
        update: vi.fn(),
      },
    });
    const result = await previewUnsubscribeByToken(prisma, 'tok');
    expect(result.maskedEmail).toBe('a***@example.com');
  });

  it('throws NOT_FOUND for unknown token', async () => {
    const prisma = buildPrismaMock();
    await expect(previewUnsubscribeByToken(prisma, 'x')).rejects.toMatchObject({
      code: 'NOT_FOUND',
    });
  });
});

describe('NewsletterServiceError', () => {
  it('carries the code', () => {
    const err = new NewsletterServiceError('NOT_FOUND', 'msg');
    expect(err.code).toBe('NOT_FOUND');
  });
});
