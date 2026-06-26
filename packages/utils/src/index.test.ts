import { describe, expect, it } from 'vitest';
import { isDefined, omit, pick, slugify } from './index.js';

describe('utils', () => {
  it('omits keys', () => {
    expect(omit({ a: 1, b: 2 }, ['b'])).toEqual({ a: 1 });
  });

  it('picks keys', () => {
    expect(pick({ a: 1, b: 2 }, ['a'])).toEqual({ a: 1 });
  });

  it('checks defined', () => {
    expect(isDefined(null)).toBe(false);
    expect(isDefined('x')).toBe(true);
  });

  it('slugifies', () => {
    expect(slugify('Hello World!')).toBe('hello-world');
  });
});
