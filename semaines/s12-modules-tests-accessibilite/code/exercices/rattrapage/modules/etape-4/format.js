// Module format.js : les textes affichés par la page

// Sans export : capitalize reste privée, dans ce fichier
function capitalize(text) {
  // La première lettre en majuscule, puis le reste
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Returns the label of a museum: its name, then its city.
 * @param {object} museum - a museum of the data set
 * @returns {string} for example 'Musée de Dinan - Dinan'
 */
export function museumLabel(museum) {
  // Le nom, avec sa majuscule, puis la ville
  return `${capitalize(museum.Nom_officiel)} - ${museum.Ville}`;
}

// Un deuxième export dans le même module
export function countLabel(count) {
  // 1 musée, sinon le nombre et musées
  return count === 1 ? '1 musée' : `${count} musées`;
}
