// Pas à pas - Découper en modules (lundi matin).
// Cette page marche, mais tout est dans app.js. Avec le groupe, vous la découpez en modules,
// une étape à la fois, sans changer ce qu'elle affiche.
import { MUSEUMS } from '../data/musees-bretagne.js';

// Étape 2 : cette fonction partira dans filters.js
function inDepartment(museums, department) {
  return museums.filter((museum) => museum.Departement === department);
}

// Étape 1 : ces deux fonctions partiront dans format.js
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function museumLabel(museum) {
  return `${capitalize(museum.Nom_officiel)} - ${museum.Ville}`;
}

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
