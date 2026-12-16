// Vitest : on importe describe, it et expect
import { describe, it, expect } from 'vitest';
// Les deux fonctions à tester viennent de logic.js
import { museumLabel, museumsOfCity } from './logic.js';

// Trois musées inventés : le tableau commence
const MUSEUMS = [
  // Le premier : à Dinan
  { Nom_officiel: 'musée de Dinan', Ville: 'Dinan' },
  // Le deuxième : à Quimper
  { Nom_officiel: 'musée breton', Ville: 'Quimper' },
  // Le troisième : à Quimper aussi
  { Nom_officiel: 'musée des beaux-arts', Ville: 'Quimper' },
];

// describe : le groupe des tests d'une fonction
describe('museumLabel', () => {
  // it : un test, et la phrase de ce qu'on attend
  it('donne le nom, un tiret, puis la ville', () => {
    // expect : la valeur obtenue ; toBe : l'attendue
    expect(museumLabel(MUSEUMS[0])).toBe('musée de Dinan - Dinan');
  });
});

// Le groupe des tests de museumsOfCity
describe('museumsOfCity', () => {
  // Le cas normal : deux musées sur trois
  it('garde les musées de la ville', () => {
    // Le résultat, rangé dans une constante
    const found = museumsOfCity(MUSEUMS, 'Quimper');
    // toEqual compare le contenu de deux tableaux
    expect(found).toEqual([MUSEUMS[1], MUSEUMS[2]]);
  });
});
