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
