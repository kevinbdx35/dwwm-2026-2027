// Pure functions of the menu. None of them changes the array it receives.

// ---------- Palier 2: make the tests of defi-s13-epluche.test.js pass ----------
// From the folder of the repository: npx vitest run defi-s13-epluche.test.js

/**
 * The recipes of one season ('printemps', 'ete', 'automne', 'hiver'), or all of them for 'toutes'.
 * @param {{ season: string }[]} recipes
 * @param {string} season
 */
export function filterBySeason(recipes, season) {
  return [];
}

/**
 * The text under the filter: 'Aucune recette', '1 recette', '4 recettes'...
 * @param {number} count
 */
export function countLabel(count) {
  return '';
}

// ---------- Palier 3: make the tests of defi-s13-epluche.defi.test.js pass ----------
// From the folder of the repository: npx vitest run defi-s13-epluche.defi.test.js

/**
 * The recipes from the quickest to the longest (a new array).
 * @param {{ minutes: number }[]} recipes
 */
export function sortByTime(recipes) {
  return recipes;
}

/**
 * The number of recipes of each choice of the filter, for the buttons:
 * { toutes: 6, printemps: 1, ete: 1, automne: 3, hiver: 1 }. A season without a recipe counts 0.
 * @param {{ season: string }[]} recipes
 */
export function countBySeason(recipes) {
  return {};
}
