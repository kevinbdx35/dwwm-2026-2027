// Palier 1 — Le texte des favoris : la fonction à tester (elle vient du projet n° 1). Ne la changez pas.
// favoritesLabel(count) renvoie 'Aucun favori', '1 favori', ou '3 favoris' (le nombre, puis « favoris »).
// Vous écrivez les tests dans favoris.spec.js (le code est dans la page du cours, à taper).

export function favoritesLabel(count) {
  if (count === 0) {
    return 'Aucun favori';
  }
  return count === 1 ? '1 favori' : `${count} favoris`;
}
