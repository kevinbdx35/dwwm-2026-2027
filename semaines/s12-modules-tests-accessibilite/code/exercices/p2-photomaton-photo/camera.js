// Code fourni : la caméra et l'image choisie. Lisez les commentaires ; ne changez pas ce fichier.
// MDN : https://developer.mozilla.org/fr/docs/Web/API/MediaDevices/getUserMedia

/**
 * Demande la caméra au navigateur, puis l'affiche dans l'élément video.
 * Le navigateur demande d'abord l'accord du visiteur : s'il refuse, la fonction lance une erreur.
 * @param {HTMLVideoElement} video
 * @returns {Promise<void>}
 */
export async function startCamera(video) {
  // En file:// (double-clic sur le fichier), le navigateur cache la caméra : mediaDevices n'existe pas
  if (navigator.mediaDevices === undefined) {
    const error = new Error('The camera needs localhost or https');
    error.name = 'NoMediaDevices';
    throw error;
  }
  // La vidéo seulement : la page ne demande jamais le micro
  const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
  // L'élément video affiche le flux de la caméra, en direct
  video.srcObject = stream;
  await video.play();
}

/**
 * Éteint la caméra : son voyant s'éteint.
 * @param {HTMLVideoElement} video
 */
export function stopCamera(video) {
  const stream = video.srcObject;
  if (stream instanceof MediaStream) {
    // Un flux a des pistes (ici, une seule : la vidéo) ; stop() libère la caméra
    for (const track of stream.getTracks()) {
      track.stop();
    }
  }
  video.srcObject = null;
}

/**
 * Affiche dans l'élément img le fichier image choisi par le visiteur.
 * Le fichier reste dans le navigateur : rien n'est envoyé.
 * @param {File} file
 * @param {HTMLImageElement} image
 * @returns {Promise<void>}
 */
export async function showFile(file, image) {
  // L'adresse temporaire de l'image précédente est libérée
  if (image.src.startsWith('blob:')) {
    URL.revokeObjectURL(image.src);
  }
  // Une adresse temporaire (blob:) pour le fichier, valable dans cet onglet seulement
  image.src = URL.createObjectURL(file);
  await image.decode();
}
