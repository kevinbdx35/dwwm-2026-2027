// Tests for m1-un-module-de-plus/ - run them with: npx vitest run m1-un-module-de-plus.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'm1-un-module-de-plus');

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

test("placeLabel : la ville, puis le département entre parenthèses", async () => {
  const { placeLabel } = await load('format.js');
  const quimper = MUSEUMS.find((museum) => museum.Identifiant === 'M0207');
  assert.equal(placeLabel(quimper), 'Quimper (Finistère)');
});

test('format.js : une JSDoc avec @param et @returns au-dessus de la fonction exportée', () => {
  const text = textOf('format.js');
  assert.match(text, /\/\*\*[\s\S]*@param[\s\S]*@returns[\s\S]*\*\/\s*export function placeLabel\b/, 'no JSDoc (/** @param @returns */) just above export function placeLabel');
});

test("app.js : importe placeLabel depuis './format.js'", () => {
  assert.match(codeOf('app.js'), /import\s*\{[^}]*\bplaceLabel\b[^}]*\}\s*from\s*['"]\.\/format.js['"]/, "no line import { placeLabel } from './format.js' in app.js");
});
