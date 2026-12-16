// Tests for defi-s12-orion/logic.js (palier 2) - run them from s12-exercices with:
// npx vitest run defi-s12-orion.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { countPlaces, computeTotal, placesText } = await import(/* @vite-ignore */ path.resolve(dir, 'defi-s12-orion', 'logic.js'));

// Other prices than tarifs.js: the function must use the prices it receives.
const prices = { siege: 30, couchette: 50, cabine: 120 };

test('countPlaces : les places de chaque sorte, additionnées', () => {
  expect(countPlaces({ siege: 2, couchette: 1, cabine: 0 })).toBe(3);
  expect(countPlaces({ siege: 0, couchette: 0, cabine: 4 })).toBe(4);
});

test('computeTotal : le prix de chaque place, additionné', () => {
  expect(computeTotal({ siege: 2, couchette: 1, cabine: 0 }, prices)).toBe(110);
  expect(computeTotal({ siege: 0, couchette: 1, cabine: 1 }, prices)).toBe(170);
});

test('computeTotal : aucune place, 0 euro', () => {
  expect(computeTotal({ siege: 0, couchette: 0, cabine: 0 }, prices)).toBe(0);
});

test('placesText : une place, puis plusieurs', () => {
  expect(placesText(1)).toBe('Pour 1 place.');
  expect(placesText(3)).toBe('Pour 3 places.');
  expect(placesText(10)).toBe('Pour 10 places.');
});

test('placesText : aucune place', () => {
  expect(placesText(0)).toBe("Aucune place choisie pour l'instant.");
});
