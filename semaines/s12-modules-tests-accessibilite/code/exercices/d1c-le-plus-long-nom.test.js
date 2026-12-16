// Tests for d1c-le-plus-long-nom/ - run them with: npx vitest run d1c-le-plus-long-nom.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'd1c-le-plus-long-nom');

// Imports one module of the exercise.
async function load(file) {
  return import(pathToFileURL(path.join(folder, file)).href);
}

// The whole text of a file of the exercise, comments included ('' if it does not exist).
function textOf(file) {
  const full = path.join(folder, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
}

test("longestName : le plus long nom des 34 musées, puis '' pour un tableau vide", async () => {
  const { longestName } = await load('logic.js');
  // The normal case first, then the edge case.
  assert.equal(longestName(MUSEUMS), "musée d'histoire de la ville et d'ethnographie du pays malouin");
  assert.equal(longestName([]), '');
});

test('allHaveAnAddress : false pour les 34 musées (deux musées sans adresse)', async () => {
  const { allHaveAnAddress } = await load('logic.js');
  assert.equal(allHaveAnAddress(MUSEUMS), false);
});

test('allHaveAnAddress : true quand chaque musée a une adresse', async () => {
  const { allHaveAnAddress } = await load('logic.js');
  const withAddresses = MUSEUMS.filter((museum) => museum.Adresse !== null && museum.Adresse !== '');
  assert.equal(allHaveAnAddress(withAddresses), true);
});

test('REPONSE.md : le numéro de la ligne et la valeur lue', () => {
  const text = textOf('REPONSE.md');
  const lines = text.match(/^Ligne : *\d+/gm) || [];
  const values = (text.match(/^Valeur lue : *(.+)$/gm) || []).filter((line) => !line.includes('?'));
  assert.ok(lines.length >= 1, 'REPONSE.md: write the number of the line after "Ligne :"');
  assert.ok(values.length >= 1, 'REPONSE.md: write the value you read after "Valeur lue :"');
});
