// Wrong version 3, used by the control tests: do not copy it.
// Compares the codes of the letters: an accented letter goes after z.
export function sortByName(museums) {
  return museums.toSorted((a, b) => (a.Nom_officiel < b.Nom_officiel ? -1 : 1));
}
