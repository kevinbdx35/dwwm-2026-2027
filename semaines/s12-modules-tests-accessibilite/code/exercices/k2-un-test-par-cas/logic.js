// Consolidation — Un test par cas : la fonction à tester. Déjà écrite : ne la changez pas.
// departmentName(code) renvoie le nom du département breton : '22' donne "Côtes-d'Armor",
// '29' 'Finistère', '35' 'Ille-et-Vilaine', '56' 'Morbihan' ; tout autre code donne 'Hors Bretagne'.
//
// Votre travail : créez noms.spec.js (touch noms.spec.js), avec au moins 5 tests : les quatre
// départements, et un code hors de Bretagne. Puis : npx vitest run k2-un-test-par-cas.test.js

const NAMES = { 22: "Côtes-d'Armor", 29: 'Finistère', 35: 'Ille-et-Vilaine', 56: 'Morbihan' };

export function departmentName(code) {
  return NAMES[code] ?? 'Hors Bretagne';
}
