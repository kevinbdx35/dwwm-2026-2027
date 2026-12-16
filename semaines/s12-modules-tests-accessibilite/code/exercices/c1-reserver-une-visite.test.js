// @vitest-environment jsdom
// Tests for c1-reserver-une-visite/index.html — run them with: npx vitest run c1-reserver-une-visite.test.js
// The page is read as a screen reader reads it: the photo, the field, the button, the message.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const html = fs.readFileSync(path.join(dir, 'c1-reserver-une-visite', 'index.html'), 'utf8');
const page = new DOMParser().parseFromString(html, 'text/html');

test('la photo a une alternative utile [RGAA 1.1]', () => {
  assert.ok((page.querySelector('img.photo').getAttribute('alt') ?? '').trim().length > 10, 'the photo has no useful alt');
});

test('le champ a une étiquette reliée par for et id, sans placeholder [RGAA 11.1]', () => {
  const label = page.querySelector('label[for="jour"]');
  assert.ok(label, 'no <label for="jour">');
  assert.ok(page.querySelector('input#jour'), 'no field #jour');
  assert.equal(page.querySelector('input#jour').hasAttribute('placeholder'), false, 'the placeholder is still there');
});

test('« Réserver » est un vrai bouton [RGAA 7.1]', () => {
  const button = page.querySelector('#reserver');
  assert.equal(button.tagName, 'BUTTON');
  assert.equal(button.getAttribute('type'), 'button');
});

test('le message est annoncé : aria-live="polite"', () => {
  assert.equal(page.querySelector('#message').getAttribute('aria-live'), 'polite');
});
