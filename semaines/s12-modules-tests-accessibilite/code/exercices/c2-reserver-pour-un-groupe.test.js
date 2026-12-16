// @vitest-environment jsdom
// Tests for c2-reserver-pour-un-groupe — run them with: npx vitest run c2-reserver-pour-un-groupe.test.js
// bookingErrors (logic.js), then the page: it is loaded in jsdom, and the form is sent as the Enter key does.
import { test, beforeAll } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'c2-reserver-pour-un-groupe');
const { bookingErrors } = await import(pathToFileURL(path.join(dir, 'logic.js')).href);

beforeAll(async () => {
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML;
  await import(pathToFileURL(path.join(dir, 'app.js')).href);
});

// Fills the two fields, then sends the form (as the Enter key does).
function send(group, count) {
  document.querySelector('#groupe').value = group;
  document.querySelector('#nombre').value = count;
  document.querySelector('#reservation').requestSubmit();
}

test('bookingErrors : un nom vide ou fait d\'espaces, un message', () => {
  assert.deepEqual(bookingErrors('   ', '12'), { group: 'Veuillez écrire le nom du groupe.', count: '' });
});

test('bookingErrors : 0, 31, 2.5 ou du texte ne sont pas des nombres de personnes', () => {
  for (const wrong of ['0', '31', '2.5', 'douze', '']) {
    assert.equal(bookingErrors('Club photo', wrong).count, 'Veuillez écrire un nombre entier, de 1 à 30.', `"${wrong}"`);
  }
});

test('bookingErrors : un nom et un nombre de 1 à 30, aucune erreur', () => {
  assert.deepEqual(bookingErrors(' Club photo ', ' 30 '), { group: '', count: '' });
});

test('app.js : formulaire vide, les erreurs, aria-invalid, et le focus sur le premier champ', () => {
  send('', '');
  const group = document.querySelector('#groupe');
  assert.equal(document.querySelector('#erreur-groupe').textContent, 'Veuillez écrire le nom du groupe.');
  assert.equal(group.getAttribute('aria-invalid'), 'true');
  assert.equal(document.querySelector('#nombre').getAttribute('aria-invalid'), 'true');
  assert.equal(document.activeElement, group);
});

test('app.js : formulaire juste, plus d\'aria-invalid, le message de réservation', () => {
  send('Club photo', '12');
  assert.equal(document.querySelector('#groupe').hasAttribute('aria-invalid'), false);
  assert.equal(document.querySelector('#nombre').hasAttribute('aria-invalid'), false);
  assert.equal(document.querySelector('#message').textContent, 'Réservation notée pour Club photo : 12 personnes.');
});
