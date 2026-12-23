// Palier 1 : entrainement - Le prix affiche (la consigne seule).
// A function proposed by an assistant, kept as it was proposed. Specification:
//
// formatPrice(cents)
//   Formats an integer number of cents in French, with a comma and two decimals:
//   800 -> '8,00 €'   1250 -> '12,50 €'   5 -> '0,05 €'
//   cents must be an integer (Number.isInteger): otherwise, TypeError.
//
// What to do: read the code with the grid, find what is wrong, then fix it.
// Keep the name and the parameter. Then: npx vitest run l1c-le-prix.test.js
// Look up on MDN: toFixed (two decimals) and replace (the point becomes a comma).

export function formatPrice(cents) {
  return cents / 100 + ' €';
}
