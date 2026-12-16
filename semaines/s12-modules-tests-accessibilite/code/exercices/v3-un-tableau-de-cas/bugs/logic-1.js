// Wrong version 1, used by the control tests: do not copy it.
// Forgets the capital letters: 'DINAN' finds nothing.
export function searchMuseums(museums, query) {
  const wanted = query.trim();
  if (wanted === '') {
    return [...museums];
  }
  return museums.filter(({ Nom_officiel: name, Ville: city }) => name.includes(wanted) || city.includes(wanted));
}
