// Le défi de la semaine 14 : la logique de la boutique, des fonctions pures.
// Un article est un objet comme ceux de PRODUCTS, dans data.js.
// Aucune de ces fonctions ne modifie le tableau qu'elle reçoit.
//
// ---------- Palier 2 : le tri par prix (vendredi 05/02) ----------
// Les tests : depuis ce dossier, npx vitest run defi-s14-greve-bitume.test.js
//
// sortProducts(products, order) renvoie un NOUVEAU tableau des articles :
//    - order 'selection' : dans l'ordre reçu (l'ordre de data.js) ;
//    - order 'croissant' : du moins cher au plus cher (price) ;
//    - order 'decroissant' : du plus cher au moins cher.
//    Le tableau reçu ne doit pas changer (semaine 7 : toSorted, et le spread).
//
// ---------- Palier 3 : par rayon et la réservation ----------
// Les tests : depuis ce dossier, npx vitest run defi-s14-greve-bitume.defi.test.jsx
//
// 1. groupByCategory(products) range les articles par rayon (category).
//    Elle renvoie un NOUVEAU tableau, les rayons dans l'ordre alphabétique, par exemple :
//    [{ category: 'Skate', items: [ ... ] }, { category: 'Surf', items: [ ... ] }]
//    Dans chaque rayon, items est trié par prix, du moins cher au plus cher.
//    Le tableau reçu ne doit pas changer.
// 2. validateReservation(form) vérifie le formulaire de réservation : form = { size, quantity, email }.
//    Elle renvoie un objet des erreurs, vide si tout va bien :
//    - size vide : size: 'Veuillez choisir une taille.'
//    - quantity pas un nombre entier de 1 à 5 : quantity: 'Choisissez entre 1 et 5 articles.'
//    - email sans @ : email: 'Veuillez écrire une adresse e-mail valide.'

export function sortProducts(products, order) {
  // TODO (palier 2): replace the line below with your code.
  return [];
}

export function groupByCategory(products) {
  // TODO (palier 3): replace the line below with your code.
  return [];
}

export function validateReservation(form) {
  // TODO (palier 3): replace the line below with your code.
  return null;
}
