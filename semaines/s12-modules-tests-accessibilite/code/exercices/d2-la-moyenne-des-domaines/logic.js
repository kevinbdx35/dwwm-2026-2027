// Palier 2 - La moyenne des domaines : la logique (lundi après-midi). DEUX bugs : la page affiche NaN.
// Trouvez-les avec le débogueur, un point d'arrêt dans la boucle ; notez-les dans REPONSE.md, corrigez.
// Puis ajoutez le cas d'un tableau vide : la moyenne vaut 0.
// Lancez les tests (depuis s12-exercices) : npx vitest run d2-la-moyenne-des-domaines.test.js

// averageDomains(museums) renvoie le nombre moyen de domaines par musée, arrondi au dixième :
// 'Archéologie;Histoire' compte pour 2 domaines.
export function averageDomains(museums) {
  let total;
  for (const museum of museums) {
    const domains = museum.Domaine_thematique.split(',');
    total = total + domains.length;
  }
  return Math.round((total / museums.length) * 10) / 10;
}
