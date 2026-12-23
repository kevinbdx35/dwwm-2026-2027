// Tests for l1b-le-panier/billetterie.js - run them with: npx vitest run l1b-le-panier.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { ticketsTotal } = await import(pathToFileURL(path.join(dir, 'l1b-le-panier', 'billetterie.js')).href);

describe('ticketsTotal', () => {
  it('additionne prix × quantité, en centimes', () => {
    expect(ticketsTotal([{ priceCents: 800, quantity: 2 }, { priceCents: 500, quantity: 1 }])).toBe(2100);
  });

  it('un panier vide coûte 0', () => {
    expect(ticketsTotal([])).toBe(0);
  });

  it('RangeError si la quantité vaut 0, -1 ou 1.5', () => {
    for (const quantity of [0, -1, 1.5]) {
      expect(() => ticketsTotal([{ priceCents: 800, quantity }])).toThrow(RangeError);
    }
  });
});
