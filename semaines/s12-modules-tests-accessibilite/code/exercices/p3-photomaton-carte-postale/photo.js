// Code fourni : attendre, prendre la photo, la télécharger. Lisez les commentaires ; ne changez pas ce fichier.
// MDN : https://developer.mozilla.org/fr/docs/Web/API/CanvasRenderingContext2D/drawImage
// et https://developer.mozilla.org/fr/docs/Web/API/HTMLCanvasElement/toBlob

/**
 * Attend ms millisecondes (setTimeout, dans une promesse) : s'utilise avec await.
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Passe les pixels en sépia, sur place. Les pixels se suivent par 4 nombres : rouge, vert, bleu, transparence.
 * Le filtre CSS sepia() ne change que l'affichage : pour que le fichier téléchargé soit en sépia,
 * on recalcule chaque pixel (formule courante du sépia).
 * @param {Uint8ClampedArray} data
 */
export function toSepia(data) {
  for (let i = 0; i < data.length; i += 4) {
    const red = data[i];
    const green = data[i + 1];
    const blue = data[i + 2];
    // Uint8ClampedArray arrondit et garde chaque valeur entre 0 et 255
    data[i] = 0.393 * red + 0.769 * green + 0.189 * blue;
    data[i + 1] = 0.349 * red + 0.686 * green + 0.168 * blue;
    data[i + 2] = 0.272 * red + 0.534 * green + 0.131 * blue;
    // data[i + 3], la transparence, ne change pas
  }
}

/**
 * Copie l'image actuelle de la source (la vidéo de la caméra ou l'image choisie) dans le canvas.
 * @param {HTMLVideoElement | HTMLImageElement} source
 * @param {HTMLCanvasElement} canvas
 * @param {boolean} sepia - true : la photo est passée en sépia
 */
export function capture(source, canvas, sepia) {
  // La taille réelle de l'image (pas sa taille à l'écran)
  const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
  const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;
  canvas.width = width;
  canvas.height = height;
  // Le contexte 2d : l'outil qui dessine dans le canvas
  const context = canvas.getContext('2d');
  if (context === null) {
    return;
  }
  // La photo : l'image de la source, à l'instant du clic
  context.drawImage(source, 0, 0, width, height);
  if (sepia) {
    // On lit tous les pixels, on les change, on les réécrit
    const pixels = context.getImageData(0, 0, width, height);
    toSepia(pixels.data);
    context.putImageData(pixels, 0, 0);
  }
}

/**
 * Télécharge le canvas en fichier PNG : il va dans le dossier Téléchargements, jamais sur un serveur.
 * @param {HTMLCanvasElement} canvas
 * @param {string} name - le nom du fichier
 */
export function download(canvas, name) {
  canvas.toBlob((blob) => {
    if (blob === null) {
      return;
    }
    // Un lien invisible, avec l'attribut download, que l'on clique à la place du visiteur
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    // L'adresse temporaire est libérée une seconde plus tard
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }, 'image/png');
}
