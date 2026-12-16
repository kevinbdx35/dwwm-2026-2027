// @vitest-environment jsdom
// Tests for r2-trois-pages — run them with: npx vitest run r2-trois-pages.test.js
// The page is read as a search engine reads it: its title, its description, its headings, its links.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'r2-trois-pages');
const home = new DOMParser().parseFromString(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), 'text/html');
const hours = new DOMParser().parseFromString(fs.readFileSync(path.join(dir, 'horaires.html'), 'utf8'), 'text/html');
const prices = new DOMParser().parseFromString(fs.readFileSync(path.join(dir, 'tarifs.html'), 'utf8'), 'text/html');

// The content of <meta name="description">, or '' when there is none.
const description = (page) => page.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? '';

const pages = [home, hours, prices];

test('trois titres différents, qui commencent par ce que contient la page', () => {
  const titles = pages.map((page) => page.title.trim());
  assert.equal(new Set(titles).size, 3, `titles: ${titles.join(' / ')}`);
  assert.match(hours.title, /horaires/i);
  assert.match(prices.title, /tarifs/i);
});

test('trois descriptions différentes, de 50 à 160 caractères', () => {
  const texts = pages.map(description);
  assert.equal(new Set(texts).size, 3, 'two pages have the same description');
  for (const text of texts) {
    assert.ok(text.length >= 50 && text.length <= 160, `description of ${text.length} characters: "${text}"`);
  }
});

test('un seul h1 par page', () => {
  for (const page of pages) {
    assert.equal(page.querySelectorAll('h1').length, 1, page.title);
  }
});

test('aucun lien « cliquez ici »', () => {
  for (const page of pages) {
    for (const link of page.querySelectorAll('a')) {
      assert.doesNotMatch(link.textContent, /ici/i, page.title);
    }
  }
});
