// Wrong version 2, used by the control tests: do not copy it.
export function countInCity(museums, city) {
  const found = museums.filter((museum) => museum.Ville === city);
  return found.length === 0 ? undefined : found.length;
}
