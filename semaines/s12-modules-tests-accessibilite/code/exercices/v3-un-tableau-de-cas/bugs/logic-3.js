// Wrong version 3, used by the control tests: do not copy it.
// Forgets the city: 'rennes' finds nothing.
export function searchMuseums(museums, query) {
  const wanted = query.trim().toLowerCase();
  if (wanted === '') {
    return [...museums];
  }
  return museums.filter(({ Nom_officiel: name }) => name.toLowerCase().includes(wanted));
}
