// Pas à pas — Vitest : les deux fonctions à tester. Déjà écrites : ne changez pas ce fichier.
// Vous écrivez les tests dans musees.spec.js (que vous créez à l'étape 1).

// Le texte « nom - ville » d'un musée
export function museumLabel(museum) {
  return `${museum.Nom_officiel} - ${museum.Ville}`;
}

// Les musées d'une ville : un nouveau tableau, vide s'il n'y en a aucun
export function museumsOfCity(museums, city) {
  return museums.filter((museum) => museum.Ville === city);
}
