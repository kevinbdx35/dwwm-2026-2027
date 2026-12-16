// Pas à pas - Le débogueur (lundi après-midi). Déjà écrit : ne changez pas ce fichier.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { countDomain } from './logic.js';

const button = document.querySelector('#compter');
const result = document.querySelector('#resultat');

button.addEventListener('click', () => {
  const count = countDomain(MUSEUMS, 'Beaux-arts');
  result.textContent = `${count} musées de beaux-arts sur ${MUSEUMS.length}`;
});
