// @vitest-environment jsdom
// Tests for a1c-musee-de-bretagne/index.html — run them with: npx vitest run a1c-musee-de-bretagne.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const html = fs.readFileSync(path.join(dir, 'a1c-musee-de-bretagne', 'index.html'), 'utf8');
const page = new DOMParser().parseFromString(html, 'text/html');

test('la page dit sa langue : lang="fr" [RGAA 8.3]', () => {
  assert.equal(page.documentElement.getAttribute('lang'), 'fr');
});

test('les titres ne sautent pas de niveau : un h2 après le h1, plus de h4 [RGAA 9.1]', () => {
  assert.equal(page.querySelectorAll('h4').length, 0, 'there is still a h4');
  assert.equal(page.querySelector('h2')?.textContent.trim(), 'Le programme');
});

test('le lien dit où il mène, même lu seul [RGAA 6.1]', () => {
  const link = page.querySelector('a[href="programme.html"]');
  const text = link.textContent.trim().toLowerCase();
  assert.doesNotMatch(text, /^(cliquez ici|ici)$/);
  assert.match(text, /programme/);
});
