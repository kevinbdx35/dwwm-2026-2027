// Palier 1 — L'affichage (lundi après-midi). La page est fournie : index.html et style.css
// ne changent pas. La ligne import et les deux sélections sont déjà écrites.
// Quand les tests sont au vert, tapez l'écouteur donné dans la page du cours, avec ses commentaires,
// à la place de la ligne console.log.
// Vérifiez dans le navigateur (Live Preview) : un clic affiche « Chargement... », puis
// « musée de la pêche - Concarneau ».
import { museumLabelLater } from './logic.js';

const button = document.querySelector('#charger');
const status = document.querySelector('#etat');
console.log('Prêt', button, status, museumLabelLater);
