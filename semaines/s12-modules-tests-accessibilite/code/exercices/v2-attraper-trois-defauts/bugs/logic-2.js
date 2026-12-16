// Wrong version 2, used by the control tests: do not copy it.
export function sortByName(museums) {
  return museums.toSorted((a, b) => b.Nom_officiel.localeCompare(a.Nom_officiel, 'fr'));
}
