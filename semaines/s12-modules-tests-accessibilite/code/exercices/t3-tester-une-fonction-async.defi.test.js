// Tests for t3-tester-une-fonction-async — run them with: npx vitest run t3-tester-une-fonction-async.defi.test.js
// They run YOUR file t3-tester-une-fonction-async/ville.spec.js (with essais.js): first on the right logic.js, then on wrong
// versions of it (t3-tester-une-fonction-async/bugs/). A good test file is green on the first one, red on each wrong one.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { catches, runSpec } from './essais.js';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const folder = path.join(dir, 't3-tester-une-fonction-async');
const spec = 'ville.spec.js';
// The wrong versions are always taken from the exercises folder.
const bug = (n) => path.join(import.meta.dirname, 't3-tester-une-fonction-async', 'bugs', `logic-${n}.js`);

test('votre fichier a au moins 3 tests, tous verts sur la bonne fonction', () => {
  const result = runSpec({ folder, spec });
  assert.ok(result.tests >= 3, `${result.tests} test(s) in ${spec}, at least 3 expected`);
  assert.equal(result.passed, true, 'your tests are not all green on the right logic.js');
});

test("défaut 1 attrapé : elle renvoie un texte vide pour un musée inconnu", () => {
  assert.equal(catches({ folder, spec, logic: bug(1) }), true, "bug 1 not caught: elle renvoie un texte vide pour un musée inconnu (or your file is not green yet on the right logic.js)");
});

test("défaut 2 attrapé : elle renvoie le nom au lieu de la ville", () => {
  assert.equal(catches({ folder, spec, logic: bug(2) }), true, "bug 2 not caught: elle renvoie le nom au lieu de la ville (or your file is not green yet on the right logic.js)");
});

test("défaut 3 attrapé : elle renvoie toujours Dinan", () => {
  assert.equal(catches({ folder, spec, logic: bug(3) }), true, "bug 3 not caught: elle renvoie toujours Dinan (or your file is not green yet on the right logic.js)");
});
