// Palier 2 — Prédire. Déjà écrit : ne changez pas ce fichier. Lisez chaque test,
// écrivez votre prédiction dans REPONSE.md, puis lancez :
// npx vitest run v2b-predire/musees.spec.js
import { describe, it, expect } from 'vitest';
import { firstMuseumOfCity } from './logic.js';

const MUSEUMS = [
  { Nom_officiel: 'musée de Dinan', Ville: 'Dinan' },
  { Nom_officiel: 'musée breton', Ville: 'Quimper' },
  { Nom_officiel: 'musée des beaux-arts', Ville: 'Quimper' },
];

describe('firstMuseumOfCity', () => {
  it('1 - donne le premier musée de Quimper', () => {
    expect(firstMuseumOfCity(MUSEUMS, 'Quimper')).toEqual(MUSEUMS[1]);
  });
  it('2 - donne undefined pour une ville sans musée', () => {
    expect(firstMuseumOfCity(MUSEUMS, 'Rennes')).toBe(undefined);
  });
  it('3 - ne change pas le tableau reçu', () => {
    const before = [...MUSEUMS];
    firstMuseumOfCity(MUSEUMS, 'Quimper');
    expect(MUSEUMS).toEqual(before);
  });
  it('4 - donne un objet', () => {
    expect(typeof firstMuseumOfCity(MUSEUMS, 'Dinan')).toBe('object');
  });
});
