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
  // Le cas limite : une ville sans musée
  it('donne un tableau vide pour une ville inconnue', () => {
    // Un tableau vide, et pas undefined
    expect(museumsOfCity(MUSEUMS, 'Rennes')).toEqual([]);
  });
  // Le tableau reçu ne doit pas changer
  it('ne change pas le tableau reçu', () => {
    // Un tableau neuf, pour ce test seulement
    const museums = [MUSEUMS[1], MUSEUMS[0]];
    // On appelle la fonction avec ce tableau
    museumsOfCity(museums, 'Quimper');
    // Il a toujours ses deux musées
    expect(museums.length).toBe(2);
  });
});
