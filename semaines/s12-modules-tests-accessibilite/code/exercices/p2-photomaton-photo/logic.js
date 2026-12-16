// Palier 2 - Le photomaton : la logique, testée par p2-photomaton-photo.test.js.
// cameraMessage vient du palier 1 : elle est fournie. Etape 1 de la page du cours : tapez les deux autres.

/**
 * Le message à afficher quand la caméra ne démarre pas (palier 1).
 * @param {string | undefined} errorName - le nom de l'erreur (error.name)
 * @returns {string} le message pour le visiteur
 */
export function cameraMessage(errorName) {
  if (errorName === 'NotAllowedError') {
    return 'Vous avez refusé la caméra. Vous pouvez choisir une image à la place.';
  }
  if (errorName === 'NotFoundError') {
    return 'Aucune caméra trouvée. Vous pouvez choisir une image à la place.';
  }
  if (errorName === 'NotReadableError') {
    return 'La caméra est déjà utilisée par un autre logiciel. Fermez-le, puis réessayez.';
  }
  if (errorName === 'NoMediaDevices') {
    return 'Ouvrez la page avec Live Preview, dans le navigateur, pas par un double-clic.';
  }
  return 'La caméra ne démarre pas. Vous pouvez choisir une image à la place.';
}

/**
 * Les textes du compte à rebours : countdownSteps(3) renvoie ['3', '2', '1'].
 * @param {number} start - le nombre de secondes
 * @returns {string[]} un texte par seconde ; [] si start n'est pas un entier d'au moins 1
 */
export function countdownSteps(start) {
  // A vous
}

/**
 * Le nom du fichier téléchargé : photoFileName(2) renvoie 'photomaton-2.png'.
 * @param {number} count - le numéro de la photo
 * @returns {string} le nom ; 'photomaton.png' si count n'est pas un entier d'au moins 1
 */
export function photoFileName(count) {
  // A vous
}
