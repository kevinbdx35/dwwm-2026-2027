// Palier 1 : entraînement — Les tests à trous. Les trois tests existent, mais il leur manque
// leur ligne expect : écrivez-la à la place de chaque commentaire « Il manque une ligne ».
// Un test sans expect est toujours vert : il ne vérifie rien.
// Puis : npx vitest run v1b-tests-a-trous/musees.spec.js, et npx vitest run v1b-tests-a-trous.test.js

// Vitest : on importe describe, it et expect
import { describe, it, expect } from 'vitest';
// La fonction à tester vient de logic.js
import { namesOf } from './logic.js';

// Trois musées inventés : le tableau commence
const MUSEUMS = [
  // Le premier : à Dinan
  { Nom_officiel: 'musée de Dinan', Ville: 'Dinan' },
  // Le deuxième : à Quimper
  { Nom_officiel: 'musée breton', Ville: 'Quimper' },
  // Le troisième : à Quimper aussi
  { Nom_officiel: 'musée des beaux-arts', Ville: 'Quimper' },
];

// Le groupe des tests de namesOf
describe('namesOf', () => {
  // Le cas normal : un nom par musée
  it('donne le nom de chaque musée, dans le même ordre', () => {
    // Il manque l'expect : expect(namesOf(MUSEUMS)), puis toEqual et le tableau des trois noms.
  });
  // Le cas limite : un tableau vide
  it('donne un tableau vide pour un tableau vide', () => {
    // Il manque une ligne : expect(namesOf([])), puis toEqual et un tableau vide.
  });
  // Le tableau reçu ne doit pas changer
  it('ne change pas le tableau reçu', () => {
    // Un tableau neuf, pour ce test seulement
    const museums = [MUSEUMS[0], MUSEUMS[1]];
    // On appelle la fonction avec ce tableau
    namesOf(museums);
    // Il manque une ligne : expect(museums.length), puis toBe et 2.
  });
});
