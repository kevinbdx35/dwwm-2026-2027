// @vitest-environment jsdom
// Tests for c1c-les-horaires-d-ete/index.html — run them with: npx vitest run c1c-les-horaires-d-ete.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const html = fs.readFileSync(path.join(dir, 'c1c-les-horaires-d-ete', 'index.html'), 'utf8');
const page = new DOMParser().parseFromString(html, 'text/html');

test('un seul titre principal h1 [RGAA 9.1]', () => {
  assert.equal(page.querySelectorAll('h1').length, 1);
  assert.equal(page.querySelector('div.titre'), null, 'the div title is still there');
});

test('l\'image décorative a alt="" [RGAA 1.2]', () => {
  assert.equal(page.querySelector('img.decor').getAttribute('alt'), '');
});

test('le champ a une étiquette reliée, sans placeholder [RGAA 11.1]', () => {
  assert.ok(page.querySelector('label[for="ville"]'), 'no <label for="ville">');
  assert.equal(page.querySelector('#ville').hasAttribute('placeholder'), false, 'the placeholder is still there');
});

test('« Voir le trajet » est un vrai bouton [RGAA 7.1]', () => {
  const button = page.querySelector('#envoyer');
  assert.equal(button.tagName, 'BUTTON');
  assert.equal(button.getAttribute('type'), 'button');
});
