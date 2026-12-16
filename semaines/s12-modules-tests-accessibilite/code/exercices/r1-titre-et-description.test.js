// @vitest-environment jsdom
// Tests for r1-titre-et-description — run them with: npx vitest run r1-titre-et-description.test.js
// The page is read as a search engine reads it: its title, its description, its headings, its links.
import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'r1-titre-et-description');
const page = new DOMParser().parseFromString(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), 'text/html');

// The content of <meta name="description">, or '' when there is none.
const description = (page) => page.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? '';

test('le titre dit ce que contient la page, puis le nom du site', () => {
  assert.equal(page.title.trim(), 'Le musée des beaux-arts de Quimper - Musées de Bretagne');
});

test('la page a une description de 50 à 160 caractères', () => {
  const text = description(page);
  assert.ok(text.length >= 50 && text.length <= 160, `description of ${text.length} characters`);
});

test('la description parle du musée de la page', () => {
  assert.match(description(page), /Quimper/);
});
