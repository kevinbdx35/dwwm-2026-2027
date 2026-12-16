// Wrong version 2, used by the control tests: do not copy it.
// Does not count the digits: '2900' is accepted.
const BRETON = ['22', '29', '35', '56'];

export function isBretonPostalCode(text) {
  const code = text.trim();
  return /^\d+$/.test(code) && BRETON.includes(code.slice(0, 2));
}
