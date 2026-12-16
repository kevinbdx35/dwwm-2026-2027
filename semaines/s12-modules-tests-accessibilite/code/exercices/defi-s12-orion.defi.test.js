// Tests for defi-s12-orion/logic.js (palier 3) - run them from s12-exercices with:
// npx vitest run defi-s12-orion.defi.test.js
import { test, expect } from 'vitest';
import path from 'node:path';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { validateBooking, ticketLines } = await import(/* @vite-ignore */ path.resolve(dir, 'defi-s12-orion', 'logic.js'));

// Other prices and names than tarifs.js: the function must use the ones it receives.
const prices = { siege: 30, couchette: 50, cabine: 120 };
const labels = { siege: 'Fauteuil', couchette: 'Lit', cabine: 'Chambre' };

// A correct booking, written again for each test.
const booking = () => ({
  quantities: { siege: 1, couchette: 2, cabine: 0 },
  departure: 'sam-sorlac',
  email: 'voyage@exemple.fr',
});

test('validateBooking : une réservation correcte, aucun message', () => {
  expect(validateBooking(booking())).toEqual({});
});

test('validateBooking : aucune place, trop de places, pas de départ', () => {
  const empty = { ...booking(), quantities: { siege: 0, couchette: 0, cabine: 0 }, departure: '' };
  expect(validateBooking(empty)).toEqual({
    places: 'Veuillez choisir au moins une place.',
    departure: 'Veuillez choisir un départ.',
  });
  const tooMany = { ...booking(), quantities: { siege: 6, couchette: 5, cabine: 0 } };
  expect(validateBooking(tooMany)).toEqual({ places: 'Pas plus de 10 places par réservation.' });
});

test('validateBooking : un nombre qui n\'est pas entier, une adresse sans @ ou sans point', () => {
  const half = { ...booking(), quantities: { siege: 1.5, couchette: 0, cabine: 0 } };
  expect(validateBooking(half)).toEqual({ places: 'Veuillez écrire un nombre entier de places.' });
  for (const email of ['voyage.exemple.fr', 'voyage@exemple', '@exemple.fr', '']) {
    expect(validateBooking({ ...booking(), email })).toEqual({ email: 'Veuillez écrire une adresse e-mail valide.' });
  }
});

test('ticketLines : une ligne par sorte de place choisie, dans l\'ordre des prix', () => {
  expect(ticketLines({ siege: 2, couchette: 0, cabine: 1 }, prices, labels)).toEqual([
    '2 x Fauteuil : 60 €',
    '1 x Chambre : 120 €',
  ]);
});

test('ticketLines : aucune place, aucune ligne', () => {
  expect(ticketLines({ siege: 0, couchette: 0, cabine: 0 }, prices, labels)).toEqual([]);
});
