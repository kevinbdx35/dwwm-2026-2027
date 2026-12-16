// Tests for d1b-musees-d-une-ville/ - run them with: npx vitest run d1b-musees-d-une-ville.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'd1b-musees-d-une-ville');

// Imports one module of the exercise.
async function load(file) {
  return import(pathToFileURL(path.join(folder, file)).href);
}

// The whole text of a file of the exercise, comments included ('' if it does not exist).
function textOf(file) {
  const full = path.join(folder, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
}

test('museumsOfCity : le musée de Dinan, le premier du tableau, puis les trois musées de Rennes', async () => {
  const { museumsOfCity } = await load('logic.js');
  // The normal case first: the first museum of the array must not be skipped.
  assert.deepEqual(museumsOfCity(MUSEUMS, 'Dinan'), ['musée de Dinan']);
  assert.equal(museumsOfCity(MUSEUMS, 'Rennes').length, 3);
});

test('REPONSE.md : le numéro de la ligne et la valeur lue', () => {
  const text = textOf('REPONSE.md');
  const lines = text.match(/^Ligne : *\d+/gm) || [];
  const values = (text.match(/^Valeur lue : *(.+)$/gm) || []).filter((line) => !line.includes('?'));
  assert.ok(lines.length >= 1, 'REPONSE.md: write the number of the line after "Ligne :"');
  assert.ok(values.length >= 1, 'REPONSE.md: write the value you read after "Valeur lue :"');
});
