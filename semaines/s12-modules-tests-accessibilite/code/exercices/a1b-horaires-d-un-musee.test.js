// @vitest-environment jsdom
// Tests for a1b-horaires-d-un-musee/ — run them with: npx vitest run a1b-horaires-d-un-musee.test.js
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const read = (file) => fs.readFileSync(path.join(dir, 'a1b-horaires-d-un-musee', file), 'utf8');
const page = new DOMParser().parseFromString(read('index.html'), 'text/html');
// The CSS without its comments.
const css = read('style.css').replace(/\/\*[\s\S]*?\*\//g, '');

test("l'onglet a un titre qui dit ce que contient la page [RGAA 8.5]", () => {
  assert.equal(page.title, 'Horaires du musée des beaux-arts - Musées de Bretagne');
});

test("le champ a une étiquette, reliée par for et id [RGAA 11.1]", () => {
  const label = page.querySelector('label[for="jour"]');
  assert.ok(label, 'no label for the field #jour');
  assert.equal(label.textContent.trim(), 'Le jour de votre visite');
  assert.equal(page.querySelector('#jour').getAttribute('placeholder'), null, 'the placeholder is still there');
});

test('« Voir les horaires » est un vrai bouton [RGAA 7.1]', () => {
  const button = page.querySelector('#voir');
  assert.equal(button.tagName, 'BUTTON');
  assert.equal(button.getAttribute('type'), 'button');
});

test('le focus est visible : plus de outline: none, une règle :focus-visible [RGAA 10.7]', () => {
  assert.doesNotMatch(css, /outline\s*:\s*(none|0)\s*;/, 'outline: none is still in style.css');
  assert.match(css, /\.bouton:focus-visible\s*\{[^}]*outline\s*:/);
});
