// @vitest-environment jsdom
// Palier 3 tests for c3-un-menu-qui-s-ouvre — run them with: npx vitest run c3-un-menu-qui-s-ouvre.defi.test.js
import { test, beforeAll } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'c3-un-menu-qui-s-ouvre');

beforeAll(async () => {
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML;
  await import(pathToFileURL(path.join(dir, 'app.js')).href);
});

const opener = () => document.querySelector('#ouvrir');

test('« Menu » est un vrai bouton, relié au menu par aria-controls, fermé au départ', () => {
  assert.equal(opener().tagName, 'BUTTON');
  assert.equal(opener().getAttribute('aria-controls'), 'menu');
  assert.equal(opener().getAttribute('aria-expanded'), 'false');
});

test('un clic ouvre le menu, et aria-expanded passe à "true"', () => {
  opener().click();
  assert.equal(document.querySelector('#menu').hidden, false);
  assert.equal(opener().getAttribute('aria-expanded'), 'true');
});

test('Échap ferme le menu, et le focus revient sur le bouton', () => {
  document.querySelector('#menu a').focus();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.equal(document.querySelector('#menu').hidden, true);
  assert.equal(opener().getAttribute('aria-expanded'), 'false');
  assert.equal(document.activeElement, opener());
});
