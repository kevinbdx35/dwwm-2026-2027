// Palier 1 : entraînement — La consigne seule : la fonction à tester (projet n° 1). Ne la changez pas.
// toggleFavorite(favorites, id) ajoute id s'il n'est pas dans favorites, le retire s'il y est.
// Elle renvoie toujours un NOUVEAU tableau : le tableau reçu ne change pas.
//
// Votre travail : créez favoris.spec.js dans ce dossier (touch favoris.spec.js) et écrivez au moins
// trois tests : ajouter, retirer, le tableau reçu qui ne change pas.
// Puis : npx vitest run t1c-consigne-seule/favoris.spec.js, et npx vitest run t1c-consigne-seule.test.js

export function toggleFavorite(favorites, id) {
  if (favorites.includes(id)) {
    return favorites.filter((favorite) => favorite !== id);
  }
  return [...favorites, id];
}
