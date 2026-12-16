// Palier 3 - Une description par musée : la logique, testée par r3-une-description-par-musee.defi.test.js.

/**
 * Le titre de la page d'un musée : 'Le musée de Bretagne, à Rennes - Musées de Bretagne'.
 * @param {{ name: string, city: string }} museum
 * @returns {string}
 */
export function museumTitle(museum) {
  // A vous
}

/**
 * La description d'un musée : son texte, tel quel s'il fait 155 caractères au plus ;
 * sinon, coupé à la fin du dernier mot entier qui tient (espace compris), puis '...' : 155 caractères au plus en tout.
 * @param {{ text: string }} museum
 * @returns {string}
 */
export function museumDescription(museum) {
  // A vous
}
