// Palier 1 : entraînement - Les domaines : l'affichage (lundi matin).
// Remplacez le ___ de la ligne import par le nom importé, puis écrivez la boucle (TODO).
import { MUSEUMS } from '../data/musees-bretagne.js';
// TODO: replace /* ___ */ by the name of the function, between the braces.
import { /* ___ */ } from './domains.js';

const museum = MUSEUMS.find((item) => item.Identifiant === 'M0194');
document.querySelector('#nom').textContent = museum.Nom_officiel;
const list = document.querySelector('#domaines');
// TODO: for each domain of domainList(museum), add one li to the list (createElement, textContent, append).
console.log(list);
