// @ts-check
// Provided, do not change: a simulated server, without network.
// Add ?erreur to the address of the page to see a failure.

/**
 * @typedef {object} VisitBooking
 * @property {string} name - The name of the visitor.
 */

/**
 * Sends a booking to the simulated server: the answer arrives after 1 second.
 * @param {VisitBooking} booking
 * @returns {Promise<{ id: string, name: string }>}
 */
export function bookVisit(booking) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (window.location.search.includes('erreur')) reject(new Error('Network error (simulated)'));
      else resolve({ id: 'R-0042', ...booking });
    }, 1000);
  });
}

// With a real server, the same function would send a POST request (shown, never run here):
//
// const BOOKINGS_URL = 'https://api.kerzeval.example/bookings';
//
// export async function bookVisit(booking) {
//   const response = await fetch(BOOKINGS_URL, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(booking),
//   });
//   if (!response.ok) throw new Error(`HTTP ${response.status}`);
//   return response.json();
// }
