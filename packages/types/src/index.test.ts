import { describe, expect, it } from 'vitest';
import { err, isErr, isOk, ok } from './index.js';

describe('Result', () => {
  it('creates ok result', () => {
    const result = ok(42);
    expect(isOk(result)).toBe(true);
    if (isOk(result)) {
      expect(result.value).toBe(42);
    }
  });

  it('creates err result', () => {
    const result = err('failed');
    expect(isErr(result)).toBe(true);
    if (isErr(result)) {
      expect(result.error).toBe('failed');
    }
  });
});
