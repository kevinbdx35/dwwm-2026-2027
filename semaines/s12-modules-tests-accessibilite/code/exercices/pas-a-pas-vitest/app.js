// Pas à pas — Vitest : la page, déjà écrite. Elle montre ce que font les deux fonctions.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { museumLabel, museumsOfCity } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');

const found = museumsOfCity(MUSEUMS, 'Quimper');
message.textContent = `${found.length} musées à Quimper`;
for (const museum of found) {
  const item = document.createElement('li');
  item.textContent = museumLabel(museum);
  list.append(item);
}
