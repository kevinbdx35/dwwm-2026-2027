// Tests for defi-s13-epluche/src/logic.js (palier 3). Run them with: npx vitest run defi-s13-epluche.defi.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { sortByTime, countBySeason } = await import(/* @vite-ignore */ path.resolve(dir, 'defi-s13-epluche', 'src', 'logic.js'));

// Other invented recipes, not in the order of their cooking time.
const recipes = () => [
  { id: 'gratin', season: 'hiver', minutes: 70 },
  { id: 'asperges', season: 'printemps', minutes: 20 },
  { id: 'clafoutis', season: 'ete', minutes: 45 },
  { id: 'radis', season: 'printemps', minutes: 10 },
];

test('sortByTime : de la plus rapide à la plus longue, sans changer le tableau reçu', () => {
  const list = recipes();
  expect(sortByTime(list).map((recipe) => recipe.minutes)).toEqual([10, 20, 45, 70]);
  expect(list.map((recipe) => recipe.minutes)).toEqual([70, 20, 45, 10]);
});

test('countBySeason : le nombre de recettes de chaque choix, 0 pour une saison sans recette', () => {
  expect(countBySeason(recipes())).toEqual({ toutes: 4, printemps: 2, ete: 1, automne: 0, hiver: 1 });
});

test('countBySeason : aucune recette, tous les nombres à 0', () => {
  expect(countBySeason([])).toEqual({ toutes: 0, printemps: 0, ete: 0, automne: 0, hiver: 0 });
});
