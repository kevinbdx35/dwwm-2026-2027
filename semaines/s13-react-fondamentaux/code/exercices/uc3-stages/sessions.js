// @ts-check
// Simulated data for the "uc3-stages" exercise — provided, do not modify.
// Dates are ISO strings (year-month-day), as an API would send them.

/** @typedef {'débutant' | 'intermédiaire' | 'confirmé'} Level */

/**
 * @typedef {object} Session
 * @property {number} id
 * @property {string} title
 * @property {string} date - "2027-06-05".
 * @property {Level} level
 * @property {number} seatsLeft
 */

/** @type {Session[]} */
export const sessions = [
  { id: 1, title: 'Initiation catamaran', date: '2027-06-05', level: 'débutant', seatsLeft: 4 },
  { id: 2, title: 'Optimist pour les 8-12 ans', date: '2027-06-12', level: 'débutant', seatsLeft: 0 },
  { id: 3, title: 'Perfectionnement dériveur', date: '2027-06-19', level: 'intermédiaire', seatsLeft: 1 },
  { id: 4, title: 'Navigation côtière', date: '2027-07-03', level: 'confirmé', seatsLeft: 6 },
  { id: 5, title: 'Régate du club', date: '2027-07-10', level: 'confirmé', seatsLeft: 2 },
];
