// Palier 1 : entraînement — Les tests à trous : la page, déjà écrite.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { namesOf } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');
const names = namesOf(MUSEUMS.slice(0, 5));
message.textContent = `${names.length} noms`;
for (const name of names) {
  const item = document.createElement('li');
  item.textContent = name;
  list.append(item);
}
