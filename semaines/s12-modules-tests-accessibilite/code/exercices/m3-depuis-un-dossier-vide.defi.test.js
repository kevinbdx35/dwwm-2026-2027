// Tests for m3-depuis-un-dossier-vide/ - run them with: npx vitest run m3-depuis-un-dossier-vide.defi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'm3-depuis-un-dossier-vide');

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

test("searchByName : 'BEAUX ' trouve les quatre musées des beaux-arts", async () => {
  const { searchByName } = await load('search.js');
  const cities = searchByName(MUSEUMS, 'BEAUX ').map((museum) => museum.Ville);
  assert.deepEqual(cities, ['Quimper', 'Brest', 'Vannes', 'Rennes']);
});

test('searchByName : un texte vide donne un nouveau tableau de tous les musées', async () => {
  const { searchByName } = await load('search.js');
  const all = searchByName(MUSEUMS, '');
  assert.equal(all.length, 34);
  assert.notEqual(all, MUSEUMS);
});

test("resultText : 'Aucun musée', '1 musée', '4 musées'", async () => {
  const { resultText } = await load('format.js');
  assert.deepEqual([resultText(0), resultText(1), resultText(4)], ['Aucun musée', '1 musée', '4 musées']);
});

test("app.js : import * as format from './format.js', et une JSDoc dans search.js", () => {
  assert.match(codeOf('app.js'), /import\s*\*\s*as\s+format\s+from\s*['"]\.\/format\.js['"]/, "no import * as format from './format.js' in app.js");
  assert.match(textOf('search.js'), /\/\*\*[\s\S]*@param[\s\S]*@returns[\s\S]*\*\/\s*export function searchByName/, 'no JSDoc above export function searchByName');
});
