// Palier 1 : entraînement - Le téléphone (lundi matin) : la consigne seule.
// 1. Créez le module contact.js (touch contact.js). Exportez-y phoneLabel(museum), avec sa JSDoc
//    en anglais (@param et @returns) : 'Tél. ' suivi du champ Telephone, ou 'Pas de téléphone'
//    si le champ vaut null.
// 2. index.html : le paragraphe du téléphone (voir le TODO) ; style.css : la classe .telephone.
// 3. Ici : importez phoneLabel depuis ./contact.js, et écrivez son texte dans le paragraphe.
// Lancez les tests (depuis s12-exercices) : npx vitest run m1c-le-telephone.test.js
import { MUSEUMS } from '../data/musees-bretagne.js';

const museum = MUSEUMS.find((item) => item.Identifiant === 'M0194');
document.querySelector('#nom').textContent = museum.Nom_officiel;
