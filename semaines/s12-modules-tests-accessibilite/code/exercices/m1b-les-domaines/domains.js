// Palier 1 : entraînement - Les domaines : le module domains.js (lundi matin).
// Le code est presque complet : remplacez chaque ___ (trois trous, dont un dans app.js).
// 1. la ligne @param de la JSDoc : le type entre accolades, {object}, puis le nom du paramètre, museum ;
// 2. le mot qui fait sortir la fonction de ce fichier.
// domainList(museum) renvoie le tableau des domaines : 'Archéologie;Histoire' donne ['Archéologie', 'Histoire'].
// Lancez les tests (depuis s12-exercices) : npx vitest run m1b-les-domaines.test.js

// TODO: fill the ___ of the JSDoc, then replace /* ___ */ below by the right word.
/**
 * Returns the domains of a museum, in an array.
 * ___
 * @returns {string[]} for example ['Archéologie', 'Histoire']
 */
/* ___ */ function domainList(museum) {
  // split coupe le texte à chaque point-virgule
  return museum.Domaine_thematique.split(';');
}
