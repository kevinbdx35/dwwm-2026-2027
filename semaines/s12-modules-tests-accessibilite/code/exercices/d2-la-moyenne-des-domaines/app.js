// Palier 2 - La moyenne des domaines : l'affichage. Déjà écrit : ne changez pas ce fichier.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { averageDomains } from './logic.js';

const result = document.querySelector('#resultat');
result.textContent = `${averageDomains(MUSEUMS)} domaines par musée, en moyenne`;
