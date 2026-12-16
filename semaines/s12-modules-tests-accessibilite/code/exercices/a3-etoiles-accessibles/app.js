// L'affichage. Une étoile par musée : cliquez dessus pour l'ajouter aux favoris.
import { MUSEUMS } from './musees.js';

const list = document.querySelector('#liste');
const count = document.querySelector('#compte');
let favorites = 0;

// Le nombre de favoris, dans la page
function showCount() {
  count.textContent = `${favorites} favori(s)`;
}

for (const museum of MUSEUMS) {
  const item = document.createElement('li');
  const name = document.createElement('span');
  name.textContent = museum.name;
  const star = document.createElement('span');
  star.className = 'etoile';
  star.textContent = '☆';
  // Au clic : l'étoile se remplit ou se vide
  star.addEventListener('click', () => {
    const chosen = star.classList.toggle('choisie');
    star.textContent = chosen ? '★' : '☆';
    favorites += chosen ? 1 : -1;
    showCount();
  });
  item.append(name, star);
  list.append(item);
}
showCount();
