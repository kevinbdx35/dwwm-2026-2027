// Palier 2 — Prédire : que va dire Vitest ? Ne changez pas ce fichier avant d'avoir écrit REPONSE.md.
// firstMuseumOfCity(museums, city) devrait renvoyer LE PREMIER musée de la ville (un objet),
// ou undefined s'il n'y en a aucun. Elle contient une erreur : à vous de prévoir ce qu'elle donne.

export function firstMuseumOfCity(museums, city) {
  return museums.filter((museum) => museum.Ville === city);
}
