// Palier 3 - Le photomaton : la logique ; grayscale est testée par p3-photomaton-carte-postale.defi.test.js.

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
  // Style défensif : un nombre entier, d'au moins 1
  if (!Number.isInteger(start) || start < 1) {
    return [];
  }
  const steps = [];
  // De start jusqu'à 1, en descendant
  for (let second = start; second >= 1; second--) {
    // Le texte affiché : le nombre, en chaîne
    steps.push(String(second));
  }
  return steps;
}

/**
 * Le nom du fichier téléchargé : photoFileName(2) renvoie 'photomaton-2.png'.
 * @param {number} count - le numéro de la photo
 * @returns {string} le nom ; 'photomaton.png' si count n'est pas un entier d'au moins 1
 */
export function photoFileName(count) {
  // Style défensif : sans numéro valable, un nom sans numéro
  if (!Number.isInteger(count) || count < 1) {
    return 'photomaton.png';
  }
  // Un gabarit de chaîne : le numéro dans le nom
  return `photomaton-${count}.png`;
}

/**
 * Le noir et blanc : chaque pixel prend la moyenne de son rouge, de son vert et de son bleu, arrondie.
 * Les pixels se suivent par 4 nombres : rouge, vert, bleu, transparence (qui ne change pas).
 * grayscale([30, 60, 90, 255]) renvoie [60, 60, 60, 255]. Le tableau reçu n'est pas modifié.
 * @param {ArrayLike<number>} pixels
 * @returns {number[]} un nouveau tableau, de la même longueur
 */
export function grayscale(pixels) {
  // A vous
}
