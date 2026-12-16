// La logique : déjà écrite et juste, vous n'y touchez pas.

// Les musées dont le nom contient le texte cherché, sans tenir compte des majuscules
export function searchByName(museums, query) {
  const wanted = query.trim().toLowerCase();
  return museums.filter((museum) => museum.name.toLowerCase().includes(wanted));
}

// La phrase du nombre de résultats
export function resultText(count) {
  if (count === 0) {
    return 'Aucun musée trouvé.';
  }
  return count === 1 ? '1 musée trouvé.' : `${count} musées trouvés.`;
}
