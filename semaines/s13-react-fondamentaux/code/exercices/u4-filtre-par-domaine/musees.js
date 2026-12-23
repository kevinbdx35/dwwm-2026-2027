// Museums of the exercise: provided, do not change. (Names and fields invented for the course.)
/**
 * @typedef {object} Museum
 * @property {string} id - Unique identifier.
 * @property {string} name - The name of the museum.
 * @property {string} city - Its city.
 * @property {string} domain - Its domain: 'Histoire', 'Beaux-Arts' or 'Sciences'.
 */

/** @type {Museum[]} */
export const MUSEUMS = [
  { id: 'M0194', name: 'Musée de Dinan', city: 'Dinan', domain: 'Histoire' },
  { id: 'M0213', name: 'Musée breton', city: 'Quimper', domain: 'Histoire' },
  { id: 'M0236', name: 'Musée des beaux-arts', city: 'Rennes', domain: 'Beaux-Arts' },
  { id: 'M0251', name: 'Musée de la pêche', city: 'Concarneau', domain: 'Sciences' },
  { id: 'M0277', name: 'Musée des beaux-arts', city: 'Brest', domain: 'Beaux-Arts' },
];
