// Pas à pas - Découper en modules (lundi matin), après l'étape 3.
import { MUSEUMS } from '../data/musees-bretagne.js';
// Deux noms importés du même module, entre les accolades
import { museumLabel, countLabel } from './format.js';
// inDepartment vient du module filters.js
import { inDepartment } from './filters.js';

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
