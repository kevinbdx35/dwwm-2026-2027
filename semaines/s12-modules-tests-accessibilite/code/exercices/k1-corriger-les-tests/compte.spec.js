// Consolidation — Corriger un fichier de tests. La fonction de logic.js est juste, mais deux tests
// sont rouges : ce sont les TESTS qui se trompent. Lisez Expected et Received, puis corrigez
// la valeur attendue de chaque test rouge (ne changez pas logic.js).
// Puis : npx vitest run k1-corriger-les-tests/compte.spec.js, et npx vitest run k1-corriger-les-tests.test.js
import { describe, it, expect } from 'vitest';
import { museumCount } from './logic.js';

describe('museumCount', () => {
  it('écrit Aucun musée pour 0', () => {
    expect(museumCount(0)).toBe('Aucun musées');
  });
  it('écrit 1 musée pour 1', () => {
    expect(museumCount(1)).toBe('1 musée');
  });
  it('écrit 3 musées pour 3', () => {
    expect(museumCount(3)).toBe('3 musée');
  });
});
