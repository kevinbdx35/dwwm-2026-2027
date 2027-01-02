// Tests for defi-s14-greve-bitume/src/logic.js (palier 2) - run them from the defi-s14-greve-bitume folder:
// npx vitest run defi-s14-greve-bitume.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { sortProducts } = await import(
  /* @vite-ignore */ path.resolve(dir, 'defi-s14-greve-bitume', 'src', 'logic.js')
);

// Other invented products, not the ones of data.js, not in the order of their price.
const products = () => [
  { id: 'wax', price: 4 },
  { id: 'trucks', price: 52 },
  { id: 'derives', price: 38 },
  { id: 'roulements', price: 19 },
];

test('sortProducts : "croissant" range du moins cher au plus cher', () => {
  expect(sortProducts(products(), 'croissant').map((item) => item.id)).toEqual(['wax', 'roulements', 'derives', 'trucks']);
});

test('sortProducts : "decroissant" range du plus cher au moins cher', () => {
  expect(sortProducts(products(), 'decroissant').map((item) => item.id)).toEqual(['trucks', 'derives', 'roulements', 'wax']);
});

test('sortProducts : "selection" garde l\'ordre reçu, dans un nouveau tableau', () => {
  const received = products();
  const sorted = sortProducts(received, 'selection');
  expect(sorted.map((item) => item.id)).toEqual(['wax', 'trucks', 'derives', 'roulements']);
  expect(sorted).not.toBe(received);
});

test('sortProducts : le tableau reçu ne change pas', () => {
  const received = products();
  const sorted = sortProducts(received, 'croissant');
  expect(sorted.length).toBe(4);
  expect(received.map((item) => item.id)).toEqual(['wax', 'trucks', 'derives', 'roulements']);
});
