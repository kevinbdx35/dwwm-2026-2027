// Tests for k2-un-test-par-cas — run them with: npx vitest run k2-un-test-par-cas.test.js
// They run YOUR file k2-un-test-par-cas/noms.spec.js (with essais.js): first on the right logic.js, then on wrong
// versions of it (k2-un-test-par-cas/bugs/). A good test file is green on the first one, red on each wrong one.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { catches, runSpec } from './essais.js';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'k2-un-test-par-cas');
const spec = 'noms.spec.js';
// The wrong versions are always taken from the exercises folder.
const bug = (n) => path.join(import.meta.dirname, 'k2-un-test-par-cas', 'bugs', `logic-${n}.js`);

test('votre fichier a au moins 5 tests, tous verts sur la bonne fonction', () => {
  const result = runSpec({ folder, spec });
  assert.ok(result.tests >= 5, `${result.tests} test(s) in ${spec}, at least 5 expected`);
  assert.equal(result.passed, true, 'your tests are not all green on the right logic.js');
});

test("défaut 1 attrapé : elle oublie le Morbihan", () => {
  assert.equal(catches({ folder, spec, logic: bug(1) }), true, "bug 1 not caught: elle oublie le Morbihan (or your file is not green yet on the right logic.js)");
});

test("défaut 2 attrapé : elle renvoie undefined hors de Bretagne", () => {
  assert.equal(catches({ folder, spec, logic: bug(2) }), true, "bug 2 not caught: elle renvoie undefined hors de Bretagne (or your file is not green yet on the right logic.js)");
});
