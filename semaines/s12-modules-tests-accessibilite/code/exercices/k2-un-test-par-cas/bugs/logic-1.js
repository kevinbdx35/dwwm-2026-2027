// Wrong version 1, used by the control tests: do not copy it.
const NAMES = { 22: "Côtes-d'Armor", 29: 'Finistère', 35: 'Ille-et-Vilaine' };

export function departmentName(code) {
  return NAMES[code] ?? 'Hors Bretagne';
}
