// Tests for v3-un-tableau-de-cas — run them with: npx vitest run v3-un-tableau-de-cas.defi.test.js
// They run YOUR file v3-un-tableau-de-cas/musees.spec.js (with essais.js): first on the right logic.js, then on wrong
// versions of it (v3-un-tableau-de-cas/bugs/). A good test file is green on the first one, red on each wrong one.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { catches, runSpec } from './essais.js';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'v3-un-tableau-de-cas');
const spec = 'musees.spec.js';
// The wrong versions are always taken from the exercises folder.
const bug = (n) => path.join(import.meta.dirname, 'v3-un-tableau-de-cas', 'bugs', `logic-${n}.js`);

test('votre fichier a au moins 5 tests, tous verts sur la bonne fonction', () => {
  const result = runSpec({ folder, spec });
  assert.ok(result.tests >= 5, `${result.tests} test(s) in ${spec}, at least 5 expected`);
  assert.equal(result.passed, true, 'your tests are not all green on the right logic.js');
});

test("défaut 1 attrapé : elle tient compte des majuscules", () => {
  assert.equal(catches({ folder, spec, logic: bug(1) }), true, "bug 1 not caught: elle tient compte des majuscules (or your file is not green yet on the right logic.js)");
});

test("défaut 2 attrapé : elle oublie trim", () => {
  assert.equal(catches({ folder, spec, logic: bug(2) }), true, "bug 2 not caught: elle oublie trim (or your file is not green yet on the right logic.js)");
});

test("défaut 3 attrapé : elle ne cherche pas dans la ville", () => {
  assert.equal(catches({ folder, spec, logic: bug(3) }), true, "bug 3 not caught: elle ne cherche pas dans la ville (or your file is not green yet on the right logic.js)");
});

test('votre fichier parcourt un tableau de cas (each)', () => {
  const code = fs.readFileSync(path.join(folder, spec), 'utf8').replace(/\/\/.*$/gm, '');
  assert.match(code, /\b(it|test)\.each\s*\(/, 'no it.each or test.each in your file');
});
