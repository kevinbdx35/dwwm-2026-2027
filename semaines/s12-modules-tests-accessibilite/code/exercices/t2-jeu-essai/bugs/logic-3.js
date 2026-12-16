// Wrong version 3, used by the control tests: do not copy it.
// Forgets the departments: '75001' is accepted.
export function isBretonPostalCode(text) {
  return /^\d{5}$/.test(text.trim());
}
