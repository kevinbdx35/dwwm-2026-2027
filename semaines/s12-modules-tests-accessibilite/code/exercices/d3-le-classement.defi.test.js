// Tests for d3-le-classement/ - run them with: npx vitest run d3-le-classement.defi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'd3-le-classement');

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

test('departmentRanking : les quatre départements, du plus riche au moins riche', async () => {
  const { departmentRanking } = await load('logic.js');
  assert.deepEqual(departmentRanking(MUSEUMS), [
    { department: 'Finistère', count: 13 },
    { department: 'Morbihan', count: 10 },
    { department: 'Ille-et-Vilaine', count: 8 },
    { department: "Côtes-d'Armor", count: 3 },
  ]);
});

test('rankingLines : la première ligne porte le numéro 1', async () => {
  const { rankingLines } = await load('logic.js');
  const lines = rankingLines([{ department: 'Finistère', count: 13 }, { department: 'Morbihan', count: 10 }]);
  assert.deepEqual(lines, ['1. Finistère : 13 musées', '2. Morbihan : 10 musées']);
});

test('REPONSE.md : pour chacun des trois bugs, la ligne et la valeur lue', () => {
  const text = textOf('REPONSE.md');
  const lines = text.match(/^Ligne : *\d+/gm) || [];
  const values = (text.match(/^Valeur lue : *(.+)$/gm) || []).filter((line) => !line.includes('?'));
  assert.ok(lines.length >= 3, 'REPONSE.md: write the number of the line after "Ligne :"');
  assert.ok(values.length >= 3, 'REPONSE.md: write the value you read after "Valeur lue :"');
});

test("logic.js : plus de debugger, une fois l'erreur trouvée", async () => {
  // The bugs first: a file left as it was is not finished.
  const { rankingLines } = await load('logic.js');
  assert.deepEqual(rankingLines([{ department: 'Finistère', count: 13 }]), ['1. Finistère : 13 musées']);
  assert.doesNotMatch(codeOf('logic.js'), /\bdebugger\b/, 'logic.js still contains debugger');
});
