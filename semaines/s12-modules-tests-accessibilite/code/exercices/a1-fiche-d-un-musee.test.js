// @vitest-environment jsdom
// Tests for a1-fiche-d-un-musee/index.html — run them with: npx vitest run a1-fiche-d-un-musee.test.js
// The page is read as a screen reader reads it: its language, its headings, the alternative of its images.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const html = fs.readFileSync(path.join(dir, 'a1-fiche-d-un-musee', 'index.html'), 'utf8');
const page = new DOMParser().parseFromString(html, 'text/html');

test('la page dit sa langue : lang="fr" [RGAA 8.3]', () => {
  assert.equal(page.documentElement.getAttribute('lang'), 'fr');
});

test('un seul titre principal h1, « Le musée de la pêche » [RGAA 9.1]', () => {
  const headings = page.querySelectorAll('h1');
  assert.equal(headings.length, 1);
  assert.equal(headings[0].textContent.trim(), 'Le musée de la pêche');
});

test("la photo a une alternative, l'image décorative alt=\"\" [RGAA 1.1, 1.2]", () => {
  const photo = page.querySelector('img.photo');
  assert.ok((photo.getAttribute('alt') ?? '').trim().length > 10, 'the photo has no useful alt');
  assert.equal(page.querySelector('img.decor').getAttribute('alt'), '');
});
