// Palier 1 - Compter les écomusées : l'affichage. Déjà écrit : ne changez pas ce fichier.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { countEcomusees } from './logic.js';

const result = document.querySelector('#resultat');
result.textContent = `${countEcomusees(MUSEUMS)} écomusées en Bretagne`;
