// Palier 3 tests for p3-photomaton-carte-postale — run them with: npx vitest run p3-photomaton-carte-postale.defi.test.js
// They check grayscale(pixels) in logic.js; the postcard frame is checked in the browser ("Vous devez voir").
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'p3-photomaton-carte-postale');
const { grayscale } = await import(pathToFileURL(path.join(dir, 'logic.js')).href);

// Two pixels: red, green, blue, alpha (transparency), then the next pixel.
const twoPixels = [30, 60, 90, 255, 200, 100, 0, 128];

test('grayscale : chaque pixel prend la moyenne de son rouge, son vert et son bleu', () => {
  const gray = Array.from(grayscale(twoPixels));
  // (30 + 60 + 90) / 3 = 60 ; (200 + 100 + 0) / 3 = 100
  assert.deepEqual(gray.slice(0, 3), [60, 60, 60]);
  assert.deepEqual(gray.slice(4, 7), [100, 100, 100]);
});

test('grayscale : une moyenne à virgule est arrondie à l\'entier le plus proche', () => {
  // (10 + 10 + 11) / 3 = 10.33... -> 10 ; (10 + 11 + 11) / 3 = 10.66... -> 11
  assert.deepEqual(Array.from(grayscale([10, 10, 11, 255, 10, 11, 11, 255])), [10, 10, 10, 255, 11, 11, 11, 255]);
});

test('grayscale : la transparence ne change pas, et le tableau reçu non plus', () => {
  const pixels = [...twoPixels];
  const gray = Array.from(grayscale(pixels));
  assert.equal(gray[3], 255);
  assert.equal(gray[7], 128);
  assert.deepEqual(pixels, twoPixels, 'the array received was modified');
});

test('grayscale : un tableau vide donne un tableau vide', () => {
  const gray = grayscale([]);
  assert.ok(gray !== undefined && gray !== null, 'grayscale returns nothing');
  assert.deepEqual(Array.from(gray), []);
});
