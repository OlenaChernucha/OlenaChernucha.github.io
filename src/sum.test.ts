import { describe, expect, it } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('додає два числа', () => {
    expect(sum(2, 3)).toBe(5);
  });
});