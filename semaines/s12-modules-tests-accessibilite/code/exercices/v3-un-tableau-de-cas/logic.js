// Palier 3 — Un tableau de cas : la fonction à tester. Déjà écrite : ne la changez pas.
// searchMuseums(museums, query) renvoie un NOUVEAU tableau : les musées dont le nom OU la ville
// contient le texte cherché, sans tenir compte des majuscules ni des espaces autour du texte.
// Un texte vide (ou fait d'espaces) renvoie une copie de tous les musées.
//
// Votre travail : musees.spec.js, avec au moins 5 cas écrits dans UN tableau, et un seul test qui
// parcourt ce tableau : cherchez test.each (ou it.each) dans la documentation de Vitest.
// Puis : npx vitest run v3-un-tableau-de-cas.defi.test.js

export function searchMuseums(museums, query) {
  const wanted = query.trim().toLowerCase();
  if (wanted === '') {
    return [...museums];
  }
  return museums.filter(({ Nom_officiel: name, Ville: city }) =>
    name.toLowerCase().includes(wanted) || city.toLowerCase().includes(wanted),
  );
}
