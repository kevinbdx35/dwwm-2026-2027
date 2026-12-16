// Consolidation — Corriger un fichier de tests : la fonction à tester. Elle est juste : ne la changez pas.
// museumCount(count) renvoie 'Aucun musée', '1 musée', ou '3 musées'.

export function museumCount(count) {
  if (count === 0) {
    return 'Aucun musée';
  }
  return count === 1 ? '1 musée' : `${count} musées`;
}
