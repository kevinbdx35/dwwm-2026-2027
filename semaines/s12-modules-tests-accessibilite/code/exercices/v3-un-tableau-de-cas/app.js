// Palier 3 — Un tableau de cas : la page, déjà écrite.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { searchMuseums } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');
const found = searchMuseums(MUSEUMS, '  QUIMPER ');
message.textContent = `Recherche « QUIMPER » : ${found.length} musées`;
for (const museum of found) {
  const item = document.createElement('li');
  item.textContent = `${museum.Nom_officiel} (${museum.Ville})`;
  list.append(item);
}
