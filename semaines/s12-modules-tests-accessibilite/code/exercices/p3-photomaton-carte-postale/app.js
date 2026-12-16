// Palier 3 - Le photomaton : le branchement des boutons (affichage).
// Le départ : la solution du palier 2. A vous de le compléter (voir la consigne).
import { startCamera, stopCamera, showFile } from './camera.js';
import { wait, capture, download } from './photo.js';
import { cameraMessage, countdownSteps, photoFileName } from './logic.js';

const frame = document.querySelector('#cadre');
const video = document.querySelector('#video');
const image = document.querySelector('#image');
const empty = document.querySelector('#vide');
const countdown = document.querySelector('#compte');
const activate = document.querySelector('#activer');
const turnOff = document.querySelector('#eteindre');
const takePhoto = document.querySelector('#photo');
const sepia = document.querySelector('#sepia');
const message = document.querySelector('#message');
const file = document.querySelector('#fichier');
const result = document.querySelector('#resultat');
const canvas = document.querySelector('#toile');
const downloadButton = document.querySelector('#telecharger');

// Ce qui est photographie : la video, l'image choisie, ou rien (null)
let source = null;
// Le nombre de photos prises, pour le nom du fichier
let count = 0;

// Montre la video, ou l'image, ou le texte "camera eteinte"
function show(shown) {
  video.hidden = shown !== video;
  image.hidden = shown !== image;
  empty.hidden = shown !== empty;
}

// Change la source ; le bouton "Prendre la photo" ne marche que s'il y a une source
function setSource(newSource) {
  source = newSource;
  takePhoto.disabled = source === null;
}

// Eteint la camera et remet les boutons comme au debut
function cameraOff() {
  stopCamera(video);
  turnOff.hidden = true;
  activate.hidden = false;
}

activate.addEventListener('click', async () => {
  message.textContent = '';
  try {
    await startCamera(video);
    show(video);
    setSource(video);
    activate.hidden = true;
    turnOff.hidden = false;
  } catch (error) {
    message.textContent = cameraMessage(error.name);
  }
});

turnOff.addEventListener('click', () => {
  cameraOff();
  show(empty);
  setSource(null);
});

file.addEventListener('change', async () => {
  const chosen = file.files[0];
  if (chosen === undefined) {
    return;
  }
  cameraOff();
  await showFile(chosen, image);
  show(image);
  setSource(image);
});

// La case "Filtre sepia" : l'apercu change tout de suite
sepia.addEventListener('change', () => {
  // toggle : ajoute la classe si la case est cochee, l'enleve sinon
  frame.classList.toggle('sepia', sepia.checked);
});

// Clic sur "Prendre la photo" : 3, 2, 1, puis la photo
takePhoto.addEventListener('click', async () => {
  // Pas de deuxieme clic pendant le compte a rebours
  takePhoto.disabled = true;
  // Un texte par seconde : 3, puis 2, puis 1
  for (const step of countdownSteps(3)) {
    countdown.textContent = step;
    // await : on attend une seconde avant le texte suivant
    await wait(1000);
  }
  // Le compte a rebours disparait
  countdown.textContent = '';
  // La photo, en sepia si la case est cochee
  capture(source, canvas, sepia.checked);
  count++;
  // La photo apparait sous le cadre
  result.hidden = false;
  // RGPD : la photo est prise, la camera s'eteint
  if (source === video) {
    cameraOff();
    show(empty);
    setSource(null);
  } else {
    takePhoto.disabled = false;
  }
});

// Clic sur "Telecharger la photo" : le fichier va dans Telechargements
downloadButton.addEventListener('click', () => {
  download(canvas, photoFileName(count));
});
