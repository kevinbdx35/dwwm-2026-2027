// Tests for d2-la-moyenne-des-domaines/ - run them with: npx vitest run d2-la-moyenne-des-domaines.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'd2-la-moyenne-des-domaines');

// Imports one module of the exercise.
async function load(file) {
  return import(pathToFileURL(path.join(folder, file)).href);
}

// The whole text of a file of the exercise, comments included ('' if it does not exist).
function textOf(file) {
  const full = path.join(folder, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
}

test('averageDomains : 3.7 domaines par musée, pour les 34 musées', async () => {
  const { averageDomains } = await load('logic.js');
  assert.equal(averageDomains(MUSEUMS), 3.7);
});

test('averageDomains : un petit exemple, 2 et 1 domaines donnent 1.5', async () => {
  const { averageDomains } = await load('logic.js');
  assert.equal(averageDomains([{ Domaine_thematique: 'A;B' }, { Domaine_thematique: 'C' }]), 1.5);
});

test('averageDomains : un tableau vide donne 0', async () => {
  const { averageDomains } = await load('logic.js');
  assert.equal(averageDomains([]), 0);
});

test('REPONSE.md : pour chacun des deux bugs, la ligne et la valeur lue', () => {
  const text = textOf('REPONSE.md');
  const lines = text.match(/^Ligne : *\d+/gm) || [];
  const values = (text.match(/^Valeur lue : *(.+)$/gm) || []).filter((line) => !line.includes('?'));
  assert.ok(lines.length >= 2, 'REPONSE.md: write the number of the line after "Ligne :"');
  assert.ok(values.length >= 2, 'REPONSE.md: write the value you read after "Valeur lue :"');
});
