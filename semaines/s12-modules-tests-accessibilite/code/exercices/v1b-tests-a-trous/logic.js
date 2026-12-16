// Palier 1 : entraînement — Les tests à trous : la fonction à tester. Déjà écrite : ne la changez pas.
// namesOf(museums) renvoie un NOUVEAU tableau : le nom de chaque musée, dans le même ordre.

export function namesOf(museums) {
  return museums.map((museum) => museum.Nom_officiel);
}
