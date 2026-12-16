// Palier 3 tests for r3-une-description-par-musee — run them with: npx vitest run r3-une-description-par-musee.defi.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'r3-une-description-par-musee');
const { museumTitle, museumDescription } = await import(pathToFileURL(path.join(dir, 'logic.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(dir, 'musees.js')).href);

test('museumTitle : le musée, sa ville, puis le nom du site', () => {
  assert.equal(museumTitle({ name: 'Le musée de Bretagne', city: 'Rennes' }), 'Le musée de Bretagne, à Rennes - Musées de Bretagne');
});

test('museumDescription : un texte court reste tel quel', () => {
  assert.equal(museumDescription(MUSEUMS[1]), "L'histoire de la Bretagne, de la préhistoire à nos jours.");
});

test('museumDescription : un texte long fait 155 caractères au plus, et finit par ...', () => {
  const text = museumDescription(MUSEUMS[0]);
  assert.ok(text.length <= 155, `${text.length} characters`);
  assert.ok(text.endsWith('...'), text);
});

test('museumDescription : on ne coupe jamais un mot en deux', () => {
  const text = museumDescription(MUSEUMS[2]).slice(0, -3);
  assert.ok(MUSEUMS[2].text.startsWith(text), 'the start of the text changed');
  assert.equal(MUSEUMS[2].text[text.length], ' ', 'a word is cut in two');
});
