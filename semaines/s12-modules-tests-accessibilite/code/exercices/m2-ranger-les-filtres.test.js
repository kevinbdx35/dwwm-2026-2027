// Tests for m2-ranger-les-filtres/ - run them with: npx vitest run m2-ranger-les-filtres.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'm2-ranger-les-filtres');

// Imports one module of the exercise.
async function load(file) {
  return import(pathToFileURL(path.join(folder, file)).href);
}

// The code of a file of the exercise, without its // comments ('' if the file does not exist).
function codeOf(file) {
  const full = path.join(folder, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8').replace(/\/\/.*$/gm, '') : '';
}

// The whole text of a file of the exercise, comments included ('' if it does not exist).
function textOf(file) {
  const full = path.join(folder, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
}

test('byCity et byDomain : exportées par filters.js, mêmes résultats', async () => {
  const { byCity, byDomain } = await load('filters.js');
  assert.equal(byCity(MUSEUMS, 'Rennes').length, 3);
  assert.equal(byDomain(MUSEUMS, 'beaux-arts').length, 14);
});

test("byCityAndDomain : les musées de Rennes avec le domaine Histoire", async () => {
  const { byCityAndDomain } = await load('filters.js');
  const names = byCityAndDomain(MUSEUMS, 'Rennes', 'Histoire').map((museum) => museum.Nom_officiel);
  assert.deepEqual(names, ['écomusée de la Bintinais', 'musée de Bretagne']);
});

test('filters.js : une JSDoc par fonction (au moins 3 @returns et 7 @param)', () => {
  const text = textOf('filters.js');
  assert.ok((text.match(/@returns/g) || []).length >= 3, 'fewer than three @returns in filters.js');
  assert.ok((text.match(/@param/g) || []).length >= 7, 'fewer than seven @param in filters.js');
});

test("app.js : les filtres ne sont plus écrits dedans, ils viennent de './filters.js'", () => {
  const code = codeOf('app.js');
  assert.doesNotMatch(code, /function\s+byCity\b/, 'app.js still declares byCity');
  assert.doesNotMatch(code, /function\s+byDomain\b/, 'app.js still declares byDomain');
  assert.match(code, /from\s*['"]\.\/filters\.js['"]/, "no import from './filters.js' in app.js");
});
