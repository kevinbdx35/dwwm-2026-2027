// Palier 2 - Le photomaton : le branchement des boutons (affichage).
// Le code du palier 1 est fourni, avec la variable source en plus. Vous tapez la fin (étapes 2 à 4 de la page du cours).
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

// Etape 2 : la case "Filtre sepia" (l'apercu, en CSS)

// Etape 3 : le clic sur "Prendre la photo" (3, 2, 1, puis la photo)

// Etape 4 : le clic sur "Telecharger la photo"
