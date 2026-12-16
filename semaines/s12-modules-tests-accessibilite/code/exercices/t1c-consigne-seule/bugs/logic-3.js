// Wrong version 3, used by the control tests: do not copy it.
export function toggleFavorite(favorites, id) {
  if (favorites.includes(id)) {
    return [];
  }
  return [...favorites, id];
}
