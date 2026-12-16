// Palier 3 - Le classement des départements : la logique (lundi après-midi). TROIS bugs.
// Trouvez-les avec le débogueur ; pour le premier, un point d'arrêt conditionnel vous fait gagner du temps.
// Notez-les dans REPONSE.md, puis corrigez.
// Lancez les tests (depuis s12-exercices) : npx vitest run d3-le-classement.defi.test.js

// departmentRanking(museums) renvoie un nouveau tableau d'objets { department, count },
// du département qui a le plus de musées à celui qui en a le moins.
export function departmentRanking(museums) {
  const counts = {};
  for (const museum of museums) {
    counts[museum.Departement] = counts[museum.Departement] + 1;
  }
  const ranking = Object.entries(counts).map(([department, count]) => ({ department, count }));
  return ranking.toSorted((a, b) => a.count - b.count);
}

// rankingLines(ranking) renvoie une ligne par département : '1. Finistère : 13 musées'.
export function rankingLines(ranking) {
  return ranking.map((item, index) => `${index}. ${item.department} : ${item.count} musées`);
}
