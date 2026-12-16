// Palier 1 — Le texte des favoris : la page, déjà écrite.
import { favoritesLabel } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');
for (const count of [0, 1, 3]) {
  const item = document.createElement('li');
  item.textContent = `${count} : ${favoritesLabel(count)}`;
  list.append(item);
}
message.textContent = 'Trois cas du jeu d\'essai';
