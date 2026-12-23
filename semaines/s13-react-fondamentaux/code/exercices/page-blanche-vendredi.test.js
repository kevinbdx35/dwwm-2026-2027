// Tests for the blank page of Friday — run them with: npx vitest run page-blanche-vendredi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { phoneOf } = await import(pathToFileURL(path.join(dir, 'page-blanche-vendredi', 'telephone.js')).href);

const MUSEUMS = {
  M0194: { Nom_officiel: 'musée de Dinan', Telephone: '02 96 39 45 20' },
  M0199: { Nom_officiel: 'musée de la pêche', Telephone: '02 98 97 10 20' },
};
const loadMuseum = (id) => new Promise((resolve) => setTimeout(() => resolve(MUSEUMS[id]), 5));

test('phoneOf : une fonction async renvoie une promesse', () => {
  assert.ok(phoneOf('M0194', loadMuseum) instanceof Promise);
});

test('phoneOf : « nom : téléphone »', async () => {
  assert.equal(await phoneOf('M0194', loadMuseum), 'musée de Dinan : 02 96 39 45 20');
});

test('phoneOf : un autre musée', async () => {
  assert.equal(await phoneOf('M0199', loadMuseum), 'musée de la pêche : 02 98 97 10 20');
});
