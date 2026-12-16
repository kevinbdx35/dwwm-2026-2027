// Tests for t2-jeu-essai — run them with: npx vitest run t2-jeu-essai.test.js
// They run YOUR file t2-jeu-essai/codes.spec.js (with essais.js): first on the right logic.js, then on wrong
// versions of it (t2-jeu-essai/bugs/). A good test file is green on the first one, red on each wrong one.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { catches, runSpec } from './essais.js';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 't2-jeu-essai');
const spec = 'codes.spec.js';
// The wrong versions are always taken from the exercises folder.
const bug = (n) => path.join(import.meta.dirname, 't2-jeu-essai', 'bugs', `logic-${n}.js`);

test('votre fichier a au moins 6 tests, tous verts sur la bonne fonction', () => {
  const result = runSpec({ folder, spec });
  assert.ok(result.tests >= 6, `${result.tests} test(s) in ${spec}, at least 6 expected`);
  assert.equal(result.passed, true, 'your tests are not all green on the right logic.js');
});

test("défaut 1 attrapé : elle oublie les espaces autour", () => {
  assert.equal(catches({ folder, spec, logic: bug(1) }), true, "bug 1 not caught: elle oublie les espaces autour (or your file is not green yet on the right logic.js)");
});

test("défaut 2 attrapé : elle accepte 4 chiffres", () => {
  assert.equal(catches({ folder, spec, logic: bug(2) }), true, "bug 2 not caught: elle accepte 4 chiffres (or your file is not green yet on the right logic.js)");
});

test("défaut 3 attrapé : elle accepte un code hors de Bretagne", () => {
  assert.equal(catches({ folder, spec, logic: bug(3) }), true, "bug 3 not caught: elle accepte un code hors de Bretagne (or your file is not green yet on the right logic.js)");
});
