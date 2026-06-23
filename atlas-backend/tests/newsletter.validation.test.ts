import { describe, it, expect } from 'vitest';
import {
  subscribeSchema,
  unsubscribeBodySchema,
  unsubscribeQuerySchema,
} from '../src/modules/newsletter/newsletter.validation.js';

describe('subscribeSchema', () => {
  it('accepts a valid email', () => {
    const result = subscribeSchema.safeParse({ email: 'alice@example.com' });
    expect(result.success).toBe(true);
  });

  it('rejects missing email', () => {
    const result = subscribeSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects invalid email format', () => {
    const result = subscribeSchema.safeParse({ email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects emails over 254 chars', () => {
    const local = 'a'.repeat(250);
    const result = subscribeSchema.safeParse({ email: `${local}@example.com` });
    expect(result.success).toBe(false);
  });
});

describe('unsubscribeBodySchema (token-only)', () => {
  it('accepts a valid token', () => {
    const result = unsubscribeBodySchema.safeParse({ token: 'a'.repeat(32) });
    expect(result.success).toBe(true);
  });

  it('rejects missing token', () => {
    const result = unsubscribeBodySchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects email-only body (security: prevents unsubscribing others)', () => {
    const result = unsubscribeBodySchema.safeParse({ email: 'alice@example.com' });
    expect(result.success).toBe(false);
  });

  it('rejects short token', () => {
    const result = unsubscribeBodySchema.safeParse({ token: 'short' });
    expect(result.success).toBe(false);
  });
});

describe('unsubscribeQuerySchema', () => {
  it('accepts a valid token', () => {
    const result = unsubscribeQuerySchema.safeParse({ token: 'a'.repeat(32) });
    expect(result.success).toBe(true);
  });

  it('rejects missing token', () => {
    const result = unsubscribeQuerySchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects short token', () => {
    const result = unsubscribeQuerySchema.safeParse({ token: 'short' });
    expect(result.success).toBe(false);
  });
});
