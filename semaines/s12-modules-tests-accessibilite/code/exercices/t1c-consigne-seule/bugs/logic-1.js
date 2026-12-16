// Wrong version 1, used by the control tests: do not copy it.
// The result is right, but push changes the array received.
export function toggleFavorite(favorites, id) {
  if (favorites.includes(id)) {
    return favorites.filter((favorite) => favorite !== id);
  }
  favorites.push(id);
  return [...favorites];
}
