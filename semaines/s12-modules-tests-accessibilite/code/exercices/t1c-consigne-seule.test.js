// Tests for t1c-consigne-seule — run them with: npx vitest run t1c-consigne-seule.test.js
// They run YOUR file t1c-consigne-seule/favoris.spec.js (with essais.js): first on the right logic.js, then on wrong
// versions of it (t1c-consigne-seule/bugs/). A good test file is green on the first one, red on each wrong one.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { catches, runSpec } from './essais.js';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 't1c-consigne-seule');
const spec = 'favoris.spec.js';
// The wrong versions are always taken from the exercises folder.
const bug = (n) => path.join(import.meta.dirname, 't1c-consigne-seule', 'bugs', `logic-${n}.js`);

test('votre fichier a au moins 3 tests, tous verts sur la bonne fonction', () => {
  const result = runSpec({ folder, spec });
  assert.ok(result.tests >= 3, `${result.tests} test(s) in ${spec}, at least 3 expected`);
  assert.equal(result.passed, true, 'your tests are not all green on the right logic.js');
});

test("défaut 1 attrapé : elle change le tableau reçu", () => {
  assert.equal(catches({ folder, spec, logic: bug(1) }), true, "bug 1 not caught: elle change le tableau reçu (or your file is not green yet on the right logic.js)");
});

test("défaut 2 attrapé : elle ne retire jamais", () => {
  assert.equal(catches({ folder, spec, logic: bug(2) }), true, "bug 2 not caught: elle ne retire jamais (or your file is not green yet on the right logic.js)");
});

test("défaut 3 attrapé : elle retire tous les favoris", () => {
  assert.equal(catches({ folder, spec, logic: bug(3) }), true, "bug 3 not caught: elle retire tous les favoris (or your file is not green yet on the right logic.js)");
});
