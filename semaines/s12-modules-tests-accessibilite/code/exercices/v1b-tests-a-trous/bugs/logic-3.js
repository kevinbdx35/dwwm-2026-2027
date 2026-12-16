// Wrong version 3, used by the control tests: do not copy it.
// The result is right, but the array received is emptied.
export function namesOf(museums) {
  const names = [];
  while (museums.length > 0) {
    names.push(museums.shift().Nom_officiel);
  }
  return names;
}
