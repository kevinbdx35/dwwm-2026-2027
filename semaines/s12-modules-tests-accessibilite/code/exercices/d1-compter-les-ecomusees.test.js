// Tests for d1-compter-les-ecomusees/ - run them with: npx vitest run d1-compter-les-ecomusees.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'd1-compter-les-ecomusees');

// Imports one module of the exercise.
async function load(file) {
  return import(pathToFileURL(path.join(folder, file)).href);
}

// The whole text of a file of the exercise, comments included ('' if it does not exist).
function textOf(file) {
  const full = path.join(folder, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
}

test('countEcomusees : 7 écomusées parmi les 34 musées', async () => {
  const { countEcomusees } = await load('logic.js');
  assert.equal(countEcomusees(MUSEUMS), 7);
});

test('countEcomusees : un petit exemple', async () => {
  const { countEcomusees } = await load('logic.js');
  const museums = [{ Nom_officiel: 'écomusée de Groix' }, { Nom_officiel: 'musée de Dinan' }];
  assert.equal(countEcomusees(museums), 1);
});

test('REPONSE.md : le numéro de la ligne et la valeur lue', () => {
  const text = textOf('REPONSE.md');
  const lines = text.match(/^Ligne : *\d+/gm) || [];
  const values = (text.match(/^Valeur lue : *(.+)$/gm) || []).filter((line) => !line.includes('?'));
  assert.ok(lines.length >= 1, 'REPONSE.md: write the number of the line after "Ligne :"');
  assert.ok(values.length >= 1, 'REPONSE.md: write the value you read after "Valeur lue :"');
});
