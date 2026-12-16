// Palier 1 - Compter les écomusées : la logique (lundi après-midi). Un bug : la page affiche 0.
// Suivez la page du cours : un point d'arrêt sur la ligne du if, puis lisez museum.Nom_officiel.
// Puis écrivez ce que vous avez vu dans REPONSE.md, et corrigez la ligne du if.
// Lancez les tests (depuis s12-exercices) : npx vitest run d1-compter-les-ecomusees.test.js

// countEcomusees(museums) renvoie le nombre de musées dont le nom commence par écomusée.
export function countEcomusees(museums) {
  let count = 0;
  for (const museum of museums) {
    if (museum.Nom_officiel.startsWith('Écomusée')) {
      count = count + 1;
    }
  }
  return count;
}
