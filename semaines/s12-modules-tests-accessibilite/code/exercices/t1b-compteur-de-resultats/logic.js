// Palier 1 : entraînement — Le compteur de résultats : la fonction à tester (projet n° 1). Ne la changez pas.
// resultSummary(shownCount, totalCount) renvoie 'Aucun musée ne correspond.' pour 0,
// '1 musée sur 34' pour 1, et '12 musées sur 34' pour 12.

export function resultSummary(shownCount, totalCount) {
  if (shownCount === 0) {
    return 'Aucun musée ne correspond.';
  }
  if (shownCount === 1) {
    return `1 musée sur ${totalCount}`;
  }
  return `${shownCount} musées sur ${totalCount}`;
}
