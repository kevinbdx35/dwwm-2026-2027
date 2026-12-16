// Palier 2 — Le jeu d'essai d'un code postal : la fonction à tester. Déjà écrite : ne la changez pas.
// isBretonPostalCode(text) renvoie true si text, sans les espaces autour, fait exactement 5 chiffres
// et commence par 22, 29, 35 ou 56 (les quatre départements bretons) ; false sinon.

const BRETON = ['22', '29', '35', '56'];

export function isBretonPostalCode(text) {
  const code = text.trim();
  return /^\d{5}$/.test(code) && BRETON.includes(code.slice(0, 2));
}
