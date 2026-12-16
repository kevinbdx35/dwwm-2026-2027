// Tests for m2b-un-departement/ - run them with: npx vitest run m2b-un-departement.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MUSEUMS } from './data/musees-bretagne.js';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'm2b-un-departement');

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

test('countInDepartment : le nombre de musées du département', async () => {
  const { countInDepartment } = await load('count.js');
  assert.equal(countInDepartment(MUSEUMS, 'Morbihan'), 10);
  assert.equal(countInDepartment(MUSEUMS, 'Finistère'), 13);
});

test("departmentText : 'Morbihan : 10 musées'", async () => {
  const { departmentText } = await load('count.js');
  assert.equal(departmentText(MUSEUMS, 'Morbihan'), 'Morbihan : 10 musées');
});

test('index.html : la liste déroulante #departement, son label, et app.js en module', () => {
  const page = textOf('index.html');
  assert.match(page, /<select[^>]*id=["']departement["']/, 'no select with id="departement"');
  assert.match(page, /<label[^>]*for=["']departement["']/, 'no label for="departement"');
  assert.match(page, /<script[^>]*type=["']module["'][^>]*src=["']app\.js["']|<script[^>]*src=["']app\.js["'][^>]*type=["']module["']/, 'no script type="module" for app.js');
});

test("app.js : importe departmentText depuis './count.js'", () => {
  assert.match(codeOf('app.js'), /import\s*\{[^}]*\bdepartmentText\b[^}]*\}\s*from\s*['"]\.\/count.js['"]/, "no line import { departmentText } from './count.js' in app.js");
});
