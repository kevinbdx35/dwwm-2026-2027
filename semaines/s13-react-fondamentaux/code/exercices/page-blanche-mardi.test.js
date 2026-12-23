// Tests for page-blanche-mardi/ - run them with: npx vitest run page-blanche-mardi.test.js
import { test, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'page-blanche-mardi');

// Imports one module of the exercise.
async function load(file) {
  return import(pathToFileURL(path.join(folder, file)).href);
}

test('placeLabel : la ville, puis le département entre parenthèses', async () => {
  const { placeLabel } = await load('format.js');
  expect(placeLabel({ Ville: 'Vannes', Departement: 'Morbihan' })).toBe('Vannes (Morbihan)');
  expect(placeLabel({ Ville: 'Dinan', Departement: "Côtes-d'Armor" })).toBe("Dinan (Côtes-d'Armor)");
});

test('labelsOf : un texte par musée du département', async () => {
  const { labelsOf } = await load('liste.js');
  const labels = labelsOf('Morbihan');
  expect(labels).toHaveLength(10);
  expect(labels[0]).toBe('Vannes (Morbihan)');
});

test('liste.js importe placeLabel depuis ./format.js', () => {
  const code = fs.readFileSync(path.join(folder, 'liste.js'), 'utf8').replace(/\/\/.*$/gm, '');
  expect(code).toMatch(/import\s*\{\s*placeLabel\s*\}\s*from\s*['"]\.\/format\.js['"]/);
});
