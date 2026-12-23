// Consolidation — Corriger un fichier de tests. Trois tests, un seul est rouge.
// 1. Trouvez : lancez les tests, lisez le message en entier.
// 2. Expliquez : juste au-dessus de la ligne en cause, une phrase en commentaire dit pourquoi le test est rouge.
// 3. Corrigez cette ligne, sans changer logic.js.
// Lancez : npx vitest run k1-corriger-les-tests/compte.spec.js, puis npx vitest run k1-corriger-les-tests.test.js
import { describe, it, expect } from 'vitest';
import { hasPhone } from './logic.js';

describe('hasPhone', () => {
  it('un numéro : on peut appeler', () => {
    expect(hasPhone({ Telephone: '02 96 39 45 20' })).toBe('true');
  });
  it('null : pas de téléphone', () => {
    expect(hasPhone({ Telephone: null })).toBe(false);
  });
  it('un texte vide : pas de téléphone', () => {
    expect(hasPhone({ Telephone: '' })).toBe(false);
  });
});
