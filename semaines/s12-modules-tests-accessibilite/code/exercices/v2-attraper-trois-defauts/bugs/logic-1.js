// Wrong version 1, used by the control tests: do not copy it.
// The result is right, but the array received is sorted too (sort changes it).
export function sortByName(museums) {
  return museums.sort((a, b) => a.Nom_officiel.localeCompare(b.Nom_officiel, 'fr'));
}
