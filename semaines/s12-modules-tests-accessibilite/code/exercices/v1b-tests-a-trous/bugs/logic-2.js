// Wrong version 2, used by the control tests: do not copy it.
export function namesOf(museums) {
  if (museums.length === 0) {
    return undefined;
  }
  return museums.map((museum) => museum.Nom_officiel);
}
