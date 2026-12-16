// Déjà écrit : ne changez pas ce fichier.
// Module logic.js : choisir des musées.

/**
 * Returns the museums of one department, in a new array.
 * @param {object[]} museums - the museums of the data set
 * @param {string} department - for example 'Finistère'
 * @returns {object[]} the museums of this department
 */
export function inDepartment(museums, department) {
  return museums.filter((museum) => museum.Departement === department);
}
