// @vitest-environment jsdom
// Tests for r1b-un-seul-titre — run them with: npx vitest run r1b-un-seul-titre.test.js
// The page is read as a search engine reads it: its title, its description, its headings, its links.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'r1b-un-seul-titre');
const page = new DOMParser().parseFromString(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), 'text/html');

test('un seul h1, le nom du musée', () => {
  const headings = page.querySelectorAll('h1');
  assert.equal(headings.length, 1);
  assert.equal(headings[0].textContent.trim(), 'Le musée de Bretagne');
});

test('le nom du site reste affiché, dans un paragraphe', () => {
  assert.equal(page.querySelector('p.logo')?.textContent.trim(), 'Musées de Bretagne');
});

test('le lien dit où il mène : « horaires », pas « En savoir plus »', () => {
  const text = page.querySelector('a.lien').textContent.trim();
  assert.match(text, /horaires/i);
  assert.doesNotMatch(text, /en savoir plus/i);
});
