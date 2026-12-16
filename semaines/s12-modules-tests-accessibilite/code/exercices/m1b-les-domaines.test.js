// Tests for m1b-les-domaines/ - run them with: npx vitest run m1b-les-domaines.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'm1b-les-domaines');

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

test('domainList : le tableau des domaines du musée de Dinan', async () => {
  const { domainList } = await load('domains.js');
  const dinan = MUSEUMS.find((museum) => museum.Identifiant === 'M0194');
  assert.deepEqual(domainList(dinan), ['Archéologie', 'Beaux-Arts', 'Ethnologie', 'Histoire']);
});

test('domains.js : une JSDoc avec @param et @returns au-dessus de la fonction exportée', () => {
  const text = textOf('domains.js');
  assert.match(text, /\/\*\*[\s\S]*@param[\s\S]*@returns[\s\S]*\*\/\s*export function domainList\b/, 'no JSDoc (/** @param @returns */) just above export function domainList');
});

test("app.js : importe domainList depuis './domains.js'", () => {
  assert.match(codeOf('app.js'), /import\s*\{[^}]*\bdomainList\b[^}]*\}\s*from\s*['"]\.\/domains.js['"]/, "no line import { domainList } from './domains.js' in app.js");
});
