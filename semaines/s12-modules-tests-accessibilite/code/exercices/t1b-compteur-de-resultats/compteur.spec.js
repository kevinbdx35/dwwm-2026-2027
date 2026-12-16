// Palier 1 : entraînement — Le compteur de résultats. Il manque la ligne expect de chaque test :
// écrivez-la à la place de chaque commentaire « Il manque une ligne ».
// Puis : npx vitest run t1b-compteur-de-resultats/compteur.spec.js

// Vitest : on importe describe, it et expect
import { describe, it, expect } from 'vitest';
// La fonction du projet, copiée ici
import { resultSummary } from './logic.js';

// Le groupe des tests de resultSummary
describe('resultSummary', () => {
  // Cas 1 : aucun résultat
  it('donne le message quand aucun musée ne correspond', () => {
    // Il manque une ligne : expect(resultSummary(0, 34)), puis toBe et le message.
  });
  // Cas 2 : un seul résultat, au singulier
  it('écrit 1 musée sur 34 au singulier', () => {
    // Il manque une ligne : expect(resultSummary(1, 34)), puis toBe et le texte.
  });
  // Cas 3 : plusieurs résultats, au pluriel
  it('écrit 12 musées sur 34 au pluriel', () => {
    // Il manque une ligne : expect(resultSummary(12, 34)), puis toBe et le texte.
  });
});
