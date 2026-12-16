// Palier 1 : entraînement - Les musées d'une ville : la logique (lundi après-midi).
// Un bug : la page n'affiche aucun musée à Dinan. Il y en a un.
// Posez un point d'arrêt sur la ligne du if, puis lisez la valeur de i au premier arrêt.
// Écrivez ce que vous avez vu dans REPONSE.md, puis corrigez.
// Lancez les tests (depuis s12-exercices) : npx vitest run d1b-musees-d-une-ville.test.js

// museumsOfCity(museums, city) renvoie le tableau des noms des musées de cette ville.
export function museumsOfCity(museums, city) {
  const names = [];
  for (let i = 1; i < museums.length; i = i + 1) {
    if (museums[i].Ville === city) {
      names.push(museums[i].Nom_officiel);
    }
  }
  return names;
}
