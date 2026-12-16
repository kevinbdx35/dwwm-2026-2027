// Palier 2 — Le jeu d'essai. Un test par ligne de JEU-ESSAI.md : complétez ce fichier
// avec les lignes que vous avez ajoutées au tableau (même modèle que les deux premiers tests).
// Puis : npx vitest run t2-jeu-essai/codes.spec.js, et npx vitest run t2-jeu-essai.test.js
import { describe, it, expect } from 'vitest';
import { isBretonPostalCode } from './logic.js';

describe('isBretonPostalCode', () => {
  // Cas 1 du jeu d'essai : un code de Dinan
  it('accepte 22100', () => {
    expect(isBretonPostalCode('22100')).toBe(true);
  });
  // Cas 2 du jeu d'essai : un code de Rennes
  it('accepte 35000', () => {
    expect(isBretonPostalCode('35000')).toBe(true);
  });
});
