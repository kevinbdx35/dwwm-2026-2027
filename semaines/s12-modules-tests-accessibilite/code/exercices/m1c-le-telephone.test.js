// Tests for m1c-le-telephone/ - run them with: npx vitest run m1c-le-telephone.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'm1c-le-telephone');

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

test("phoneLabel : 'Tél. ' puis le numéro", async () => {
  const { phoneLabel } = await load('contact.js');
  const dinan = MUSEUMS.find((museum) => museum.Identifiant === 'M0194');
  assert.equal(phoneLabel(dinan), 'Tél. 02 96 39 45 20');
});

test("phoneLabel : sans numéro (null), 'Pas de téléphone'", async () => {
  const { phoneLabel } = await load('contact.js');
  assert.equal(phoneLabel({ Nom_officiel: 'musée', Telephone: null }), 'Pas de téléphone');
});

test('contact.js : une JSDoc avec @param et @returns au-dessus de la fonction exportée', () => {
  const text = textOf('contact.js');
  assert.match(text, /\/\*\*[\s\S]*@param[\s\S]*@returns[\s\S]*\*\/\s*export function phoneLabel\b/, 'no JSDoc (/** @param @returns */) just above export function phoneLabel');
});

test("app.js : importe phoneLabel depuis './contact.js'", () => {
  assert.match(codeOf('app.js'), /import\s*\{[^}]*\bphoneLabel\b[^}]*\}\s*from\s*['"]\.\/contact.js['"]/, "no line import { phoneLabel } from './contact.js' in app.js");
});
