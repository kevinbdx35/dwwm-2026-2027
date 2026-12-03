// Palier 1 — Le téléphone d'un musée : la logique (mardi après-midi, consolidation de async / await)
// phoneOf(id) attend le musée demandé, puis renvoie le texte « nom : téléphone »,
// par exemple 'musée de Dinan : 02 96 39 45 20'.
// Le code complet est dans la page du cours : tapez-le, avec ses commentaires, à la place de la fonction ci-dessous.
// Les champs du musée : museum.Nom_officiel et museum.Telephone.
// Lancez les tests (depuis s10-exercices) : npx vitest run c1-telephone-d-un-musee.test.js
import { loadMuseum } from '../data/museum-db.js';

export function phoneOf(id) {
  // TODO: replace this function with the code of the course page.
  console.log(loadMuseum, id);
  return '';
}
