// Palier 2 - Ranger les filtres (lundi matin) : compléter ou modifier un code qui marche.
// Cette page marche, mais les deux filtres sont dans app.js.
// 1. Créez le module filters.js (touch filters.js) ; déplacez-y byCity et byDomain, avec export,
//    et une JSDoc en anglais au-dessus de chacune (@param pour chaque paramètre, @returns).
// 2. Ici, importez-les depuis ./filters.js ; effacez leur ancienne version.
// 3. Complétez filters.js : byCityAndDomain(museums, city, domain) renvoie les musées de la ville
//    qui ont ce domaine ; elle se sert de byCity, puis de byDomain.
// 4. Ici, affichez dans #histoire : '2 musées de Rennes avec le domaine Histoire'.
// Lancez les tests (depuis s12-exercices) : npx vitest run m2-ranger-les-filtres.test.js
import { MUSEUMS } from '../data/musees-bretagne.js';

// The museums of one city.
function byCity(museums, city) {
  return museums.filter((museum) => museum.Ville === city);
}

// The museums that have one domain, whatever the case: 'histoire' finds 'Histoire'.
function byDomain(museums, domain) {
  const wanted = domain.toLowerCase();
  return museums.filter((museum) => museum.Domaine_thematique.toLowerCase().split(';').includes(wanted));
}

const rennes = byCity(MUSEUMS, 'Rennes');
document.querySelector('#tous').textContent = `${rennes.length} musées à Rennes`;
console.log(byDomain);
