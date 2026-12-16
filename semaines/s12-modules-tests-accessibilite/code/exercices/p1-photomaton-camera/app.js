// Palier 1 - Le photomaton : le branchement des boutons (affichage).
// Le haut du fichier est fourni. Vous tapez la suite (étapes 2 à 4 de la page du cours), avec ses commentaires.
import { startCamera, stopCamera, showFile } from './camera.js';
import { cameraMessage } from './logic.js';

const video = document.querySelector('#video');
const image = document.querySelector('#image');
const empty = document.querySelector('#vide');
const activate = document.querySelector('#activer');
const turnOff = document.querySelector('#eteindre');
const message = document.querySelector('#message');
const file = document.querySelector('#fichier');

// Montre la video, ou l'image, ou le texte "camera eteinte"
function show(shown) {
  video.hidden = shown !== video;
  image.hidden = shown !== image;
  empty.hidden = shown !== empty;
}

// Etape 2 : le clic sur "Activer la camera" (try et catch)

// Etape 3 : le clic sur "Eteindre la camera"

// Etape 4 : le repli, une image choisie dans l'ordinateur
