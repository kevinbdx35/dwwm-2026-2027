// Tests for defi-s13-epluche/src/logic.js (palier 2). Run them with: npx vitest run defi-s13-epluche.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { filterBySeason, countLabel } = await import(/* @vite-ignore */ path.resolve(dir, 'defi-s13-epluche', 'src', 'logic.js'));

// Other invented recipes, not the ones of recettes.js.
const recipes = () => [
  { id: 'gratin', season: 'hiver', minutes: 70 },
  { id: 'asperges', season: 'printemps', minutes: 20 },
  { id: 'clafoutis', season: 'ete', minutes: 45 },
  { id: 'radis', season: 'printemps', minutes: 10 },
];

test('filterBySeason : seulement les recettes de la saison choisie, dans leur ordre', () => {
  expect(filterBySeason(recipes(), 'printemps').map((recipe) => recipe.id)).toEqual(['asperges', 'radis']);
  expect(filterBySeason(recipes(), 'automne')).toEqual([]);
});

test('filterBySeason : "toutes" garde toutes les recettes, dans un nouveau tableau', () => {
  const list = recipes();
  const all = filterBySeason(list, 'toutes');
  expect(all.map((recipe) => recipe.id)).toEqual(['gratin', 'asperges', 'clafoutis', 'radis']);
  expect(all).not.toBe(list);
});

test('countLabel : le texte sous le filtre, au singulier ou au pluriel', () => {
  expect(countLabel(0)).toBe('Aucune recette');
  expect(countLabel(1)).toBe('1 recette');
  expect(countLabel(4)).toBe('4 recettes');
});
