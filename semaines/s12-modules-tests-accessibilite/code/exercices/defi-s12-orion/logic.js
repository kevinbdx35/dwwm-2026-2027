// Défi de la semaine 12 - Orion, trains de nuit : la logique.
// Pure functions: they never read nor change the page.
// Palier 2 tests: defi-s12-orion.test.js ; palier 3 tests: defi-s12-orion.defi.test.js
import { MAX_PLACES } from './tarifs.js';

// ---------- Palier 2 : le total de la réservation ----------

/**
 * Counts the places of a booking.
 * Example: countPlaces({ siege: 2, couchette: 1, cabine: 0 }) gives 3.
 * @param {{ siege: number, couchette: number, cabine: number }} quantities - number of places of each kind
 * @returns {number} the number of places
 */
export function countPlaces(quantities) {
  // Palier 2 : écrivez la fonction ici.
}

/**
 * Computes the price of a booking, in euros.
 * Example: computeTotal({ siege: 2, couchette: 1, cabine: 0 }, { siege: 39, couchette: 59, cabine: 149 }) gives 137.
 * @param {{ siege: number, couchette: number, cabine: number }} quantities - number of places of each kind
 * @param {{ siege: number, couchette: number, cabine: number }} prices - price of one place of each kind
 * @returns {number} the total, in euros
 */
export function computeTotal(quantities, prices) {
  // Palier 2 : écrivez la fonction ici.
}

/**
 * The sentence under the total.
 * - 0 place: "Aucune place choisie pour l'instant."
 * - 1 place: "Pour 1 place."
 * - more: "Pour 3 places." (the number of places, then "places")
 * @param {number} count - the number of places
 * @returns {string} the sentence
 */
export function placesText(count) {
  // Palier 2 : écrivez la fonction ici.
}

// ---------- Palier 3 : la validation et le billet ----------

/**
 * Checks a booking and returns the error messages, one per field.
 * Rules, in this order for the places:
 * - a quantity that is not a whole number of 0 or more: places = "Veuillez écrire un nombre entier de places."
 * - no place at all: places = "Veuillez choisir au moins une place."
 * - more than MAX_PLACES places: places = "Pas plus de 10 places par réservation."
 * - no departure (empty string): departure = "Veuillez choisir un départ."
 * - an email without text, then "@", then text with a dot: email = "Veuillez écrire une adresse e-mail valide."
 * A booking without any error gives an empty object: {}.
 * @param {{ quantities: { siege: number, couchette: number, cabine: number }, departure: string, email: string }} booking
 * @returns {{ places?: string, departure?: string, email?: string }} the messages
 */
export function validateBooking(booking) {
  // Palier 3 : écrivez la fonction ici.
}

/**
 * The lines of the ticket, one per kind of place chosen, in the order of prices; a kind with 0 place has no line.
 * Example: ticketLines({ siege: 0, couchette: 1, cabine: 1 }, PRICES, LABELS)
 * gives ["1 x Couchette : 59 €", "1 x Cabine double : 149 €"].
 * @param {{ siege: number, couchette: number, cabine: number }} quantities - number of places of each kind
 * @param {{ siege: number, couchette: number, cabine: number }} prices - price of one place of each kind
 * @param {{ siege: string, couchette: string, cabine: string }} labels - name of each kind
 * @returns {string[]} the lines
 */
export function ticketLines(quantities, prices, labels) {
  // Palier 3 : écrivez la fonction ici.
}
