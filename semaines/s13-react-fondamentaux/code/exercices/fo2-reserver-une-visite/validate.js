// @ts-check
// Provided, do not change: the checks of the booking form, written by hand (no library).
// A pure function, without React: it can be tested on its own.

/**
 * @typedef {object} BookingValues
 * @property {string} name - What the field "Nom" contains.
 * @property {string} people - What the field "Nombre de personnes" contains (an input always gives text).
 */

/**
 * @typedef {object} BookingErrors
 * @property {string} [name] - The message for the name, when it is invalid.
 * @property {string} [people] - The message for the number of people, when it is invalid.
 */

/**
 * One message per invalid field; a valid field has no key.
 * @param {BookingValues} values
 * @returns {BookingErrors}
 */
export function validate(values) {
  /** @type {BookingErrors} */
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Indiquez votre nom (2 caractères au moins).';
  }
  const people = Number(values.people);
  // Number('') is 0 and Number('2.5') is 2.5: both are refused here.
  if (!Number.isInteger(people) || people < 1 || people > 8) {
    errors.people = 'Choisissez entre 1 et 8 personnes.';
  }
  return errors;
}
