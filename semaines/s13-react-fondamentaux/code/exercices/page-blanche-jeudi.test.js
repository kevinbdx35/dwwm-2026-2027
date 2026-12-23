// Tests for the blank page of Thursday — run them with: npx vitest run page-blanche-jeudi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { filterByName } = await import(pathToFileURL(path.join(dir, 'page-blanche-jeudi', 'recherche.js')).href);

const MUSEUMS = [
  { name: 'Musée de Dinan', city: 'Dinan' },
  { name: 'Musée breton', city: 'Quimper' },
  { name: 'Musée des beaux-arts', city: 'Rennes' },
];

test('trouve les musées dont le nom contient le texte, sans tenir compte des majuscules', () => {
  assert.deepEqual(filterByName(MUSEUMS, 'BRET'), [{ name: 'Musée breton', city: 'Quimper' }]);
  assert.equal(filterByName(MUSEUMS, 'musée').length, 3);
});

test('aucun musée : un tableau vide', () => {
  assert.deepEqual(filterByName(MUSEUMS, 'zoo'), []);
});

test('le tableau reçu ne change pas', () => {
  const museums = [...MUSEUMS];
  const result = filterByName(museums, 'dinan');
  assert.equal(museums.length, 3);
  assert.notEqual(result, museums);
});
