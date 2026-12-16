// @vitest-environment jsdom
// Tests for r1c-la-page-des-tarifs — run them with: npx vitest run r1c-la-page-des-tarifs.test.js
// The page is read as a search engine reads it: its title, its description, its headings, its links.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'r1c-la-page-des-tarifs');
const page = new DOMParser().parseFromString(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), 'text/html');

// The content of <meta name="description">, or '' when there is none.
const description = (page) => page.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? '';

test('le titre commence par ce que contient la page : les tarifs', () => {
  assert.match(page.title.trim(), /^Les tarifs du musée de la Cohue/);
});

test('la page a une description de 50 à 160 caractères', () => {
  const text = description(page);
  assert.ok(text.length >= 50 && text.length <= 160, `description of ${text.length} characters`);
});

test('un seul h1', () => {
  assert.equal(page.querySelectorAll('h1').length, 1);
});

test('le lien dit où il mène, sans « cliquez ici »', () => {
  const text = page.querySelector('a.lien').textContent.trim();
  assert.doesNotMatch(text, /ici/i);
  assert.match(text, /groupe/i);
});
