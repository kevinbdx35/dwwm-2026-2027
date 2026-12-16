// Palier 1 : entraînement - Le plus long nom : l'affichage (lundi après-midi).
import { MUSEUMS } from '../data/musees-bretagne.js';
import { longestName } from './logic.js';
// TODO: also import allHaveAnAddress, once it is written in logic.js.

const name = longestName(MUSEUMS);
document.querySelector('#resultat').textContent = name;
// TODO: write in #adresses 'Tous les musées ont une adresse : oui' (or 'non'), with allHaveAnAddress.
