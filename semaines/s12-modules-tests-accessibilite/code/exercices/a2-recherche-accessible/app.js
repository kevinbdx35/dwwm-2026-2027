// L'affichage. Il marche à la souris, mais pas au clavier : voir la consigne.
import { MUSEUMS } from './musees.js';
import { searchByName, resultText } from './logic.js';

const field = document.querySelector('#champ');
const error = document.querySelector('#erreur');
const button = document.querySelector('#chercher');
const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');

// Affiche les musées trouvés, un li par musée
function showResults(museums) {
  list.textContent = '';
  for (const museum of museums) {
    const item = document.createElement('li');
    item.textContent = `${museum.name} (${museum.city})`;
    list.append(item);
  }
  summary.textContent = resultText(museums.length);
}

// Au clic sur la div : un message si le champ est vide, sinon les résultats
button.addEventListener('click', () => {
  if (field.value.trim() === '') {
    error.textContent = 'Veuillez écrire au moins une lettre.';
    return;
  }
  error.textContent = '';
  showResults(searchByName(MUSEUMS, field.value));
});
