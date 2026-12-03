// Palier 1 — Charger les musées : l'affichage (jeudi matin, semaine 10).
// La ligne import et showList sont déjà écrites. Quand les tests sont au vert, tapez sous cette
// en-tête la fonction start donnée dans la page du cours, avec ses commentaires, puis lancez-la.
// Vérifiez dans le navigateur (Live Preview) : « 34 musées », puis 34 lignes, la première « musée de Dinan - Dinan ».
import { loadMuseums } from './logic.js';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');

// Already written: shows the museums and the summary.
function showList(museums) {
  list.textContent = '';
  summary.textContent = `${museums.length} musées`;
  for (const museum of museums) {
    const item = document.createElement('li');
    item.textContent = `${museum.Nom_officiel} - ${museum.Ville}`;
    list.append(item);
  }
}

console.log('À écrire : start', typeof loadMuseums, typeof showList);
