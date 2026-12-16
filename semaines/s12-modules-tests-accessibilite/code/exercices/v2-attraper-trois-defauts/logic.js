// Palier 2 — Attraper trois défauts : la fonction à tester. Déjà écrite : ne la changez pas.
// sortByName(museums) renvoie un NOUVEAU tableau, trié par nom (champ Nom_officiel), de A à Z,
// à la française : « écomusée » se range avec les « e », avant « musée ». Le tableau reçu ne change pas.

export function sortByName(museums) {
  return museums.toSorted((a, b) => a.Nom_officiel.localeCompare(b.Nom_officiel, 'fr'));
}
