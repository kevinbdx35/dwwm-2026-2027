// Tests for l1c-le-prix/prix.js - run them with: npx vitest run l1c-le-prix.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { formatPrice } = await import(pathToFileURL(path.join(dir, 'l1c-le-prix', 'prix.js')).href);

describe('formatPrice', () => {
  it('8,00 €, 12,50 €, puis 0,05 €', () => {
    for (const [cents, expected] of [
      [800, '8,00 €'],
      [1250, '12,50 €'],
      [5, '0,05 €'],
    ]) {
      expect(formatPrice(cents), `formatPrice(${cents})`).toBe(expected);
    }
  });

  it('TypeError pour un prix qui n\'est pas un entier', () => {
    for (const cents of ['800', 12.5, Number.NaN]) {
      expect(() => formatPrice(cents)).toThrow(TypeError);
    }
  });
});
