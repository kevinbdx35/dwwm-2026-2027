// @vitest-environment jsdom
// Tests for a3-etoiles-accessibles/ (palier 3) — run them with: npx vitest run a3-etoiles-accessibles.defi.test.js
import { test, beforeAll } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'a3-etoiles-accessibles');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(dir, 'style.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

beforeAll(async () => {
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML;
  await import(pathToFileURL(path.join(dir, 'app.js')).href);
});

const stars = () => [...document.querySelectorAll('#liste li .etoile')];

test('chaque étoile est un vrai bouton, avec un nom qui contient le musée', () => {
  assert.equal(stars().length, 5);
  for (const star of stars()) {
    assert.equal(star.tagName, 'BUTTON');
    const name = star.closest('li').querySelector('span').textContent;
    assert.match(star.getAttribute('aria-label') ?? '', new RegExp(name));
  }
});

test('aria-pressed suit le clic : false, true, puis false', () => {
  const star = stars()[0];
  assert.equal(star.getAttribute('aria-pressed'), 'false');
  star.click();
  assert.equal(star.getAttribute('aria-pressed'), 'true');
  assert.equal(document.querySelector('#compte').textContent, '1 favori(s)');
  star.click();
  assert.equal(star.getAttribute('aria-pressed'), 'false');
});

test('le focus des étoiles est visible : plus de outline: none, une règle :focus-visible', () => {
  assert.doesNotMatch(css, /outline\s*:\s*(none|0)\s*;/);
  assert.match(css, /\.etoile:focus-visible\s*\{[^}]*outline\s*:/);
});
