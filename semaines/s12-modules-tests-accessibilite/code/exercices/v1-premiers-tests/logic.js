// Palier 1 — Mes premiers tests : la fonction à tester. Déjà écrite : ne changez pas ce fichier.
// countInCity(museums, city) renvoie le nombre de musées de la ville (0 s'il n'y en a aucun).
// Vous écrivez les tests dans musees.spec.js (le code est dans la page du cours, à taper).
// Puis : npx vitest run v1-premiers-tests/musees.spec.js, et npx vitest run v1-premiers-tests.test.js

export function countInCity(museums, city) {
  return museums.filter((museum) => museum.Ville === city).length;
}
