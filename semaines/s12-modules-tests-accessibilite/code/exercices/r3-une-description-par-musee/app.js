// L'affichage : la liste des musées et le musée choisi.
import { MUSEUMS } from './musees.js';
import { museumTitle, museumDescription } from './logic.js';

const choice = document.querySelector('#choix');
const name = document.querySelector('#nom');
const text = document.querySelector('#texte');

// Une option par musée
MUSEUMS.forEach((museum, index) => {
  const option = document.createElement('option');
  option.value = String(index);
  option.textContent = `${museum.name} (${museum.city})`;
  choice.append(option);
});

// Affiche le musée choisi
function show(museum) {
  name.textContent = museum.name;
  text.textContent = museum.text;
  // A vous : le titre de la page (document.title) et la description (la balise meta)
}

choice.addEventListener('change', () => show(MUSEUMS[Number(choice.value)]));
show(MUSEUMS[0]);
