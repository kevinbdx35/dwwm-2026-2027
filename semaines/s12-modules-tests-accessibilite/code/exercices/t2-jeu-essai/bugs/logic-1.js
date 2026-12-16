// Wrong version 1, used by the control tests: do not copy it.
// Forgets trim: ' 29000 ' is refused.
const BRETON = ['22', '29', '35', '56'];

export function isBretonPostalCode(text) {
  return /^\d{5}$/.test(text) && BRETON.includes(text.slice(0, 2));
}
