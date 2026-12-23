// Tests for k1-corriger-les-tests — run them with: npx vitest run k1-corriger-les-tests.test.js
// They run YOUR file k1-corriger-les-tests/compte.spec.js (with essais.js): first on the right logic.js, then on wrong
// versions of it (k1-corriger-les-tests/bugs/). A good test file is green on the first one, red on each wrong one.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { catches, runSpec } from './essais.js';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 'k1-corriger-les-tests');
const spec = 'compte.spec.js';
// The wrong versions are always taken from the exercises folder.
const bug = (n) => path.join(import.meta.dirname, 'k1-corriger-les-tests', 'bugs', `logic-${n}.js`);

test('votre fichier a au moins 3 tests, tous verts sur la bonne fonction', () => {
  const result = runSpec({ folder, spec });
  assert.ok(result.tests >= 3, `${result.tests} test(s) in ${spec}, at least 3 expected`);
  assert.equal(result.passed, true, 'your tests are not all green on the right logic.js');
});

test("défaut 1 attrapé : un texte vide compte comme un numéro", () => {
  assert.equal(catches({ folder, spec, logic: bug(1) }), true, "bug 1 not caught: un texte vide compte comme un numéro (or your file is not green yet on the right logic.js)");
});

test("défaut 2 attrapé : elle renvoie un texte, pas un booléen", () => {
  assert.equal(catches({ folder, spec, logic: bug(2) }), true, "bug 2 not caught: elle renvoie un texte, pas un booléen (or your file is not green yet on the right logic.js)");
});
