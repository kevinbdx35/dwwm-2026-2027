// Wrong version 2, used by the control tests: do not copy it.
export function toggleFavorite(favorites, id) {
  if (favorites.includes(id)) {
    return [...favorites];
  }
  return [...favorites, id];
}
