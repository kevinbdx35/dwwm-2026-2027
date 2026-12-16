// Wrong version 2, used by the control tests: do not copy it.
// Forgets trim: '  breton  ' finds nothing.
export function searchMuseums(museums, query) {
  const wanted = query.toLowerCase();
  if (wanted === '') {
    return [...museums];
  }
  return museums.filter(({ Nom_officiel: name, Ville: city }) =>
    name.toLowerCase().includes(wanted) || city.toLowerCase().includes(wanted),
  );
}
