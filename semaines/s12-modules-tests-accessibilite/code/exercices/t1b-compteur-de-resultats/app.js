// Palier 1 : entraînement — Le compteur de résultats : la page, déjà écrite.
import { resultSummary } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');
for (const count of [0, 1, 12]) {
  const item = document.createElement('li');
  item.textContent = resultSummary(count, 34);
  list.append(item);
}
message.textContent = 'Le compteur, pour 0, 1 et 12 musées';
