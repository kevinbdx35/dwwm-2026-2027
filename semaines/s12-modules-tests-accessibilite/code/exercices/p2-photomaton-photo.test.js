// Tests for p2-photomaton-photo — run them with: npx vitest run p2-photomaton-photo.test.js
// They check logic.js only: the photo itself is checked in the browser ("Vous devez voir").
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'p2-photomaton-photo');
const { countdownSteps, photoFileName } = await import(pathToFileURL(path.join(dir, 'logic.js')).href);

test("countdownSteps(3) : '3', '2', '1', dans cet ordre", () => {
  assert.deepEqual(countdownSteps(3), ['3', '2', '1']);
});

test('countdownSteps : 0, un nombre négatif ou une chaîne donnent un tableau vide', () => {
  assert.deepEqual(countdownSteps(0), []);
  assert.deepEqual(countdownSteps(-2), []);
  assert.deepEqual(countdownSteps('3'), []);
});

test("photoFileName(2) : 'photomaton-2.png'", () => {
  assert.equal(photoFileName(2), 'photomaton-2.png');
});

test("photoFileName : sans numéro valable, 'photomaton.png'", () => {
  assert.equal(photoFileName(0), 'photomaton.png');
  assert.equal(photoFileName(undefined), 'photomaton.png');
});
