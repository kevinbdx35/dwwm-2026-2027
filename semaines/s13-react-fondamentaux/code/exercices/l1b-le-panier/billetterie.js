// Palier 1 : entrainement - Le panier de la billetterie (a trous).
// An assistant proposed a function with two flaws; the corrected version is below, with holes ___.
// Specification:
//
// ticketsTotal(lines)
//   lines: an array of { priceCents, quantity }, prices in cents (integers).
//   Returns the total in cents. An empty basket costs 0.
//   quantity must be a positive integer (1, 2, 3...): otherwise, RangeError.
//
// The proposal of the assistant was:
//   return lines.reduce((total, line) => total + line.priceCents * line.quantity);
// Flaw 1: reduce without an initial value (an empty basket throws a TypeError).
// Flaw 2: nothing checks the quantity.
//
// What to do: replace each ___ (there are three), then remove the line "throw new Error".
// Then: npx vitest run l1b-le-panier.test.js

export function ticketsTotal(lines) {
  throw new Error('TODO: replace the ___ below, then remove this line');
  // For each line of the basket
  for (const line of lines) {
    // A quantity that is not a positive integer: RangeError
    if (!Number.isInteger(line.quantity) || line.quantity ___ 1) {
      throw new ___(`Quantite invalide : ${line.quantity}`);
    }
  }
  // 0: the initial value, the total of an empty basket
  return lines.reduce((total, line) => total + line.priceCents * line.quantity, ___);
}
