// Module filters.js : choisir des musées

/**
 * Returns the museums of one department, in a new array.
 * @param {object[]} museums - the museums of the data set
 * @param {string} department - for example 'Morbihan'
 * @returns {object[]} the museums of this department
 */
export function inDepartment(museums, department) {
  // Les musées dont le département est celui demandé
  return museums.filter((item) => item.Departement === department);
}
