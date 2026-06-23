import { describe, it, expect } from 'vitest';
import {
  createCommentSchema,
  listCommentsQuerySchema,
} from '../src/modules/comments/comments.validation.js';

describe('createCommentSchema', () => {
  it('accepts minimal valid input', () => {
    const result = createCommentSchema.safeParse({ text: 'Hello' });
    expect(result.success).toBe(true);
  });

  it('accepts input with parentId', () => {
    const result = createCommentSchema.safeParse({
      text: 'Reply',
      parentId: 'ckxyz123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty text', () => {
    const result = createCommentSchema.safeParse({ text: '' });
    expect(result.success).toBe(false);
  });

  it('rejects text over 5000 chars', () => {
    const result = createCommentSchema.safeParse({
      text: 'x'.repeat(5001),
    });
    expect(result.success).toBe(false);
  });

  it('rejects missing text', () => {
    const result = createCommentSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects empty parentId string', () => {
    const result = createCommentSchema.safeParse({
      text: 'Reply',
      parentId: '',
    });
    expect(result.success).toBe(false);
  });

  it('ignores extra fields like user', () => {
    const result = createCommentSchema.safeParse({
      text: 'Hello',
      user: 'should-be-stripped',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect((result.data as Record<string, unknown>).user).toBeUndefined();
    }
  });
});

describe('listCommentsQuerySchema', () => {
  it('accepts empty query', () => {
    const result = listCommentsQuerySchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('coerces limit from string', () => {
    const result = listCommentsQuerySchema.safeParse({ limit: '50' });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.limit).toBe(50);
    }
  });

  it('rejects limit below 1', () => {
    const result = listCommentsQuerySchema.safeParse({ limit: '0' });
    expect(result.success).toBe(false);
  });

  it('rejects limit above 200', () => {
    const result = listCommentsQuerySchema.safeParse({ limit: '201' });
    expect(result.success).toBe(false);
  });

  it('rejects non-numeric limit', () => {
    const result = listCommentsQuerySchema.safeParse({ limit: 'abc' });
    expect(result.success).toBe(false);
  });
});
