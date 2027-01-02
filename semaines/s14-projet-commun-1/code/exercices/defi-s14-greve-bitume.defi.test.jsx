// Tests for defi-s14-greve-bitume/src/logic.js (palier 3) - run them from the defi-s14-greve-bitume folder:
// npx vitest run defi-s14-greve-bitume.defi.test.jsx
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { groupByCategory, validateReservation } = await import(
  /* @vite-ignore */ path.resolve(dir, 'defi-s14-greve-bitume', 'src', 'logic.js')
);

// Other invented products, not in the order of their aisle nor of their price.
const products = () => [
  { id: 'c', name: 'Pain de wax', category: 'Surf', price: 4 },
  { id: 'a', name: 'Trucks', category: 'Skate', price: 52 },
  { id: 'b', name: 'Dérives', category: 'Surf', price: 38 },
  { id: 'd', name: 'Roulements', category: 'Skate', price: 19 },
];

test('groupByCategory : un groupe par rayon, dans l\'ordre alphabétique', () => {
  const groups = groupByCategory(products());
  expect(groups.map((group) => group.category)).toEqual(['Skate', 'Surf']);
});

test('groupByCategory : dans un rayon, les articles du moins cher au plus cher ; le tableau reçu ne change pas', () => {
  const received = products();
  const groups = groupByCategory(received);
  expect(groups.length).toBe(2);
  expect(groups[0].items.map((item) => item.id)).toEqual(['d', 'a']);
  expect(groups[1].items.map((item) => item.id)).toEqual(['c', 'b']);
  expect(received.map((item) => item.id)).toEqual(['c', 'a', 'b', 'd']);
});

test('validateReservation : un formulaire vide a trois erreurs', () => {
  expect(validateReservation({ size: '', quantity: '', email: '' })).toEqual({
    size: 'Veuillez choisir une taille.',
    quantity: 'Choisissez entre 1 et 5 articles.',
    email: 'Veuillez écrire une adresse e-mail valide.',
  });
});

test('validateReservation : une adresse sans @ et 6 articles', () => {
  expect(validateReservation({ size: 'M', quantity: '6', email: 'ana.exemple.fr' })).toEqual({
    quantity: 'Choisissez entre 1 et 5 articles.',
    email: 'Veuillez écrire une adresse e-mail valide.',
  });
});

test('validateReservation : un formulaire correct n\'a aucune erreur', () => {
  expect(validateReservation({ size: "9'0", quantity: '2', email: 'ana@exemple.fr' })).toEqual({});
});
