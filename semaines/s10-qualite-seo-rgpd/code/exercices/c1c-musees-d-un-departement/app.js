// Palier 1 : entraînement — L'affichage (mardi après-midi). La page est fournie.
// Consigne seule : au clic sur le bouton, « Chargement... » dans #etat,
// puis le texte attendu de departmentCount('Morbihan'), dans #etat.
// Vérifiez dans le navigateur (Live Preview) : « Chargement... », puis « Morbihan : 10 musées ».
import { departmentCount } from './logic.js';

const button = document.querySelector('#charger');
const status = document.querySelector('#etat');
console.log('Prêt', button, status, departmentCount);
