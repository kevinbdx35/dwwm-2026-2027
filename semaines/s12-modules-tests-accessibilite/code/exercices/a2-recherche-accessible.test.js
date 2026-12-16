// @vitest-environment jsdom
// Tests for a2-recherche-accessible/ — run them with: npx vitest run a2-recherche-accessible.test.js
// The page is loaded in jsdom, a browser simulated in Node; the test sends the form as the Enter key does.
import { test, beforeAll } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Reads the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'a2-recherche-accessible');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

beforeAll(async () => {
  // The body of the page, then its script (app.js), as the browser does.
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML;
  await import(pathToFileURL(path.join(dir, 'app.js')).href);
});

const field = () => document.querySelector('#champ');

// What the Enter key does in a field: it sends its form.
function sendWith(value) {
  field().value = value;
  document.querySelector('#recherche').requestSubmit();
}

test('index.html : le résumé est annoncé (aria-live), le message est relié au champ', () => {
  assert.equal(document.querySelector('#resume').getAttribute('aria-live'), 'polite');
  assert.equal(field().getAttribute('aria-describedby'), 'erreur');
});

test('index.html : « Chercher » est un vrai bouton d\'envoi, dans le formulaire', () => {
  const button = document.querySelector('#recherche button[type="submit"]');
  assert.ok(button, 'no <button type="submit"> in the form');
  assert.equal(button.textContent.trim(), 'Chercher');
  assert.equal(document.querySelector('div.bouton'), null, 'the div is still there');
});

test("app.js : champ vide et Entrée, le message et aria-invalid=\"true\"", () => {
  sendWith('');
  assert.equal(document.querySelector('#erreur').textContent, 'Veuillez écrire au moins une lettre.');
  assert.equal(field().getAttribute('aria-invalid'), 'true');
});

test('app.js : « dinan » et Entrée, un musée, et plus de aria-invalid', () => {
  sendWith('dinan');
  assert.equal(document.querySelectorAll('#liste li').length, 1);
  assert.equal(document.querySelector('#resume').textContent, '1 musée trouvé.');
  assert.equal(field().hasAttribute('aria-invalid'), false);
});
