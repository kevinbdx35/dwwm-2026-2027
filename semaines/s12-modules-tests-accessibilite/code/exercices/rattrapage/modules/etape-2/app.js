// Pas à pas - Découper en modules (lundi matin), après l'étape 2.
import { MUSEUMS } from '../data/musees-bretagne.js';
// museumLabel vient maintenant du module format.js
import { museumLabel } from './format.js';
// inDepartment vient du module filters.js
import { inDepartment } from './filters.js';

// Étape 3 : cette fonction partira aussi dans format.js
function countLabel(count) {
  return count === 1 ? '1 musée' : `${count} musées`;
}

// L'affichage : il reste dans app.js
const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');

const museums = inDepartment(MUSEUMS, 'Morbihan');
summary.textContent = countLabel(museums.length);
for (const museum of museums) {
  const item = document.createElement('li');
  item.textContent = museumLabel(museum);
  list.append(item);
}
