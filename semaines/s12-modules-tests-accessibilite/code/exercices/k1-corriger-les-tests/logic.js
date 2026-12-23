// Consolidation — Corriger un fichier de tests : la fonction à tester. Ne la changez pas.
// hasPhone(museum) renvoie true si le musée a un numéro de téléphone (champ Telephone),
// et false si le champ est null ou vide.

export function hasPhone(museum) {
  return museum.Telephone !== null && museum.Telephone !== '';
}
