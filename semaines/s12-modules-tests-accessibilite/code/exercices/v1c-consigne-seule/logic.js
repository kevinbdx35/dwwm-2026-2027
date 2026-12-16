// Palier 1 : entraînement — La consigne seule : la fonction à tester. Déjà écrite : ne la changez pas.
// museumsOfDepartment(museums, department) renvoie un NOUVEAU tableau : les musées du département
// (champ Departement), vide s'il n'y en a aucun. Le tableau reçu ne change pas.
//
// Votre travail : créez dans ce dossier le fichier musees.spec.js (touch musees.spec.js) et écrivez-y
// au moins trois tests : le cas normal, un département sans musée, le tableau reçu qui ne change pas.
// Puis : npx vitest run v1c-consigne-seule/musees.spec.js, et npx vitest run v1c-consigne-seule.test.js

export function museumsOfDepartment(museums, department) {
  return museums.filter((museum) => museum.Departement === department);
}
