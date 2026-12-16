// Palier 1 - Un module de plus : l'affichage (lundi matin).
// Le code à taper est dans la page du cours : la ligne import de placeLabel, puis la boucle.
// Les deux premières lignes import sont déjà écrites.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { inDepartment } from './logic.js';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');

const museums = inDepartment(MUSEUMS, 'Finistère');
summary.textContent = `${museums.length} musées`;
// TODO: write here the loop that shows placeLabel(museum) in one li per museum.
console.log(list);
