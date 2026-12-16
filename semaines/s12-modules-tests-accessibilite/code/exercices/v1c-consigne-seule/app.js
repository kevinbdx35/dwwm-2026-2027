// Palier 1 : entraînement — La consigne seule : la page, déjà écrite.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { museumsOfDepartment } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');
const found = museumsOfDepartment(MUSEUMS, 'Morbihan');
message.textContent = `${found.length} musées dans le Morbihan`;
for (const museum of found) {
  const item = document.createElement('li');
  item.textContent = `${museum.Nom_officiel} (${museum.Ville})`;
  list.append(item);
}
