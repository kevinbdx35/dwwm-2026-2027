// Palier 1 : entraînement - Les musées d'une ville : l'affichage (lundi après-midi).
import { MUSEUMS } from '../data/musees-bretagne.js';
import { museumsOfCity } from './logic.js';

const list = document.querySelector('#liste');

// Shows the names of the museums of one city, one li each.
function show(city) {
  list.textContent = '';
  for (const name of museumsOfCity(MUSEUMS, city)) {
    const item = document.createElement('li');
    item.textContent = name;
    list.append(item);
  }
}

show('Dinan');
// TODO: when the button #rennes is clicked, show('Rennes') and write 'Les musées de Rennes' in the h1.
