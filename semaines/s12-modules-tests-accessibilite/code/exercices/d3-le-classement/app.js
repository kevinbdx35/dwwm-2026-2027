// Palier 3 - Le classement des départements : l'affichage. Déjà écrit : ne changez pas ce fichier.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { departmentRanking, rankingLines } from './logic.js';

const list = document.querySelector('#classement');
for (const line of rankingLines(departmentRanking(MUSEUMS))) {
  const item = document.createElement('li');
  item.textContent = line;
  list.append(item);
}
