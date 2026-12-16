// Palier 1 : entraînement - Le plus long nom : la logique (lundi après-midi), la consigne seule.
// La page affiche un nombre au lieu d'un nom : trouvez le bug avec le débogueur, écrivez-le dans REPONSE.md, corrigez.
// Puis, sous longestName, écrivez et exportez allHaveAnAddress(museums), avec every :
// true si chaque musée a une adresse (champ Adresse ni null ni vide), sinon false.
// Lancez les tests (depuis s12-exercices) : npx vitest run d1c-le-plus-long-nom.test.js

// longestName(museums) renvoie le nom officiel le plus long ('' pour un tableau vide).
export function longestName(museums) {
  let longest = '';
  for (const museum of museums) {
    if (museum.Nom_officiel.length > longest.length) {
      longest = museum.Nom_officiel.length;
    }
  }
  return longest;
}
