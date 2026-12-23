// @ts-check
// A simulated network, provided: do not change.
// loadMuseums() answers after 1 second. Add ?erreur to the address of the page to see the error,
// ?vide to receive an empty list, ?lent to wait 5 seconds.

/** @typedef {{ id: string, name: string }} Museum */

/** @returns {Promise<Museum[]>} */
export function loadMuseums() {
  const search = window.location.search;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (search.includes('erreur')) reject(new Error('Network error (simulated)'));
      else if (search.includes('vide')) resolve([]);
      else
        resolve([
          { id: 'M0194', name: 'Musée de Dinan' },
          { id: 'M0213', name: 'Musée breton' },
          { id: 'M0251', name: 'Musée de la pêche' },
        ]);
    }, search.includes('lent') ? 5000 : 1000);
  });
}
